"use strict";(()=>{(()=>{let n=(y,R,O)=>Math.max(R,Math.min(y,O));function t(y,R,O,x,{zoom:b=1,x:I=0,y:z=0,rotation:U=0}={}){let h=U%180!==0,S=h?R:y,k=h?y:R,N=Math.max(O/S,x/k)*Math.max(.05,b);return{scale:N,cx:O*(.5+I),cy:x*(.5+z),width:y*N,height:R*N}}function e(y,R,O,x,b={},I=null){let z=I?.w||R.naturalWidth||R.width,U=I?.h||R.naturalHeight||R.height,h=t(z,U,O,x,b);return y.save(),y.translate(h.cx,h.cy),y.rotate((b.rotation||0)*Math.PI/180),y.scale(b.mirror?-h.scale:h.scale,h.scale),I?y.drawImage(R,I.x,I.y,z,U,-z/2,-U/2,z,U):y.drawImage(R,-z/2,-U/2),y.restore(),h}function i(y,R,O,x=0){let b=x%180!==0,I=y.naturalWidth||y.width,z=y.naturalHeight||y.height,U=b?z:I,h=b?I:z;return n(Math.min(R/U,O/h)/Math.max(R/U,O/h),.05,5)}function s(y,R,O){if(y.__lumaCropBound)return;y.__lumaCropBound=!0,y.style.touchAction="none",y.tabIndex=0;let x,b=()=>{let I=y.getBoundingClientRect(),z=Math.min(I.width/y.width,I.height/y.height);return{w:y.width*z,h:y.height*z}};y.onpointerdown=I=>{y.setPointerCapture(I.pointerId),x={x:I.clientX,y:I.clientY,...R()}},y.onpointermove=I=>{if(!x)return;let z=b();O({x:n(x.xOffset+(I.clientX-x.x)/z.w,-1,1),y:n(x.yOffset+(I.clientY-x.y)/z.h,-1,1)})},y.onpointerup=y.onpointercancel=y.onlostpointercapture=()=>x=null,y.onwheel=I=>{I.preventDefault(),O({zoom:n(R().zoom*Math.exp(-I.deltaY*.0015),.05,5)})},y.onkeydown=I=>{let z=R(),U={ArrowLeft:{x:z.xOffset-.02},ArrowRight:{x:z.xOffset+.02},ArrowUp:{y:z.yOffset-.02},ArrowDown:{y:z.yOffset+.02},"+":{zoom:z.zoom+.05},"-":{zoom:z.zoom-.05}}[I.key];U&&(I.preventDefault(),O(U))}}function r(y){if(!Number.isInteger(y)||y<1||y>4)throw Error("Choose up to four photos.");return y}function o(y){return[0,1,2].includes(y)?y:0}function a(y,R=0){return r(y),R=o(R),Array.from({length:y},(O,x)=>R===1?{x:0,y:x/y,w:1,h:1/y}:R===2&&y>2?{x:x===2&&y===3?0:x%2/2,y:Math.floor(x/2)/2,w:x===2&&y===3?1:.5,h:.5}:{x:x/y,y:0,w:1/y,h:1})}function l(y,R,O,x){O=n(O,0,1-Number.EPSILON),x=n(x,0,1-Number.EPSILON);let b=a(y,R);return Math.max(0,b.findIndex(I=>O>=I.x&&O<I.x+I.w&&x>=I.y&&x<I.y+I.h))}function c(y,R,O,x,b,I=0,z=!1,U=0,h=0){let S=a(R.length,I);return S.forEach((k,N)=>{let B=O[N]||{},C=k.x*x-U,Y=k.y*b-h,st=k.w*x,nt=k.h*b;y.save(),y.beginPath(),y.rect(C,Y,st,nt),y.clip(),y.translate(C,Y),e(y,R[N],st,nt,{zoom:B.zoom,x:z?(B.offset||0)/100:B.dx,y:z?(B.vertical||0)/100:B.dy,rotation:B.rotation,mirror:B.mirror}),y.restore()}),S}function m(y,R,O,x="segment"){return y?"<p>"+(y>1?"Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.":"Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.")+'</p><div class="'+x+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:y},(b,I)=>'<button style="min-width:0;white-space:normal" class="'+(I===O?"active":"")+'" data-photo-index="'+I+'" aria-pressed="'+(I===O)+'">Photo '+(I+1)+"</button>").join("")+'</div><div class="'+x+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+(y>1?'<h3>Photo layout</h3><div class="'+x+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((b,I)=>'<button style="min-width:0;white-space:normal" class="'+(I===o(R)?"active":"")+'" data-photo-layout="'+I+'" aria-pressed="'+(I===o(R))+'">'+b+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function g(y,R,O,x,b,I){let z=a(x,b)[I];y.save(),y.strokeStyle="#c78024",y.lineWidth=Math.max(2,R/180),y.strokeRect(z.x*R+1,z.y*O+1,z.w*R-2,z.h*O-2),y.restore()}let p="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function _(y,R=!1){if(y===void 0)return[];if(!Array.isArray(y)||y.length>4)throw Error("Invalid photo crops.");return y.map(O=>{let x={};for(let[b,I,z,U]of R?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let h=O[b]??U;if(!Number.isFinite(h)||h<I||h>z)throw Error("Invalid photo crops.");x[b]=h}return x.rotation=[0,90,180,270].includes(O.rotation)?O.rotation:0,x.mirror=O.mirror===!0,x.invert=O.invert===!0,x.auto=O.auto===!0,x})}let d=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:!0}),v=()=>({zoom:1,x:0,y:0,rotation:0,mirror:!1,contrast:1,brightness:0,gamma:1,invert:!1,auto:!0});function u(y={}){return{...v(),zoom:y.zoom??1,x:(y.offset??0)/100,y:(y.vertical??0)/100,rotation:y.rotation??0,mirror:y.mirror===!0,contrast:y.contrast??1,auto:y.auto===!0}}function f(y={}){return{...v(),zoom:y.zoom??1,x:y.dx??0,y:y.dy??0,rotation:y.rotation??0,mirror:y.mirror===!0,brightness:y.brightness??0,contrast:y.contrast??1,gamma:y.gamma??1,invert:y.invert===!0,auto:y.auto===!0}}function E(y){return{zoom:y.zoom,offset:y.x*100,vertical:y.y*100,contrast:y.contrast,rotation:y.rotation,mirror:y.mirror,auto:y.auto===!0}}function w(y){return{zoom:y.zoom,dx:y.x,dy:y.y,brightness:y.brightness,contrast:y.contrast,gamma:y.gamma,invert:y.invert,rotation:y.rotation,mirror:y.mirror,auto:y.auto===!0}}function M(){d.photos.splice(0),d.edits=[],d.layout=0,d.active=0,d.layoutAuto=!0}function P(y,R,O){return y.length<2?0:y.length===2?R>=O?0:1:2}function T(y,R){let O=d.photos;if(!O.length)return;d.layoutAuto&&(d.layout=P(O.map(b=>b.img),y,R));let x=a(O.length,d.layout);d.edits=Array.from({length:O.length},(b,I)=>{let z=d.edits[I]||v();return z.auto&&(z.zoom=i(O[I].img,y*x[I].w,R*x[I].h,z.rotation),z.x=z.y=0),z})}globalThis.LumaPhoto={placement:t,draw:e,fit:i,bind:s,warning:p,readEdits:_,checkCount:r,readLayout:o,slots:a,slotAt:l,compose:c,layoutControls:m,outlineSelection:g,session:d,fromGallery:u,fromDIY:f,toGallery:E,toDIY:w,clearSession:M,adapt:T,autoLayout:P,wrapWidth:y=>globalThis.LumaGallerySurface.wrapWidth(y),outline:y=>globalThis.LumaGallerySurface.outline(y)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=h=>Math.round(h*100)/100,e=(h,S,k)=>{let N=B=>.5*(B*Math.hypot(B,k)+k*k*Math.asinh(B/k));return(N(S)-N(h))/k};function i(h){let{radius:S,core:k,height:N,tape:B,cut:C,bend:Y,cy:st=0,mounts:nt=1,clipStep:X=40,clear:ot=5.25,turnCount:ut,sx:xt=1,sy:yt=1}=h,Tt=k!=null,kt=ut,Et=Tt?k:Y+B/2+1,At=B+(nt?Tt?5:ot:3),V=Tt?(N-B)/kt:(S-Et)/kt,te=ht=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:Tt,error:ht});if(!Number.isInteger(kt)||kt<1||kt>30)return te("Choose a whole turn count from 1 to 30.");if(k!=null&&k<Y||V<At)return te("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let zt=Math.max(256,256*kt),Nt=ht=>Array.from({length:zt+1},(gt,ct)=>{let mt=ct/zt,Pt=-Math.PI/2+n*kt*(Tt?mt:mt-1),Dt=Tt?Et:Et+kt*ht*mt;return[xt*Dt*Math.cos(Pt),st+yt*Dt*Math.sin(Pt),Tt?kt*ht*mt:0,Pt,Tt?Pt:Pt-Math.atan2(ht/n,Dt)]}),It=ht=>ht.slice(1).reduce((gt,ct,mt)=>gt+Math.hypot(...ct.slice(0,3).map((Pt,Dt)=>Pt-ht[mt][Dt])),0),Kt=Math.min(1e4,h.length),Ht=It(Nt(At)),F=It(Nt(V)),A=t(Math.floor((Math.min(Kt,F)+1e-7)/C)*C);if(!Number.isFinite(A)||A<Ht-1e-4)return te("Selected turns need at least "+Math.ceil(Ht/C)*C+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let j=At,lt=V;for(let ht=0;ht<38;ht++){let gt=(j+lt)/2;It(Nt(gt))<A?j=gt:lt=gt}let et=(j+lt)/2,Q=Nt(et),ft=[],dt=Math.min(13,A/6);if(nt){let ht=Math.max(2,Math.ceil(A/X)),gt=1,ct=0;for(let mt=0;mt<ht;mt++){let Pt=dt+mt*(A-2*dt)/(ht-1);for(;gt<Q.length-1&&ct+Math.hypot(...Q[gt].slice(0,3).map((Lt,G)=>Lt-Q[gt-1][G]))<Pt;)ct+=Math.hypot(...Q[gt].slice(0,3).map((Lt,G)=>Lt-Q[gt-1][G])),gt++;let Dt=Q[gt-1],wt=Q[gt],Xt=Math.hypot(...wt.slice(0,3).map((Lt,G)=>Lt-Dt[G])),St=(Pt-ct)/Xt;ft.push([Dt[0]+St*(wt[0]-Dt[0]),Dt[1]+St*(wt[1]-Dt[1]),Dt[4]+St*(wt[4]-Dt[4]),Dt[2]+St*(wt[2]-Dt[2])])}}return{points:Q,clips:ft,tower:Tt,total:A,capacity:Math.floor(F),turns:kt,pitch:t(et),inner:Et,outer:Tt?Et:Et+kt*et,cy:st,rise:Tt?kt*et:0,error:"",sparse:et>30,name:Tt?"Continuous helix":xt!==1||yt!==1?"Oval":"Centre-out spiral"}}function s(h){if(h.turnCount)return i(h);let{radius:S,core:k,height:N,tape:B,thick:C,length:Y=2e3,cut:st=25,bend:nt=20,cy:X=0,clear:ot=5.25,mounts:ut=1,clipStep:xt=40}=h,yt=k!=null,Tt=nt+B/2+1,kt=B+(ut?ot:3),Et=Math.max(0,S||0),At=yt?k:Tt,V=Math.max(0,N-B),te=B+(ut?5:3),zt=Math.max(0,Math.floor(yt?k<nt||!V?0:V*Math.hypot(n*At,te)/te:Et<=Tt?0:e(Tt,Et,kt/n))),Nt=Math.round(100*st),It=Nt>0?Math.floor(Math.min(1e4,Y,zt)*100/Nt)*Nt/100:0,Kt=It===0||It>zt?"Space for "+zt+" mm. "+(It?"A "+It+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!yt&&Et<=Tt&&(Kt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),yt&&k<nt&&(Kt="Core radius "+t(k)+" mm is below the selected "+nt+" mm minimum. Increase the diameter or change the light."),!Kt&&yt&&It<n*At*.94&&(Kt="Too short for one wrap. Choose at least "+Math.ceil(n*At)+" mm."),!Kt&&!yt&&It<Math.PI*Tt*1.18&&(Kt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let Ht=[],F=Kt?0:It,A=0,j=0,lt=0,et=0;if(F&&yt)et=Math.min(V,F*.29),j=Math.sqrt(F*F-et*et)/(n*At),A=et/j,lt=At;else if(F){let dt=kt,ht=32;for(let gt=0;gt<28;gt++){let ct=(dt+ht)/2;e(Tt,Et,ct/n)>=F?dt=ct:ht=ct}A=dt,dt=Tt,ht=Et;for(let gt=0;gt<29;gt++){let ct=(dt+ht)/2;e(Tt,ct,A/n)<F?dt=ct:ht=ct}lt=(dt+ht)/2,j=(lt-Tt)/A}if(F){let dt=Math.max(96,Math.ceil(j*130),Math.ceil(F/3.2));for(let ht=0;ht<=dt;ht++){let gt=ht/dt,ct=-Math.PI/2+n*j*(yt?gt:gt-1),mt=yt?At:Tt+(lt-Tt)*gt;Ht.push([mt*Math.cos(ct),X+mt*Math.sin(ct),gt*et,ct,yt?ct:ct-Math.atan2(A/n,mt)])}}let Q=[];if(ut&&Ht.length){let dt=Math.max(2,Math.ceil(F/xt)),ht=Math.min(13,F/6);for(let gt=0;gt<dt;gt++){let ct=ht+gt*(F-2*ht)/(dt-1),mt=A/n;if(yt){let St=ct/F,Lt=-Math.PI/2+n*j*St;Q.push([k*Math.cos(Lt),k*Math.sin(Lt),Lt,St*et]);continue}let Pt=Tt,Dt=lt;for(let St=0;St<30;St++){let Lt=(Pt+Dt)/2;e(Tt,Lt,mt)<ct?Pt=Lt:Dt=Lt}let wt=(Pt+Dt)/2,Xt=-Math.PI/2+(wt-lt)/mt;Q.push([wt*Math.cos(Xt),X+wt*Math.sin(Xt),Xt-Math.atan2(mt,wt)])}}let ft=!Kt&&(j<1.2||A>30||!yt&&lt<Et*.78||yt&&et<V*.78);return{points:Ht,clips:Q,tower:yt,total:It,capacity:zt,turns:t(j),pitch:t(A),inner:At,outer:lt,cy:X,rise:et,error:Kt,sparse:ft,name:yt?"Continuous helix":"Centre-out spiral"}}function r(h,S,k){let N=(B,C)=>[B[0]+Math.cos(B[4])*C,B[1]+Math.sin(B[4])*C];return[...h.map(B=>N(B,k)),...h.slice().reverse().map(B=>N(B,S))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},c=["Auto","Spiral","Oval","Serpentine","Cut & Join"],m=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],g=["No wire clips","Press-in clips","Locking covers"],p="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",_=h=>h?.joins?.length?h.runs.map((S,k)=>k+1+" \xB7 "+S.mm+" mm").join("   /   ")+". "+h.joins.length+" two-wire links \xB7 "+h.joins.map(S=>Math.ceil(d(S.path)-(h.join?2*h.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(h.join?2*h.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+g[h.wireHold]+".":"",d=h=>h.slice(1).reduce((S,k,N)=>S+Math.hypot(k[0]-h[N][0],k[1]-h[N][1]),0);function v(h,S){for(let k=1;k<h.length;k++){let N=h[k-1],B=h[k],C=Math.hypot(B[0]-N[0],B[1]-N[1]);if(S<=C&&C>1e-8){let Y=Math.atan2(N[0]-B[0],B[1]-N[1]);return[N[0]+(B[0]-N[0])*S/C,N[1]+(B[1]-N[1])*S/C,0,Y,Y]}S-=C}return h.at(-1)}function u(h,S){let k=[h[0]];for(let N=1;N<h.length;N++){let B=h[N-1],C=h[N],Y=Math.hypot(C[0]-B[0],C[1]-B[1]);if(S<Y+1e-6){S>1e-4&&k.push(v([B,C],S));break}k.push(C),S-=Y}return k}function f(h,S){if(S.error||S.tower)return S;S.runs??=[{points:S.points,mm:S.total}],S.joins??=[],S.plugW=h.plugW,S.plugL=h.plugL,S.join=h.join,S.wireHold=h.wireHold,S.mounts=h.mounts,S.clips=[];for(let k of S.runs){let N=k.mm,B=N<23?1:Math.max(2,Math.ceil(N/h.clipStep)),C=Math.min(13,N/4);if(h.mounts)for(let Y=0;Y<B;Y++){let[st,nt,,,X]=v(k.points,B===1?N/2:C+(N-2*C)*Y/(B-1));S.clips.push([st,nt,X])}}return S.entry=S.runs[0].points[0].slice(0,2),S.lead??=[S.entry,[0,S.entry[1]-h.tape/2-2]],S}function E(h,S,k){let{w:N,h:B,tape:C,bend:Y,cut:st,spacing:nt,margin:X,length:ot,join:ut,plugW:xt,plugL:yt}=h,Tt=k?([et,Q])=>[-Q,et]:et=>et,kt=h.outline?.map(Tt),Et=(k?B:N)/2,At=(k?N:B)/2,V=X+Math.max(C/2+(h.mounts===2?4:h.mounts?2.45:.5),S&&ut?xt/2+2:0),te=S?(ut?yt:0)+Math.max(8,h.wireD+5+(h.wireHold===2?1.5:0)):0,zt=2*(Et-V-1),Nt=Math.max(nt,S?Math.max(16,2*(V-X)+3):2*Y);if(zt<Nt)return;let It=new Map;function Kt(et){if(It.has(et))return It.get(et);let Q=-At,ft=At;if(kt){let ht=[];for(let gt=0;gt<kt.length;gt++){let ct=kt[gt],mt=kt[(gt+1)%kt.length];(ct[0]<=et&&et<mt[0]||mt[0]<=et&&et<ct[0])&&ht.push(ct[1]+(mt[1]-ct[1])*(et-ct[0])/(mt[0]-ct[0]))}ht.sort((gt,ct)=>gt-ct),Q=ft=0;for(let gt=1;gt<ht.length;gt+=2)ht[gt]-ht[gt-1]>ft-Q&&(Q=ht[gt-1],ft=ht[gt])}let dt=[Q+V+te+(k?0:5),ft-V-te];return It.set(et,dt),dt}function Ht(et,Q){let ft=-1/0,dt=1/0;for(let ht=Math.floor(et-V);ht<=Math.ceil(Q+V);ht++){let[gt,ct]=Kt(ht);ft=Math.max(ft,gt),dt=Math.min(dt,ct)}return[ft,dt]}let F=(et,Q,ft=0)=>k?[Q,-et,0,ft-Math.PI/2,ft-Math.PI/2]:[et,Q,0,ft,ft],A=Math.min(1e4,ot),j=!S&&h.turnCount?h.turnCount+1:0,lt=Math.floor(zt/Nt)+1;if(!(j>lt))for(let et=j||lt;et>=(j||2);et--){let Q=Math.min(zt/(et-1),Nt*1.17),ft=Q/2,dt=Array.from({length:et},(Lt,G)=>{let Mt=(et-1-2*G)*ft,[q,K]=Ht(Mt,Mt);return{x:Mt,lo:q,hi:K}}),ht=0,gt=[],ct=[],mt,Pt=!1;if(S){if(ut&&h.plugH>h.clearHeight-.5)return;for(let q=0;q<et-1;q++){let K=dt[q],at=dt[q+1],vt=Ht(at.x,K.x);q%2?K.lo=at.lo=vt[0]:K.hi=at.hi=vt[1]}let Lt=Math.floor((A+1e-5)/st);if(Lt<et)continue;let G=dt.map(q=>Math.floor((q.hi-q.lo+1e-5)/st));if(G.some(q=>q*st<Math.max(12,ut?16:10))||(ht=G.reduce((q,K)=>q+K,0)*st,ht>A*1.3&&et>2))continue;let Mt=Lt;for(let q=0;q<et;q++){let K=dt[q],at=Math.min(G[q],Math.floor(Mt/(et-q)));Mt-=at;let vt=t(at*st);if(vt<12){Pt=!0;break}let Zt=(K.hi+K.lo-vt)/2,le=[F(K.x,Zt),F(K.x,Zt+vt)];if(q%2){le.reverse();for(let ln of le)ln[4]+=Math.PI}if(gt.push({points:le,mm:vt}),!q)continue;let me=gt[q-1].points.at(-1),Jt=le[0],Re=q%2?1:-1,$e=(ut?yt:0)+5.5,ni=(ln,oe)=>[ln[0]+(k?oe*Re:0),ln[1]+(k?0:oe*Re)],_n=ni(me,$e),Ge=ni(Jt,$e),vi=[(_n[0]+Ge[0])/2,(_n[1]+Ge[1])/2,Math.atan2(Ge[1]-_n[1],Ge[0]-_n[0])-Math.PI/2];ct.push({path:[me.slice(0,2),_n,Ge,Jt.slice(0,2)],mid:vi,sockets:ut?[me,Jt].map(ln=>[...ni(ln,yt/2),k?-Math.PI/2:0]):[]})}if(Pt)continue}else{let Lt=[],G=0;for(let q=0;q<et;q++){let K=dt[q],at=dt[q+1],vt=q%2?-1:1,Zt=q?Lt.at(-1):F(K.x,K.lo),le=vt===1?K.hi:K.lo;if(at){let[me,Jt]=Ht(at.x,K.x);le=vt===1?Jt-ft:me+ft}if(vt*(le-(k?Zt[0]:Zt[1]))<4){Pt=!0;break}if(q||Lt.push(Zt),Lt.push(F(K.x,le,q%2?Math.PI:0)),at)for(let me=1;me<=96;me++){let Jt=Math.PI*me/96;Lt.push(F(K.x-ft+ft*Math.cos(Jt),le+vt*ft*Math.sin(Jt),vt*Jt+(vt===1?0:Math.PI)))}at&&(G=d(Lt))}if(Pt)continue;ht=d(Lt);let Mt=t(Math.floor((Math.min(A,ht)+1e-7)/st)*st);if(j?Mt<G+4:Mt<Math.max(20,ht*.56)||et>2&&A<ht*.92)continue;gt=[{points:u(Lt,Mt),mm:Mt}]}let Dt=t(gt.reduce((Lt,G)=>Lt+G.mm,0)),wt=gt[0].points[0];mt=[wt.slice(0,2)];let Xt=Math.max(1,Math.ceil(Math.abs(wt[0])/3));for(let Lt=0;Lt<=Xt;Lt++){let G=wt[0]*(1-Lt/Xt),Mt=-h.h/2;if(h.outline){let q=1/0;for(let K=0;K<h.outline.length;K++){let at=h.outline[K],vt=h.outline[(K+1)%h.outline.length];at[0]!==vt[0]&&(G-at[0])*(G-vt[0])<=0&&(q=Math.min(q,at[1]+(vt[1]-at[1])*(G-at[0])/(vt[0]-at[0])))}Number.isFinite(q)&&(Mt=q)}mt.push([G,Mt+4.4])}h.outline||(mt=[mt[0],mt[1],mt.at(-1)]);let St=Math.max(...gt.flatMap(Lt=>Lt.points.map(G=>Math.max(Math.abs(G[0]),Math.abs(G[1])))));return{runs:gt,joins:ct,lead:mt,total:Dt,points:gt[0].points,clips:[],capacity:t(ht),outer:St,inner:0,cy:0,turns:S?0:et-1,pitch:t(Q),horizontal:k,rows:et,error:"",sparse:Q>45||zt-(et-1)*Q>Q||Dt<ht*.83,name:S?"Cut & Join":"Serpentine"}}}function w(h){let S={...o,...h},k=S.bend,N=S.cy||0;if(!Number.isInteger(S.turnCount)||S.turnCount<0||S.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(S.core!=null)return s(S);let B=S.margin-4+(S.mounts===2?2:0),C=S.radius-B;function Y(X){let ot=X?Math.max(1.05,Math.max(S.w,S.h)/Math.min(S.w,S.h)):1,ut=Math.min(ot,Math.max(1,(C-3)/(k+1))),xt=S.w>=S.h?ut:1,yt=S.h>S.w?ut:1;if(X&&ut<1.03)return;let Tt=X?(k+1)*ut:k,kt=X?Math.min(C,(S.w/2-S.tape/2-5-B)/xt,(S.h/2-S.tape/2-5-B)/yt):C;if(X&&S.outline){let At=5+B+S.tape/2;for(let[V,te]of S.outline)kt=Math.min(kt,Math.hypot(V/xt,(te-N)/yt)-At)}let Et=s({...S,bend:Tt,radius:kt,clear:S.mounts===2?9:5.25,...S.turnCount?{sx:xt,sy:yt}:{}});if(!Et.error){if(X&&!S.turnCount){let At=Et.points.map(([zt,Nt])=>[xt*zt,yt*(Nt-N)+N,0,0,0]),V=d(At),te=d(Et.points);if(Et.total=t(Math.floor(Math.min(S.length,1e4,V)/S.cut)*S.cut),!Et.total||Et.total<V*.5)return;Et.points=u(At.reverse(),Et.total);for(let zt=0;zt<Et.points.length;zt++){let Nt=Et.points[Math.max(0,zt-1)],It=Et.points[Math.min(zt+1,Et.points.length-1)];Et.points[zt][4]=Math.atan2(Nt[0]-It[0],It[1]-Nt[1])}return Et.capacity=Math.floor(Et.capacity*V/te),Et.outer=Math.max(...Et.points.map(zt=>Math.hypot(zt[0],zt[1]-N))),Et.name="Oval",Et.turns=t(Et.turns*Et.total/V),Et}Et.points.reverse();for(let At of Et.points)At[4]+=Math.PI;if(S.turnCount)for(let At=0;At<Et.points.length;At++){let V=Et.points[Math.max(0,At-1)],te=Et.points[Math.min(Et.points.length-1,At+1)];Et.points[At][4]=Math.atan2(V[0]-te[0],te[1]-V[1])}return Et}}let st=S.kind==="round"?1:S.kind==="oval"?2:3,nt=S.routing?[S.routing]:[...new Set([st,3,1])];for(let X of nt){let ot=S.axis?[S.axis===2]:[S.w>S.h*1.25,S.w<=S.h*1.25];for(let ut of X<3?[!1]:ot){let xt=X<3?Y(X===2):E(S,X===4,ut);if(xt)return xt.style=X,f(S,xt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:S.turnCount&&S.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":S.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let M=new WeakMap;function P(h,S,k,N){let B=M.get(h);if(!B){B=[];for(let Y of h.runs){let st=Math.ceil(Y.mm/3);for(let nt=0;nt<st;nt++)B.push([...v(Y.points,(nt+.5)*Y.mm/st).slice(0,2),Y.mm/st])}M.set(h,B)}let C=0;for(let[Y,st,nt]of B){let X=N+(S-Y)**2+(k-st)**2;C+=nt/(X*Math.sqrt(X))}return C}function T(h){return h.error||h.puck?h.error||h.name:h.name+" \xB7 "+h.total+" mm"+(h.joins?.length?" \xB7 "+h.runs.length+" sections":" in one piece")+(h.rows?" \xB7 "+h.rows+(h.horizontal?" rows":" columns"):" \xB7 "+h.turns+" turns")+" \xB7 "+h.pitch+" mm pitch"+(h.clips.length?" \xB7 "+h.clips.length+" mounts":" \xB7 adhesive only")}function y(h,S){return(S?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+_(S)+" "+p+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(h.mounts?m[h.mounts]+". Test a sample first. "+(h.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+h.clipLift+" mm headroom and "+h.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function R(h,S,k=1){if(!h.runs?.length)return"";let N=(C,Y,st)=>'<polyline points="'+C.map(([nt,X])=>t(nt)+","+t(-X)).join(" ")+'" fill="none" stroke="'+Y+'" stroke-width="'+st+'" stroke-linejoin="round"/>',B=N(h.lead,"#1ea7a4",2.7);for(let C of h.joins){B+=N(C.path,"#1ea7a4",2.8);for(let[Y,st,nt]of C.sockets)B+='<rect x="'+-h.plugW/2+'" y="'+-h.plugL/2+'" width="'+h.plugW+'" height="'+h.plugL+'" fill="#758ca8" transform="translate('+Y+" "+-st+") rotate("+-nt*180/Math.PI+')"/>';h.wireHold&&(B+='<circle cx="'+C.mid[0]+'" cy="'+-C.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let C of h.runs)B+=N(C.points,"#efaf50",S)+N(C.points,"#ffde95",S*.55);for(let[C,[Y,st,nt]]of h.clips.entries())for(let X of h.mounts===3?[C%2?-1:1]:[-1,1]){let ot=[h.mounts===2?0:S/2-.45,S/2+1.6].map(ut=>[Y+X*ut*Math.cos(nt),st+X*ut*Math.sin(nt)]);B+=N(ot,"#7893aa",2.1)}return h.joins.length&&h.runs.forEach((C,Y)=>{let st=C.points[0],nt=C.points.at(-1),X=Math.min(8,Math.max(4,6/k));B+='<g transform="translate('+(st[0]+nt[0])/2+" "+-(st[1]+nt[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(Y+1)+"</text></g>"}),B}let O="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",x={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function b(h){return h?[[x.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[x.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[x.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[x.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let I="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",z="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function U(h,S,k=.32,N=.38){let B=h/2+.38,C=.1+S+k;return[[B,0],[B,C],[B-.38-N,C+.38+N],[B-.38-N,C+.63+N],[B+.08,C+1.8]].map(([Y,st])=>[Y,B+1.35,st])}return{flux:P,options:o,limits:a,stripLimits:l,layouts:c,mountNames:m,wireNames:g,details:_,diagram:R,alt:p,flat:w,plan:s,stripPoly:r,label:T,note:O,hardware:x,supplies:b,guide:I,caution:z,tab:U,fitting:y}})();var On={photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12},nn=["Halo","Orbit","Luna","Globe"],yn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],un=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],vn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],dr=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],Ns=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function sn(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?Ns[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var dn=Math.PI,hc=n=>n*dn/180,No=(n,t)=>[n*Math.cos(hc(t)),n*Math.sin(hc(t))],Oe=n=>+n.toFixed(2),In="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function Eu(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(r,n.teaCount||o)),l=a>1?Math.max(s,Math.min(100,t/a,(e-12-s)/(a-1))):0;return{r:i,pitch:s,max:r,count:a,clipped:n.teaCount>r,centres:Array.from({length:a},(c,m)=>(2*m+1-a)*l/2)}}function uc(n){return n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}function be(n){let t=n.shape>=2,e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=t?n.tall:e?s:n.h,o=s/2,a=o+9,l=i?Math.max(58,o+(t?9:13)):Math.max(55,o+13),c=i?l:Math.max(56,r/2+13),m=l,g=-12.5,p=i?[53,115,180,245,307].map(S=>No(l-(t?5.8:6.45),S)):[[-l+16,c-6.5],[l-16,c-6.5],[-l+16,-c+6.5],[l-16,-c+6.5],[-l+6.5,0]],_=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(S=>[...No(l-5.8,S),S]):[[l-5.8,c-20,0],[l-5.8,-c+20,0],[-l+5.8,c-20,180],[-l+5.8,-c+20,180],[-l*.5,c-5.8,90],[l*.59,-c+5.8,270]];n.fastener||(p=[]);let d=t?n.tape:n.flatW,v=t?n.ledH:n.flatH,u=2.1+(n.kit||t?8:Math.max(8,v))+n.gap,f=u+1,E=f+n.edge+.23,w=E+3.45,M=26+g,P=M+r,T=o-n.edge,y=T-1.6,R=y-1-n.gap-n.ledH,O=r-16,x=n.shape===3&&O>10?Math.max(Math.hypot(T,O/2),.872*O):0,b=x?T-Math.sqrt(x*x-O*O/4):0,I=S=>{if(!x)return 0;let k=(S-.5)*r;return Math.abs(k)>=O/2?0:b+Math.sqrt(x*x-k*k)-T},z=I(.5),U=n.kit===2?Eu(n,t?2*T:s,t?2*(T-5):s):null,h=U?{puck:!0,tea:!0,name:U.count+" \xD7 LED tea light"+(U.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:U.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&y-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:r,kind:e?"round":"rect",outline:e?Array.from({length:180},(S,k)=>No(o,2*k)):null,clearHeight:u-2,radius:Math.min(s,r)/2-5-d/2,core:t?R+.21:null,height:r-24,tape:d,thick:v,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{tea:U,latches:_,tape:d,thick:v,lift:g,route:h,w:s,h:r,A:l,B:c,X:m,R:o,capA:a,tube:t,circle:e,round:i,posts:p,dz:u,D:f,C:E,F:w,zi:M,zt:P,ri:T,rd:y,rt:R,total:h.total,cutError:h.error,bulge:I,swell:z,lightWidth:t?2*dn*(T+.7*z):s,lightHeight:r}}function Ti(n,t=!1){let e=be(n),{tube:i,circle:s,A:r,B:o,w:a,h:l,zt:c}=e,m=!i&&n.vertical,g=i?a+2*(e.swell?e.swell+n.hi:0):m?Math.max(a,l+(s&&n.brace?3:0)):Math.max(a,l),p=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*o),_=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,d=Math.ceil(Math.max(g,t?0:Math.max(p,_))),v=d>256,u=d>244||n.colour&&l>144&&!s;return{large:v,near:u,span:d}}var Fs=["Classic","Balanced","Rich"];function fr(n,t,e,i=1){return[i*Math.exp(-.3*n-.052*t-.028*e),i*Math.exp(-.045*n-.55*t-.045*e),i*Math.exp(-.035*n-.053*t-1.045*e)]}var dc=n=>n>=1?255:255*(n<=.0031308?12.92*Math.max(0,n):1.055*Math.max(0,n)**(1/2.4)-.055);function fc(n){return Fs[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function pr(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(m,g,p,_){let d=Math.max(m,g,p),v=n.ink,u=r*Math.log((d+l)/(m+l)),f=o*Math.log((d+l)/(g+l)),E=a*Math.log((d+l)/(p+l));u=Math.min(5,u*v*e),f=Math.min(7,f*v*i),E=Math.min(7,E*v*s);let w=7/Math.max(7,u+f+E),M=Math.min(5,Math.floor(u*w+_)),P=Math.max(M,Math.floor((u+f)*w+_)),T=Math.min(7,Math.floor((u+f+E)*w+_));return M+8*(P-M)+64*(T-P)}}var Bn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,Ki=n=>Math.round(n*100),si=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function pc(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function Fo(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:o=""}=n;if(i!==null&&!Bn(i)||!Array.isArray(e)||!e.length||!e.every((d,v)=>d&&Number.isInteger(d.upToMm)&&d.upToMm>(v?e[v-1].upToMm:79)&&d.upToMm<=350&&Bn(d.printAndAssembly)&&Bn(d.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let d of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[d]=n[d]??null,a[d]!==null&&!Bn(a[d]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!Bn(l)||!Bn(c)||l+c>100)return null;Object.assign(a,{framePercent:l,standPercent:c});let{discountPercent:m=0,minimumPrice:g=0,roundTo90:p=!1,maxOrderMm:_=230}=n;if(!Bn(_)||!_||!Bn(m)||m>100||!Bn(g)||typeof p!="boolean")return null;if(Object.assign(a,{discountPercent:m,minimumPrice:g,roundTo90:p,maxOrderMm:_}),typeof r=="string"&&(a.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!pc(s))return null;if(a.contactEmail=s,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let d=new URL(n.orderEndpoint);(d.protocol==="https:"||d.protocol==="http:"&&d.hostname==="localhost")&&!d.username&&!d.password&&(a.orderEndpoint=d.href)}catch{}}else try{let d=new URL(o);if(d.protocol!=="https:"||d.username||d.password)return null;a.shopUrl=d.href}catch{return null}return a}function ko(n,t){let{w:e,h:i,stand:s,frame:r,shade:o,colour:a,power:l,holder:c,teaCount:m,total:g,problem:p}=t,_=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>_+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+_/10+" cm in any direction. This design is "+t.size.map(O=>+(O/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let d=n.tiers.find(O=>Math.max(e,i)<=O.upToMm);if(p||!d)return{reason:p||"This size needs an individual quote.",total:null,items:[]};let v=[];function u(O,x,b=""){v.push({label:O,value:x,note:b})}let f=Ki(d.printAndAssembly),E=Math.round(f*n.standPercent/100),w=o?0:Math.round(f*n.framePercent/100);u(o?"Shade & assembly":"Lithophane & assembly",f-E-w,"Up to "+d.upToMm+" mm"),r&&!o&&u("Printed frame",w,r),s&&u(s+" stand",E),a&&u("Full-colour lithophane",Ki(d.colourExtra));let M=v.reduce((O,x)=>O+x.value,0),P=(O,x,b=1,I="")=>u(O,x===null?null:b*Ki(x),I);if(l===0){let O=Math.max(1,Math.ceil(g/2e3));P(O+" \xD7 USB strip kit",n.stripAtCost,O,"2 m per kit with dimmer \xB7 "+Math.round(g)+" mm used");let x=t.route?.joins?.length||0;x&&(P(x+" \xD7 two-wire link",n.wireLinkAtCost??null,x,"Cut & Join"),t.route.join&&P(2*x+" \xD7 connector end",n.connectorAtCost??null,x*2,"Check compatibility"))}else if(l===1)P("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)P("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)P(m+" \xD7 LED tea light"+(m===1?"":"s"),n.teaAtCost,m,n.teaAtCost===null?"":si(Ki(n.teaAtCost))+" each \xB7 flameless");else if(l===3)u("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let T=v.some(O=>O.value===null),y=Math.round(M*(n.discountPercent??0)/100);y&&u("Discount",-y,n.discountPercent+"% off printing and assembly");let R=()=>v.reduce((O,x)=>O+(x.value??0),0);if(!T){let O=Ki(n.minimumPrice??0)-R();O>0&&u("Minimum price adjustment",O);let x=n.roundTo90?(90-R()%100+100)%100:0;x&&u("Rounding",x)}return{printing:M,items:v,incomplete:T,total:R(),reason:""}}function mc(n,t,e,i=!1,s){return ko(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?vn:yn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function mr(n,t,e){let i=t.tube?"\xD8 "+t.w+" \xD7 "+t.h:t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=nn[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+Fs[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?vn:yn)[n.stand],a=t.tea?[...new Set([...n.frame?[sn(n)[0]]:[],sn(n)[n.matchBase?0:n.standInk]])]:sn(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[un[n.style]];n.style>=3&&(l.push(dr[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape>=2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(Ns[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+sn(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+sn(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),{title:s,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:c}}function Oo(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":si(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+si(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+si(Ki(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function gc(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!pc(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function ks(n){let t=Object.fromEntries(Object.keys(On).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var _c={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var _t=n=>document.getElementById(n),gr=new URL(document.baseURI).protocol==="file:",Cu="2026-12-28",Ru=25*1024*1024,Pu=gr?"https://mehregan59.github.io/Luma_Studio/":"../";async function Iu(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=Fo(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var Lu=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>','<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>'];function Du(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${Lu[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function Bo(n,t){let e=_t("quote"),i=gr?Fo(_c):null,s=!1,r=({p:M,d:P,problem:T,spec:y,size:R})=>y?ko(i,y):mc(i,M,P,T,R);function o({p:M,d:P,housing:T,design:y=mr(M,P,T),print:R},O){_t("backPrint").hidden=!R&&!_t("printFiles");let x=Oo(y,O,_t("offer").value),b=globalThis.I18n?globalThis.I18n.mail(x):x;_t("quoteText").textContent=b,_t("lampIcon").hidden=!M,M&&(_t("lampIcon").innerHTML=Du(M.shape)),_t("lampIcon").style.color=y.colours[0],_t("orderTitle").textContent=y.title,_t("orderPicture").textContent=y.picture+(y.stand?" \xB7 "+y.stand+" stand":""),_t("orderFinish").textContent=y.finish,_t("inkChips").replaceChildren(...y.colours.map(B=>{let C=document.createElement("i");return C.style.backgroundColor=B,C.title=B,C})),_t("breakdown").hidden=!!O.reason,_t("byRequest").hidden=!O.reason,_t("quoteWhy").textContent=O.reason,_t("byRequest").querySelector("h3").textContent=O.blocked||"Individual quote";for(let B of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))B.hidden=!!O.blocked;if(!O.reason){let B=O.items.map(({label:C,value:Y,note:st})=>{let nt=document.createElement("div"),X=document.createElement("div"),ot=document.createElement("b");if(nt.className="costRow",X.textContent=C,st){let ut=document.createElement("small");ut.textContent=st,X.append(ut)}return ot.textContent=Y===null?"On request":si(Y),nt.append(X,ot),nt});_t("breakdown").replaceChildren(...B,_t("grandTotal").parentElement),_t("estimateTitle").textContent=O.incomplete?"Known subtotal":"Rough estimate",_t("grandTotal").textContent=si(O.total)}_t("quoteTime").hidden=!i.leadTime,_t("quoteTime").textContent=i.leadTime;let I=_t("makeContact"),z=i.mode==="shop",U=!gr&&!z&&!!i.orderEndpoint&&!O.blocked;_t("orderForm").hidden=!U||a,_t("orderDone").hidden=!U||!a,e.querySelector(".attachments").hidden=U||!!O.blocked,I.classList.toggle("quiet",U),U&&v();let h=z?i.shopUrl:gc(i,y,b);I.hidden=!h;let S=!z&&!O.blocked&&(U||!!h),k=!S||p(),N=_t("consentBox");if(N.hidden=!S,S){let B=U?_t("orderSend"):I;N.nextElementSibling!==B&&B.before(N)}_t("consentHint").hidden=k,_t("orderSend").disabled=l||!k,I.setAttribute("aria-disabled",String(!k)),h&&k?I.href=h:I.removeAttribute("href"),z?I.target="_blank":I.removeAttribute("target"),_t("attachmentTitle").textContent=z||!h?"Two files for your custom lamp":"Please attach two files to your email",I.textContent=z?"Visit external shop \u2197":U?"Or use an email draft \u2197":"Request a quote by email \u2197",_t("howTo").textContent=z?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":U?"The email draft opens in your mail program. Add your files yourself.":h?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,c=null,m=!1,g=null,p=()=>_t("agreePrivacy").checked&&_t("agreeTerms").checked;for(let M of e.querySelectorAll("[data-legal]"))M.href=Pu+M.dataset.legal;function _(){_t("orderProjectMark").textContent=g?"\u2713":"+",_t("orderProjectNote").hidden=!!g,_t("orderProjectName").hidden=!g,_t("orderProjectName").textContent=g?g.name+" \xB7 "+(g.size/1048576).toFixed(1)+" MB":"",_t("orderProjectAdd").hidden=!!g,_t("orderProjectRemove").hidden=!g}_t("orderProject").addEventListener("change",M=>{let P=M.target.files[0];if(M.target.value="",!P)return;let T=_t("orderStatus");if(!/\.3mf$/i.test(P.name)){T.textContent="Please choose a .3mf project file.";return}if(P.size>Ru){T.textContent="This file is larger than 25 MB. Please send it by email instead.";return}T.textContent="",g=P,_(),_t("orderProjectRemove").focus()}),_t("orderProjectRemove").addEventListener("click",()=>{g=null,_(),_t("orderProject").focus()});let d=8*1024*1024;async function v(){let M=null;try{M=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}c=M&&M.size<=d?M:null,_t("orderPhotoRow").hidden=!c,c?m||(_t("orderPhoto").checked=!0,m=!0):(_t("orderPhoto").checked=!1,m=!1)}async function u(M){if(M.preventDefault(),l||!i?.orderEndpoint||!p())return;let P=_t("orderStatus"),T=_t("orderName").value.trim(),y=_t("orderEmail").value.trim();if(!T){P.textContent="Please enter your name.",_t("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(y)){P.textContent="Please enter a valid email address.",_t("orderEmail").focus();return}let R=n(),O=r(R),x=R.design||mr(R.p,R.d,R.housing),b=new FormData;b.set("name",T),b.set("email",y),b.set("message",_t("orderMessage").value.trim()),b.set("offer",_t("offer").value.trim()),b.set("language",globalThis.I18n?.lang||"en"),b.set("designTitle",x.title),b.set("summary",Oo(x,O,_t("offer").value)),b.set("estimateTotal",O.reason?"":(O.total/100).toFixed(2)),b.set("design",R.spec?R.json():ks(R.p)),b.set("sourceUrl",location.origin+location.pathname),b.set("trap",_t("orderTrap").value),b.set("privacy","yes"),b.set("terms","yes"),b.set("policyVersion",Cu),_t("orderPhoto").checked&&c&&b.set("photo",c,"photo"),g&&b.set("project",g,g.name);let I=new AbortController,z=setTimeout(()=>I.abort(),g?18e4:45e3),U=_t("orderSend");l=!0,U.disabled=!0,U.setAttribute("aria-busy","true"),P.textContent="";try{let h=await fetch(i.orderEndpoint,{method:"POST",body:b,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:I.signal}),S=await h.json().catch(()=>null);if(!h.ok||!S?.ok||typeof S.reference!="string")throw Error("failed");a=!0,_t("orderRef").textContent=S.reference,_t("orderForm").hidden=!0,_t("orderDone").hidden=!1,_t("orderDone").focus()}catch{P.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(z),l=!1,U.disabled=!p(),U.removeAttribute("aria-busy")}}_t("orderForm").addEventListener("submit",u);for(let M of["agreePrivacy","agreeTerms"])_t(M).addEventListener("change",()=>f());function f(){if(_t("maker")&&(_t("maker").hidden=!i||s),_t("miniMaker")&&(_t("miniMaker").hidden=!i||!s),_t("priceButton")&&(_t("priceButton").hidden=!i),_t("printChoice")&&(_t("printChoice").hidden=!i),!i)return;let M=n(),P=r(M),T=P.blocked?P.blocked:P.reason?"Quote":(P.incomplete?"From ":"")+si(P.total);for(let y of document.querySelectorAll("[data-price]"))y.textContent!==T&&(y.textContent=T);_t("priceButton")?.removeAttribute("aria-label");for(let y of document.querySelectorAll("[data-action-text]"))y.textContent=P.blocked?"See size limit":P.reason?"Individual quote":"View estimate";for(let y of document.querySelectorAll("[data-estimate],#freeFiles"))y.disabled=M.busy;e.open&&o(M,P)}function E(){if(!i||n().busy)return;a=!1,m=!1,_t("orderStatus").textContent="",_();let M=n();o(M,r(M)),_t("fileStatus").textContent="",_t("requestDetails").open=!1,_t("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function w(){e.open&&e.close(),n().print?n().print():_t("printFiles").click()}return _t("foldMaker")&&(_t("foldMaker").onclick=()=>{s=!0,f(),_t("miniMaker").focus()}),_t("freeFiles")&&(_t("freeFiles").onclick=w),_t("backPrint").onclick=w,_t("offer").oninput=f,_t("backEdit").onclick=_t("exitQuote").onclick=()=>e.close(),document.addEventListener("click",M=>{M.target.closest("[data-estimate]")&&E()}),_t("exportSettings").onclick=()=>{let{p:M,d:P,housing:T,spec:y,json:R}=n(),O=y?"Luma_Design.json":"Luma_"+mr(M,P,T).title.split(" ")[0]+"_"+P.w+"x"+P.h+"_Settings.json";t(O,new Blob([y?R():ks(M)],{type:"application/json"})),_t("fileStatus").textContent="Downloaded "+O+". The photo is separate."},_t("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(_t("quoteText").textContent),_t("quoteStatus").textContent="Request copied."}catch{_t("requestDetails").open=!0;let M=_t("quoteText"),P=window.getSelection();M.focus(),P.selectAllChildren(M),_t("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},_t("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([_t("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},gr||Iu().then(M=>{i=M,!i&&M===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),f()}),f}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=u=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[u]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=u=>Number.isInteger(u.i)&&u.i>=0&&u.i<=32,o=u=>u.i===5||u.i>=8&&u.i<=14&&u.i!==9||u.i>=26&&u.i<=31;function a(u,f){for(let[E,[w,M,P]]of Object.entries(s)){let T=Object.hasOwn(u,E)?u[E]:i[E];if(!Number.isFinite(T)||T<w||T>M||E==="look"&&!Number.isInteger(T)||E==="nozzle"&&![.2,.4].includes(T))throw Error("Invalid colour settings.");f[E]=T}for(let E of["strongDots","cluster"]){if(Object.hasOwn(u,E)&&typeof u[E]!="boolean")throw Error("Invalid colour settings.");f[E]=u[E]??!1}f.colour=r(f)&&u.colour===!0}function l(u,{heading:f,segments:E,range:w,checkbox:M,note:P,proof:T,spacing:y}){return f("Bambu CMYK lithophane")+P("Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.")+P("Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.")+E("look",[["Classic",0],["Balanced",1],["Rich",2]])+P(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][u.look])+w("ink","Colour dose")+"<details><summary>Filament balance</summary>"+w("cyan","Cyan")+w("magenta","Magenta")+w("yellow","Yellow")+P("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+M("strongDots","Use wider colour patches")+"</details>"+w("blend","Colour dither")+E("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(y||w("pitch","Image spacing"))+(T||"")+P("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let c=(u,f)=>u.map(E=>Math.round(Math.max(0,Math.min(1,(E/255-.5)*f+.5))*255));function m(u,f){let E=u.findIndex(([M])=>M===f);if(E<0)return"";let w=(M,P,T)=>u[M]?'<button class="'+T+'" data-tab="'+u[M][0]+'">'+P+": "+u[M][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+w(E-1,"Previous","stepBack")+"<small>Step "+(E+1)+" of "+u.length+"</small>"+w(E+1,"Next","stepNext")+"</nav>"}let g=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],p="bambu";try{let u=localStorage.getItem("lumaSlicer");g.some(([f])=>f===u)&&(p=u)}catch{}let _={project:{bambu:["Download the 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project.","Select your installed printer and filament. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the complete STL kit and import the parts at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};function d(u){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+g.map(([f,E])=>'<button data-slicer="'+f+'" aria-pressed="'+(f===p)+'">'+E+"</button>").join("")+'</div><ol class="slicerSteps">'+_[u][p].map(f=>"<li>"+f+"</li>").join("")+"</ol>"+(p==="orca"&&u==="project"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let v=u=>'<ul class="readyList" aria-label="Before you download">'+u.map(([f,E])=>'<li class="'+(f?"ok":"todo")+'"><span aria-hidden="true">'+(f?"\u2713":"!")+"</span>"+E+"</li>").join("")+"</ul>";globalThis.LumaSettings={exportCentre:d,checklist:v,get slicer(){return p},setSlicer(u){if(g.some(([f])=>f===u)){p=u;try{localStorage.setItem("lumaSlicer",u)}catch{}}},stepNav:m,adjustedRgb:c,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,flatColour:o,readColour:a,colourControls:l}})();var _r=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function zo(n,t){return(n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((i,s)=>i?[[s,i]]:[])}function Ho(n,t,e){return zo(t,e).some(([i])=>i===n)?n:0}var Ye=Math.PI*2,oi=(n,t,e)=>Math.max(t,Math.min(n,e)),Xe=(n,t,e)=>n+(t-n)*e,Go=n=>n-Math.floor(n),Mc=(n,t)=>(n%t+t)%t,xc=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],wc=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."],["Origami","Table","Pleated lantern",150,180,0,40,12,1,1,"Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds."],["Wave","Table","Rippled lantern",150,185,0,0,10,1,1,"Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo."],["Moon","Bedside","Globe lamp",170,147,0,0,0,1,1,"A round globe on a short neck. Wrap one panorama around it or combine up to four photos."],["Pagoda","Table","Tiered lantern",180,200,0,0,0,1,1,"Three stepped tiers narrow towards the top. Place the main subject on the widest tier."],["Hourglass","Table","Waisted lamp",170,200,0,0,0,1,1,"A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well."],["Dome","Bedside","Dome night light",170,140,0,0,0,1,1,"A rounded dome with a flat base and a small open top. A close-up works well on the curve."],["Cone","Table","Tapered shade",170,180,0,0,0,1,1,"A classic tapered shade that wraps your photo evenly from base to rim."],["Lantern","Table","Hexagon lantern",150,180,6,0,0,1,1,"Six flat faces around one light. Combine up to four photos or wrap one panorama."],["Fan","Flat","Folding fan",230,108,0,0,0,3,1,"An open fan with a curved top edge. A wide photo or a landscape fills it best."],["Diamond","Flat","Diamond tile",140,180,0,0,0,3,1,"A square turned on its point. Keep the main subject near the centre."],["Drop","Flat","Teardrop",124,160,0,0,0,3,1,"A soft drop with a pointed top for portraits or botanical photos."],["Cloud","Flat","Cloud",200,130,0,0,0,3,1,"A rounded cloud outline for nursery and family photos."],["Star","Flat","Five-point star",180,171,0,0,0,3,1,"A five-point star. Keep faces in the centre, away from the points."],["Polaroid","Flat","Instant photo",110,132,0,0,0,3,1,"A photo window with a white border and a wider strip below, like an instant print."],["Book","Folded","Folding diptych",220,150,0,0,0,3,1,"Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold."]],Uu=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9],[.82,.92,.98,1,.98,.92,.82],[.9,.94,.98,1,.98,.94,.9],[.5,.745,.943,1,.943,.745,.5],[1,.72,.86,.6,.72,.46,.5],[1,.82,.64,.56,.64,.82,1],[1,.985,.94,.86,.74,.56,.3],[1,.9,.8,.7,.6,.5,.4],[1,1,1,1,1,1,1]];var Wo=n=>n>=15&&n<=25,Ei=32,Nu=30,Fu=31,ku=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6],Pe=n=>n.i>=8&&n.i<=14||n.i>=26&&n.i<=32,bn=n=>Pe(n)||n.i===2||n.i===5,vr=n=>Pe({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Ou(n){let[,,,t,e,i,s,r,o,a]=wc[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:s,ribs:r,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(Wo(n)?Uu[n-15]:xc[n]||xc[3]).slice(),low:1,high:2.8,photoLayout:0,picture:ku[n],zoom:1,offset:0,vertical:0,contrast:1,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:bn({i:n})?6:8,tapeH:bn({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:n===Ei?60:80,brightness:100,origin:n,frame:n===Ei?0:1,fastener:1,bezel:[11,27,30].includes(n)?22:[12,26,28,29].includes(n)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:n===Ei?0:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:zu[0][1].slice()}}var Os=n=>Math.round(n*100)/100;function ri(n){return Pe(n)&&n.frame===2}function Bu(n){ri(n)&&(n.w=Os(n.recessW-2*n.gap),n.h=Os(n.recessH-2*n.gap))}var zu=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function br(n){let t=n.teaD+7.8,e=ri(n)?n.sightW:n.w-2*n.lip,i=ri(n)?n.sightH:n.h-2*n.lip,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),r=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(s,n.teaCount||r)),a=n.teaCount>s,l=i>105,c=e/o>100,m=(ri(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,g=l||c||m,p=[];a&&p.push("Reduced to "+o+" to fit this width."),c&&(p.push("The edges may look dark."),s>=r&&p.push("Try "+r+" LED tea lights.")),l&&p.push("The top may look dark even with more lights along the base."),m&&!c&&!l&&p.push("The image may look dark at this distance."),g?p.push(ri(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):p.push("Allow for a soft glow. Test brightness with your actual LED and print.");let _=p.join(" "),d=o>1?(e-12-t)/(o-1):100,v=Math.max(t,Math.min(100,e/o,d));return{pitch:t,spacing:v,maxCount:s,suggested:r,count:o,tall:l,wide:c,deep:m,clipped:a,dim:g,tip:_}}function Hu(n,t){let e=n.teaD/2+.4,i=e+3.5,s=t.slot/2,r=s+5,o=-r-n.setback-i,a=r+13,l=o-i-12,c=[a,r,-r,o+i,o,o-i,l],m=br(n),g=m.count,p=m.spacing*(g-1)/2,_=Array.from({length:g},(M,P)=>(2*P+1-g)*m.spacing/2),d=Math.max(p+i+6+(n.spread-38)*.24,t.W*n.spread/200),v=[10,20,20,i+3+p,i+3+p,i+3+p,10],u=(M,P)=>{let T=(M+P)/6,y=n.teaStyle===1?Xe(n.plan[M],n.plan[M+1],P):Mr({i:14,r:n.plan},T),R=v;return Xe(Xe(R[M],R[M+1],P),d,y)},f=[],E=[12,10,12,16,16,12],w=0;for(let M=0;M<6;M++)for(let P=0;P<=E[M];P++){if(P===0&&M)continue;let T=P/E[M],y=Xe(c[M],c[M+1],T),R=u(M,T);f.push({x:R,d:y,stage:M+T}),w=Math.max(w,2*R)}for(let M of[1,-1]){let P=M*s,T=f.findIndex(x=>x.d<P);if(Math.abs(f[T-1].d-P)<1e-5||Math.abs(f[T].d-P)<1e-5)continue;let{x:y,stage:R}=f[T-1],O=(P-f[T-1].d)/(f[T].d-f[T-1].d);f.splice(T,0,{x:Xe(y,f[T].x,O),stage:Xe(R,f[T].stage,O),d:P})}return{r:e,A:i,slot:s,lip:r,center:o,front:a,back:l,z:c,max:d,rows:f,maxWidth:w,depth:a-l,half:u,guide:m,count:g,extra:p,limits:v,centres:_}}function xr(n){let t=ri(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),s=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),r=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:r+n.high+2.35+4*Math.max(...n.mould),l=o+a,c=!!n.stand,m=n.i===9&&n.power>=2?r:0,g=l-(e?0:m),p=n.arc*Math.PI/360,_=m&&!e?Math.min(8,n.bezel**2*Math.sin(p)/(4*n.w*Math.cos(p)**3)):0,d=(a-(e?0:m)-o-_)/2,v=c&&n.stand===7,u=v?i*([11,13,27,28,30].includes(n.i)?.69:.98):i*n.spread/100,f=g+(e&&n.stand!==3?.5:.8)+_,E=e&&n.stand!==3?9:5,w=v?Math.max(f+(e?26:10),s*.28):f+n.reach,M=c?n.lift:0,P={W:i,H:s,curve:r,depth:o,front:a,seat:l,width:u,reach:w,slot:f,foot:M,stand:c,lip:E,bare:e,bow:m,mid:d};if(c&&n.stand===3){let T=Hu(n,P);Object.assign(P,{tea:T,reach:T.depth,width:T.maxWidth,foot:n.teaBase})}return P}function Bs(n,t=n.power){return t===0?2+Math.max(8,n.tapeH)+6+1.5:t===1?16+1.5:5}function Vo(n){if(!Pe(n))return"";if(ri(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function Xo(n){if(n.power===4){let i=br(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:Os(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=yr(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var yc=new WeakMap;function Yo(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let s=Math.min(n.w/2,n.h/2);return[s,s-n.h/2]}if(!Pe(n))return[t/2,0];let e=0,i=0;for(let s=-10;s<=10;s++){let r=n.h*s/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[c,m]of[[l,0],[l,1],[0,l],[1,l]]){let g=zs(n,c,m);o=Math.min(o,Math.hypot(g[0],(g[1]-.5)*n.h-r))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(r)<Math.abs(i))&&(e=o,i=r)}return[e,i]}function Vu(n){if(Pe(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let s=i/120,r=(s-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin(Ye*s);t.push([r,-n.h/2+o]),e.unshift([r,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*s-1)**2)):0)])}return t.concat(e)}function yr(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(c=>n[c])].join("/"),e=yc.get(n);if(e&&e.key===t)return e.value;let[i,s]=bn(n)?Yo(n):[0,0],r=bn(n)?null:Math.max(n.bend,oi(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=bn(n)?Vu(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(Pe(n)?xr(n).depth:Bs(n))-2,radius:i-5-n.tape/2,cy:s,core:r,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return yc.set(n,{key:t,value:l}),l}var Gu="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function Sc(n){let t=Xo(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,s=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,r=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,s),c=Mr(n,l);if(c<o&&(o=c,r=l),l===s)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(r*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function qo(n){if(!vr(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(n.i===Ei&&(n.frame||n.stand||n.power!==3))return Tc;if(n.i===27&&n.stand===3)return Wu;if(Vo(n))return Vo(n);if(Pe(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(br(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=xr(n);return n.teaH-4<(e.H-(ri(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(Pe(n)){if(!n.frame)return Ec;let e=xr(n).depth;if(e+1e-6<Bs(n))return"This light needs "+Os(Bs(n))+" mm behind the insert. Only "+Os(e)+" mm is available."}if(bn(n)&&n.power===1&&Yo(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return Gu;let t=Xo(n);if(n.power===0&&yr(n).error)return yr(n).error;if(!bn(n)){let e=Sc(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var Wu="Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.",Tc="Book stands on its own fold. Choose no frame, no stand and daylight.",Ec="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function Ac(n,t){let e={...n,power:t};return Pe(n)&&t<2&&(e.fastener=1),Pe(n)&&t===4?(e.stand=3,e):(Pe(n)&&e.stand===3&&(e.stand=7),Pe(n)&&t!==3&&n.frame===1&&(e.depth=Math.max(n.depth,Math.ceil(Bs(n,t)))),e)}function Xu(n,t){if(!vr(n.i).includes(t))return"Unavailable for this shape.";if(n.i===Ei&&t!==3)return Tc;if(t===3||t===2)return"";if(Pe(n)&&!n.frame&&t<2)return Ec;let e=Ac(n,t),i=qo(e);return t===0&&bn(e)&&i&&i===yr(e).error?"":i}function Cc(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,s=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return oi((i-(e?3:10))/s,0,1)}function Rc(n,t,e){return Xe(4,Xe(n.high,n.low,e),Cc(n,t))}function Yu(n){let t=Ye/5,e=Mc(n-Math.PI/2,t),i=e<=t/2?e:t-e,s=.55*Math.cos(t/2),r=.55*Math.sin(t/2);return r/(Math.cos(i)*r-Math.sin(i)*(s-1))}function qu(n,t,e){let i=2*t-1,s=2*e-1,r=Math.max(Math.abs(i),Math.abs(s));if(r<1e-9)return[0,.809017/1.809017,0];let o=Math.PI/5,a=m=>1.5*m-.5*m*m*m,l=Math.abs(i)>=Math.abs(s)?(i>0?-.1:1.1)*Math.PI+o*a(s/i):s>0?.5*Math.PI-2*o*a(i/s):1.5*Math.PI-o*a(i/s),c=r*Yu(l);return[c*Math.cos(l)/.9510565*n.w/2,(c*Math.sin(l)+.809017)/1.809017,0]}function Pc(n){if(n.i!==Fu)return null;let t=.06*n.w;return{x:t/n.w,y:t/n.h,w:1-2*t/n.w,h:1-t/n.h-.22}}function zs(n,t,e){let i=2*t-1,s=Math.abs(i),r=Math.min(.99999,s);if(n.i===14)return[(t-.5)*n.w*Mr(n,e),e,0];if(n.i===Nu)return qu(n,t,e);let o=0,a=1,l=0;if(n.i===9){let m=n.arc*Math.PI/360,g=n.w/(2*Math.sin(m));l=Math.sqrt(g*g-(i*n.w*.5)**2)-g*Math.cos(m)}else if(n.i===10)a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i));else if(n.i===11)o=.66*r**1.25,a=.66+.34*Math.sqrt(1-(2*r-1)**2);else if(n.i===12)o=Math.max(0,r-.5),a=1-o;else if(n.i===13)o=.5-.5*Math.sqrt(1-r*r),a=1-o;else if(n.i===26){let m=r*.9396926;o=((m<=.3288924?Math.sqrt(.1225-m*m):m/2.7474774)-.119707)/.880293,a=(Math.sqrt(1-m*m)-.119707)/.880293}else if(n.i===27)o=.5*r,a=1-o;else if(n.i===28)o=.5-.5*Math.sqrt(1-r*r),a=.5+.5*(1-r)**1.25;else if(n.i===29){let m=r>=.1?.36*Math.sqrt(Math.max(0,1-((r-.55)/.45)**2)):-1;a=Math.max(r<.52?.55+.45*Math.sqrt(1-(r/.52)**2):0,m<0?0:.36+m),o=r>.55?.36-m:0}else n.i===Ei&&(l=s*n.w*.5*Math.tan(n.arc*Math.PI/360));let c=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,Xe(o-c,a+c,e),l]}function Mr(n,t){let e=oi(6*t,0,6),i=Math.min(5,Math.floor(e)),s=e-i,r=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3||n.i===21)return Xe(r,o,s);let a=(m,g)=>m*g>0?2*m*g/(m+g):0,l=i===0?o-r:a(r-n.r[i-1],o-r),c=i===5?o-r:a(o-r,n.r[i+2]-o);return r+s*(l+s*(3*(o-r)-2*l-c+s*(l+c-2*(o-r))))}function Zu(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,oi(n.w*.166,21,35))+2*n.tapeH+12)}function Ai(n,t,e){let i=n.sides,s=t-n.twist/360*Ye*(e-.5),r=n.w/2*Mr(n,e);if(i>=3){let o=Mc(s+Math.PI/i,Ye/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=Xe(1,a,.72)),r*=a}if(n.ribs){let o=n.ribs*(s+(n.i===19?.3*Math.sin(Ye*e):0));r*=n.i===18?1-.2*Math.abs(Go(o/Ye)-.5):1-(n.i===19?.07:.045)*(1-Math.cos(o))}return n.i!==3&&(n.power===0||n.power===1||n.power===2)&&(r=Xe(Zu(n)/2+4,r,Cc(n,e))),r}function ju(n){let t=0,e=0,i=1/0;for(let s=0;s<=96;s++){let r=Ai(n,Ye*s/96,0);for(let o=1;o<=90;o++){let a=Ai(n,Ye*s/96,o/90);t=Math.max(t,Math.abs(a-r)*90/n.h),e=Math.max(e,2*a,2*r),i=Math.min(i,a,r),r=a}}return{slope:Math.round(Math.atan(t)*360/Ye),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function vc(n,t,e,i){let s=n.picture===7&&n.photos?.length>1,r=bn(n)?e:Go(.5+(Dc(n,e,i)-.5)*(s?1:n.repeats)),o=Math.floor(r*(t.w-1)),a=Math.floor((1-i)*(t.h-1)),l=(o+a*t.w)*4,c=s?1:n.contrast,m=t.rgba,g=oi(((m[l]*.2126+m[l+1]*.7152+m[l+2]*.0722)/255-.5)*c+.5,0,1);return Xe(.52,g,Math.min(1,Math.min(r,1-r)*60,Math.min(i,1-i)*n.h/2.5))}function Ic(n){if(Pe(n)){let s=4*Math.ceil(n.w/.5/4),r=Math.ceil(n.h/.5);return{cols:s,rows:r,triangles:4*(s*r+s+r)}}let t=n.sides||6,e=Math.ceil(oi(Math.PI*n.w/.95,260,650)/t)*t,i=Math.ceil(oi(n.h/.72,130,340));return{cols:e,rows:i,triangles:4*e*(i+1)}}function $u(n,t){if(!Pe(n)&&n.i!==6&&!Wo(n.i))throw Error("Use Create shape to make a test shell.");if(!vr(n.i).includes(n.power)||![14,27].includes(n.holder)||qo(n))throw Error("Review the lighting fit.");let{cols:e,rows:i,triangles:s}=Ic(n),r=new ArrayBuffer(84+50*s),o=new DataView(r);o.setUint32(80,s,!0);let a=84;function l(d){o.setFloat32(a,d,!0),a+=4}function c(d,v,u){let f=v[0]-d[0],E=v[1]-d[1],w=v[2]-d[2],M=u[0]-d[0],P=u[1]-d[1],T=u[2]-d[2],y=E*T-w*P,R=w*M-f*T,O=f*P-E*M,x=Math.hypot(y,R,O);if(!(x>1e-10))throw Error("Degenerate face. Change the outline.");l(y/x),l(R/x),l(O/x);for(let b of[d,v,u])l(b[0]),l(b[1]),l(b[2]);a+=2}if(Pe(n)){let d=(u,f,E,w)=>{c(u,f,E),c(u,E,w)},v;for(let u=0;u<=i;u++){let f=[];for(let E=0;E<=e;E++){let w=E/e,[M,P,T]=zs(n,w,u/i),y=P*n.h,R=Xe(n.high,n.low,vc(n,t,oi(M/n.w+.5,0,1),P)),O=[M,y,T],x=[M,y,T+R];if(f.push([O,x]),E){let[b,I]=f[E-1];if(u===0&&d(b,O,x,I),u===i&&d(b,I,x,O),u){let[z,U]=v[E-1],[h,S]=v[E];d(U,S,x,I),d(z,b,O,h)}}if(u&&(!E||E===e)){let[b,I]=v[E];E?d(b,O,x,I):d(b,I,x,O)}}v=f}if(a!==r.byteLength)throw Error("Incomplete file.");return r}function m(d){let v=[],u=[],f=d/i,E=f*n.h;for(let w=0;w<e;w++){let M=w/e,P=Ye*(M-.5),T=Ai(n,P,f),y=Math.sin(P),R=-Math.cos(P),O=T-Rc(n,f,vc(n,t,M,f));if(!(O>1))throw Error("Increase the neck diameter.");v.push([y*T,R*T,E]),u.push([y*O,R*O,E])}return[v,u]}function g(d,v){for(let u=0;u<e;u++){let f=(u+1)%e;c(d[u],d[f],v[f]),c(d[u],v[f],v[u])}}let[p,_]=m(0);g(_,p);for(let d=1;d<=i;d++){let[v,u]=m(d);g(p,v),g(u,_),p=v,_=u}if(g(p,_),a!==r.byteLength)throw Error("Incomplete file.");return r}typeof module<"u"&&(module.exports={photoWindow:Pc,bedside:Wo,isArt:Pe,gallery:wc,lightCircle:Yo,teaSizing:br,artSize:xr,frameIssue:Vo,withLight:Ac,choiceIssue:Xu,minTray:Bs,syncInsert:Bu,throat:Sc,start:Ou,analyse:ju,testSTL:$u,dimensions:Ic,hardware:Xo,fitIssue:qo,allowed:vr,tilePoint:zs,radius:Ai,wall:Rc});function Ku(n){if(bn(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let s=(i/720-.5)*Ye,r=Ai(n,s,.5),o=[r*Math.sin(s),-r*Math.cos(s)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function Ju(n){let t=[],e=(i,s)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,s*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(s-.5)*n.h+.061*n.h*Math.sin(Ye*i)];let[r,o]=zs(n,i,s);return[r,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let s=0;s<128;s++){let r=s/128;t.push(e(i===0?r:i===1?1:i===2?1-r:0,i===0?0:i===1?r:i===2?1:1-r))}return t}globalThis.LumaGallerySurface={wrapWidth:Ku,outline:Ju,radius:Ai,panel:bn,tilePoint:zs,isArt:Pe,photoWindow:Pc,BOOK:Ei};var bc=new WeakMap;function Lc(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=bc.get(n);if(e?.key===t)return e;let i=[0],s=720,r;for(let l=0;l<=s;l++){let c=(l/s-.5)*Ye,m=Ai(n,c,.5),g=[m*Math.sin(c),-m*Math.cos(c)];r&&i.push(i.at(-1)+Math.hypot(g[0]-r[0],g[1]-r[1])),r=g}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return bc.set(n,a),a}function Dc(n,t,e){let i=Go(t-n.twist/360*(e-.5))*720,s=Math.floor(i),r=Lc(n).lengths;return Xe(r[s],r[s+1],i-s)}function Qu(n,t,e){let i=Lc(n).lengths,s=0,r=720;for(;r-s>1;){let a=s+r>>1;i[a]>t?r=a:s=a}return((s+(t-i[s])/(i[r]-i[s]))/720-.5)*Ye+n.twist/360*Ye*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:Dc,photoAngle:Qu});function Zo(n,t,{span:e=4,seamWidth:i=0}={}){let s=Array.from(n.v,p=>Math.round(p*1e4)/1e4),r=[];for(let p=0;p<n.t.length;p+=3){let _=n.t[p],d=n.t[p+1],v=n.t[p+2];r.push(_,d,v)}for(let p=0;p<12;p++){let _=new Map,d=(f,E)=>f<E?f+":"+E:E+":"+f,v=(f,E)=>{let w=d(f,E);if(_.has(w))return;let M=s[3*f]-s[3*E],P=s[3*f+1]-s[3*E+1];if(Math.hypot(M,P)>e){let T=s.length/3;s.push((s[3*f]+s[3*E])/2,(s[3*f+1]+s[3*E+1])/2,(s[3*f+2]+s[3*E+2])/2),_.set(w,T)}};for(let f=0;f<r.length;f+=3)v(r[f],r[f+1]),v(r[f+1],r[f+2]),v(r[f+2],r[f]);if(!_.size)break;if(s.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let u=[];for(let f=0;f<r.length;f+=3){let E=r[f],w=r[f+1],M=r[f+2],P=_.get(d(E,w)),T=_.get(d(w,M)),y=_.get(d(M,E)),R=P!==void 0,O=T!==void 0,x=y!==void 0;R&&O&&x?u.push(E,P,y,P,w,T,y,T,M,P,T,y):R&&O?u.push(E,P,M,P,T,M,P,w,T):O&&x?u.push(w,T,E,T,y,E,T,M,y):x&&R?u.push(M,y,w,y,P,w,y,E,P):R?u.push(E,P,M,P,w,M):O?u.push(w,T,E,T,M,E):x?u.push(M,y,w,y,E,w):u.push(E,w,M)}r=u}let o=[],a=new Uint32Array(s.length/3),l=new Map;for(let p=0;p<s.length;p+=3){let _=t(s[p]*(i?1-.02/i:1),s[p+1],s[p+2]),d=_.map(u=>Math.round(u*1e5)).join("/");if(!_.every(Number.isFinite))throw Error("Invalid colour surface.");let v=l.get(d);v===void 0&&(v=o.length/3,l.set(d,v),o.push(..._)),a[p/3]=v}let c=[],m=new Map;for(let p=0;p<r.length;p+=3){let _=a[r[p]],d=a[r[p+1]],v=a[r[p+2]];if(_===d||d===v||_===v)continue;let u=[_,d,v].sort((f,E)=>f-E).join("/");if(m.has(u)){c[m.get(u)]=-1;continue}m.set(u,c.length),c.push(_,d,v)}let g=[];for(let p=0;p<c.length;p+=3)c[p]!==-1&&g.push(c[p],c[p+1],c[p+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(g)}}function jo(n){let t=new Float32Array(n.reduce((r,o)=>r+o.v.length,0)),e=new Uint32Array(n.reduce((r,o)=>r+o.t.length,0)),i=0,s=0;for(let r of n){t.set(r.v,i);for(let o of r.t)e[s++]=o+i/3;i+=r.v.length}return{v:t,t:e}}function wr(n,t,e,i,s,r,o){let a=e,l=1;for(o[t+a]=1;a<i;){let c=Math.min(i,a+r),m=n[t+a],g=a+1,p=-1/0,_=1/0;for(let d=g;d<=c;d++){let v=d-a,u=n[t+d]-m,f=u/v;if(f>=p&&f<=_&&(g=d),p=Math.max(p,(u-s)/v),_=Math.min(_,(u+s)/v),p>_)break}o[t+g]=1,l++,a=g}return l}function Uc(n,t,e,i){let{m:s,n:r,doses:o}=n,a=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),c=new Uint8Array(a*l);for(let g=0;g<l;g++)for(let p=0;p<a;p++){let _=3*(g*i*s+p*e),d=o[_+t];d&&(c[g*a+p]=8*((t?o[_]:0)+(t>1?o[_+1]:0))+d)}let m=null;for(let g=0;g<5;g++){let p=c.slice(),_=[];for(let d=0;d<l;d++)for(let v=0;v<a;v++){let u=d*a+v,f=p[u];if(f===0)continue;let E=1;for(;v+E<a&&p[u+E]===f;)E++;let w=E,M=1,P=E;for(let T=1;d+T<l&&p[u+T*a]===f;T++){let y=1;for(;y<E&&p[u+T*a+y]===f;)y++;if(g===0&&y<E)break;E=y;let R=(T+1)*E;(g===1||R>P||R===P&&g===3)&&(w=E,M=T+1,P=R)}if(g===4){for(w=1;v+w<a&&p[u+w]===f;)w++;for(M=1;d+M<l;){let T=u+M*a;if(v&&p[T-1]===f||v+w<a&&p[T+w]===f)break;let y=0;for(;y<w&&p[T+y]===f;)y++;if(y<w)break;M++}}for(let T=0;T<M;T++)p.fill(0,u+T*a,u+T*a+w);_.push(v*e,v+w===a?s:(v+w)*e,d*i,d+M===l?r:(d+M)*i,f)}(m===null||_.length<m.length)&&(m=_)}return m}function Sr(n,t,e,i){let{m:s,n:r,u:o,v:a,z:l}=t,c=n.shape===1,m=s+1,g=o/s,p=Math.max(2,Math.floor(.62/g)),_=.006,d=new Uint8Array(l.length),v=new Int32Array(r+1),u=new Int32Array(r+1),f=I=>c?o*.5*Math.sqrt(Math.max(0,1-(2*I/r-1)**2)):o*.5,E=0;for(let I=0;I<=r;I++){let z=f(I),U=I*m;if(v[I]=E,z<1e-5){u[I]=E++;continue}let h=c?Math.floor((.5-z/o)*s+1e-4):0,S=s-h;if(n.compact){let Y=c&&S-h>2?1:0;Y&&(d[U+h]=d[U+S]=1,E+=2),E+=wr(l,U,h+Y,S-Y,.01,Math.max(1,Math.floor(1.6/g)),d),u[I]=E-1;continue}let k=h,N=0,B=-1/0,C=1/0;d[U+h]=1,E++;for(let Y=h+1;Y<=S;Y++){let st=Y-k,nt=l[U+Y]-l[U+k],X=nt/st;st>1&&(X<B||X>C||st>p||c&&(Y===h+2||Y===S))&&(k=Y-1,d[U+k]=1,E++,B=-1/0,C=1/0),N=l[U+Y]-l[U+k],B=Math.max(B,(N-_)/(Y-k)),C=Math.min(C,(N+_)/(Y-k))}d[U+S]=1,u[I]=E++}let w=[];for(let I=v[0];I<=u[0];I++)w.push(I);for(let I=1;I<r;I++)w.push(u[I]);for(let I=u[r];I>=v[r];I--)w.push(I);for(let I=r-1;I>0;I--)w.push(v[I]);let M=w.length,P=new Float32Array(3*(E+(i?3:1)*M+1)),T=new Uint32Array(3*(2*E+(i?6:2)*M-2)),y=0,R=0;function O(I,z,U){P[y++]=I,P[y++]=z,P[y++]=e+U}function x(I,z,U){T[R++]=I,T[R++]=z,T[R++]=U}for(let I=0;I<=r;I++){let z=f(I),U=a*(I/r-.5),h=I*m;if(z<1e-5)O(0,U,l[h+(s>>1)]);else for(let C=0;C<=s;C++){if(!d[h+C])continue;let Y=Math.max(-z,Math.min(z,(C/s-.5)*o));O(Y,U,l[h+C])}if(I===0)continue;let S=v[I-1],k=v[I],N=u[I-1],B=u[I];for(;S<N||k<B;)k===B||S<N&&P[3*(S+1)]-P[3*k]<=P[3*(k+1)]-P[3*S]?(x(S,S+1,k),S++):(x(S,k+1,k),k++)}if(i){let I=0;for(let z of[Math.min(.11,n.band*.25),n.band]){let U=y/3;for(let h=0;h<M;h++){let S=3*w[h];O(P[S]*((o+2*z)/(o+2*I)),P[S+1]*((a+2*z)/(a+2*I)),n.edge)}for(let h=0;h<M;h++){let S=(h+1)%M;x(w[h],U+h,U+S),x(w[h],U+S,w[S])}for(let h=0;h<M;h++)w[h]=U+h;I=z}}let b=y/3;for(let I of w)O(P[3*I],P[3*I+1],0);O(0,0,0);for(let I=0;I<M;I++){let z=(I+1)%M;x(w[I],b+I,b+z),x(w[I],b+z,w[z]),x(b+M,b+z,b+I)}if(y!==P.length||R!==T.length)throw Error("Relief triangulation failed.");return{v:P,t:T}}function Nc(n,t,e,i,s){if(t.tube)return td(n,t,e,i,s);let{w:r,h:o,R:a,circle:l,D:c}=t,m=new Float32Array((e+1)*(i+1));for(let g=0;g<=i;g++){let p=g/i;for(let _=0;_<=e;_++){let d=_/e,v=l?a-Math.hypot((d-.5)*r,(p-.5)*o):Math.min(r*Math.min(d,1-d),o*Math.min(p,1-p));m[g*(e+1)+_]=s(d,p,v)}}return Sr(n,{m:e,n:i,u:r,v:o,z:m},c,!1)}function td(n,t,e,i,s){let{ri:r,zi:o,h:a}=t,l=i+1,c=new Float32Array(e*l),m=new Uint8Array(c.length),g=new Uint32Array(e+1),p=Math.max(2,Math.floor(.82*i/a)),_=.006,d=0;for(let M=0;M<e;M++){let P=M*l;g[M]=d;let T=0,y=-1/0,R=1/0;m[P]=1,d++,c[P]=n.edge;for(let O=1;O<=i;O++){let x=O/i,b=s(M/e,x,a*Math.min(x,1-x)),I=Math.max(0,a*(1-x)-n.band);if(c[P+O]=O===i?n.edge:Math.min(c[P+O-1]+.92*a/i,Math.max(b,n.edge-.92*I)),n.compact)continue;let z=O-T,U=(c[P+O]-c[P+T])/z;z>1&&(U<y||U>R||z>p)&&(T=O-1,m[P+T]=1,d++,y=-1/0,R=1/0);let h=c[P+O]-c[P+T];y=Math.max(y,(h-_)/(O-T)),R=Math.min(R,(h+_)/(O-T))}n.compact?d+=wr(c,P,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),m)-1:(m[P+i]=1,d++)}g[e]=d;let v=new Float32Array(3*(d+2*e)),u=new Uint32Array(3*(2*d+4*e)),f=0,E=0,w=(M,P,T)=>{u[E++]=M,u[E++]=P,u[E++]=T};for(let M=0;M<e;M++){let P=2*Math.PI*(M/e-.5),T=Math.sin(P),y=-Math.cos(P);for(let R=0;R<=i;R++)if(m[M*l+R]){let O=r+t.bulge(R/i)+c[M*l+R];v[f++]=O*T,v[f++]=O*y,v[f++]=o+a*R/i}for(let R=0;R<2;R++){let O=3*(d+M+e*R);v[O]=r*T,v[O+1]=r*y,v[O+2]=o+R*a}}for(let M=0;M<e;M++){let P=(M+1)%e,T=g[M+1]-1,y=g[P+1]-1,R=d+M,O=d+P,x=g[M],b=g[P];for(w(x,R,O),w(x,O,b),w(y,O+e,R+e),w(y,R+e,T),w(R,R+e,O),w(O,R+e,O+e);x<T||b<y;)b===y||x<T&&v[3*(x+1)+2]-v[3*b+2]<=v[3*(b+1)+2]-v[3*x+2]?(w(x,b,x+1),x++):(w(x,b,b+1),b++)}if(E!==u.length)throw Error("Sleeve triangulation failed.");return{v,t:u}}function zn(n,t=!1){let e=be(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,s=e.h-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function Tr(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function ed(n,t,e,i,s){let r=(g,p)=>{let _=!1;for(let d=0,v=n.length-1;d<n.length;v=d++){let[u,f]=n[d],[E,w]=n[v];f>p!=w>p&&g<(E-u)*(p-f)/(w-f)+u&&(_=!_)}return _};if(![[t,e],[i,e],[i,s],[t,s]].every(([g,p])=>r(g,p)))return!1;let o=1e-8,a=t+o,l=i-o,c=e+o,m=s-o;for(let g=0,p=n.length-1;g<n.length;p=g++){let[_,d]=n[p],[v,u]=n[g];if(Math.max(_,v)<=a||Math.min(_,v)>=l||Math.max(d,u)<=c||Math.min(d,u)>=m)continue;let f=0,E=1;for(let[w,M,P,T]of[[_,v,a,l],[d,u,c,m]]){let y=M-w;if(y===0){if(w<=P||w>=T){E=-1;break}}else{let R=(P-w)/y,O=(T-w)/y;f=Math.max(f,Math.min(R,O)),E=Math.min(E,Math.max(R,O))}}if(f<E)return!1}return!0}function $o(n,t,e=!1,i=null){let s=i||zn(n,e),{m:r,n:o,u:a,v:l}=s,[c,m]=Tr(n,s),g=new Uint8Array(r*o*3),p=t.rgb,_=new Float32Array((r+1)*(o+1));if(!p)throw Error("Choose a colour picture.");let d=pr(n),{ox:v=0,oy:u=0,full:f=s}=s,E=(t.w-1)/f.m,w=(t.h-1)/f.n,M=Int32Array.from({length:r+1},(R,O)=>3*Math.round((O+v)*E)),P=Int32Array.from({length:o+1},(R,O)=>3*t.w*Math.round((f.n-O-u)*w));for(let R=0;R<=o;R++)for(let O=0;O<=r;O++){let x=P[R]+M[O],b=p[x],I=p[x+1],z=p[x+2],U=(.72*Math.max(b,I,z)+.28*(.2126*b+.7152*I+.0722*z))/255;_[R*(r+1)+O]=n.lo+(n.hi-n.lo)*(1-U)}let T=n.blend??.78;function y(R,O){R+=v,O+=u;let x=n.cluster?2:1,b=Math.imul(Math.floor(R/(c*x))+4099*Math.floor(O/(m*x))+57,73244475);return b=Math.imul(b^b>>>16,73244475),.5+((b>>>0)/4294967296-.5)*T}for(let R=0,O;R<o;R=O){O=R+2*m>o?o:R+m;let x=n.shape===1?(Math.max(Math.abs(R-o/2),Math.abs(O-o/2))*2/o)**2:0;for(let b=0,I;b<r;b=I){if(I=b+2*c>r?r:b+c,n.colourOutline&&!ed(n.colourOutline,a*(b/r-.5),l*(R/o-.5),a*(I/r-.5),l*(O/o-.5))||n.shape===1&&(Math.max(Math.abs(b-r/2),Math.abs(I-r/2))*2/r)**2+x>1)continue;let z=0,U=0,h=0;for(let Y=R;Y<=O;Y++){let st=Y===R||Y===O?.5:1;for(let nt=b;nt<=I;nt++){let X=nt===b||nt===I?st*.5:st,ot=P[Y]+M[nt];z+=p[ot]*X,U+=p[ot+1]*X,h+=p[ot+2]*X}}let S=1/((I-b)*(O-R));z*=S,U*=S,h*=S;let k=d(z,U,h,y(b,R)),N=k&7,B=k>>3&7,C=k>>6;for(let Y=R;Y<O;Y++)for(let st=b;st<I;st++){let nt=(Y*r+st)*3;g[nt]=N,g[nt+1]=B,g[nt+2]=C}}}return{m:r,n:o,u:a,v:l,z:_,doses:g}}function kc(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(o)),c=(l*n.m+a)*3;i[s]=n.doses[c],i[s+1]=n.doses[c+1],i[s+2]=n.doses[c+2];let m=l*(n.m+1)+a,g=r-a,p=o-l,_=n.m+1,d=n.z;return(d[m]*(1-g)+d[m+1]*g)*(1-p)+(d[m+_]*(1-g)+d[m+_+1]*g)*p}function nd(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],o=[];for(let l of[t,t+n.edge])for(let c of[0,s])r.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function a(l,c,m,g){o.push(l,c,m,m,g,l)}for(let l=0;l<4;l++){let c=(l+1)%4;a(l,c,c+8,l+8),a(l+4,l+12,c+12,c+4),a(l,l+4,c+4,c),a(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(o)}}function Fc(n,t,e,i){let{m:s,n:r,u:o,v:a,doses:l}=n,c=t.compact?Uc(n,e,...Tr(t,n)):[],m=t.shape===1;if(!t.compact){let v=new Map;for(let u=0;u<r;u++){let f=new Map,E=-1,w=-1;for(let M=0;M<=s;M++){let P=(M+u*s)*3,T=0;if(M<s&&l[P+e]&&(!m||((Math.abs(M+.5-s/2)+.5)*2/s)**2+((Math.abs(u+.5-r/2)+.5)*2/r)**2<=1)&&(T=8*((e?l[P]:0)+(e>1?l[P+1]:0))+l[P+e]),w!==T){if(E>=0&&w>0){let y=(E*(s+1)+M)*64+w,R=v.get(y);R!==void 0?c[R+3]=u+1:(R=c.length,c.push(E,M,u,u+1,w)),f.set(y,R)}w=T,E=M}}v=f}}let g=c.length/5;if(!g)return null;let p=new Float32Array(g*24),_=new Uint32Array(g*36),d=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let v=0;v<g;v++){let u=v*5,f=o*(c[u]/s-.5),E=o*(c[u+1]/s-.5),w=a*(c[u+2]/r-.5),M=a*(c[u+3]/r-.5),P=c[u+4],T=i+.2+(P>>3)*.1,y=T+P%8*.1;p.set([f,w,T,E,w,T,E,M,T,f,M,T,f,w,y,E,w,y,E,M,y,f,M,y],24*v);for(let R=0;R<36;R++)_[v*36+R]=8*v+d[R]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:p,t:_}}function Oc(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(nd(n,i));for(let r=0;r<3;r++)if(n.lazy){let o=r;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&s.push({idx:r+1,make:()=>Fc(t,n,r,i)})}else{let o=Fc(t,n,r,i);o&&s.push(o)}return s}function Ln(n,t=!1){if(n.colour&&!t){let m=zn(n);return{m:m.m,n:m.n,step:m.u/m.m,limited:!1}}let e=be(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/a)),c=Math.max(16,Math.floor(s/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:a>o+5e-6}}function Er(n,t,e=!1,i=!0){let{h:s,w:r,R:o,ri:a,D:l,zi:c,circle:m,tube:g,bulge:p}=be(n),{m:_,n:d}=Ln(n,e),v,u,f=0,E=0,w=!!n.colour;if(w&&!e){if(g){let k=be(n),N={...n,shape:0,w:k.lightWidth,h:k.h,vertical:!1,lazy:!1},B=Er(N,t,!1,i),C=be(N).D,Y=(nt,X,ot)=>{let ut=2*dn*nt/k.lightWidth,xt=k.ri+k.bulge(X/k.h+.5)+ot-C;return[xt*Math.sin(ut),-xt*Math.cos(ut),k.zi+X+k.h/2]},st=B.pieces.map(nt=>Zo(nt,Y,{seamWidth:k.lightWidth}));return{...B,orient:"z",pieces:st,mono:jo(st)}}let U=$o(n,t),h=Sr(n,U,l,m||!i),S=i?Oc(n,U,h,l):[{idx:3,...h}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:h,pieces:S}}let M=w?new Uint8Array((_+1)*(d+1)*3):null,P=(U,h)=>Math.max(0,Math.min(t.w-1,Math.round(U*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-h)*(t.h-1)))),T=w?$o(n,t,!0):null;function y(U,h,S){if(S<=n.band+1e-4)return n.edge;if(w)return kc(T,(U-.5)*(g?be(n).lightWidth:r)/T.u+.5,(h-.5)*s/T.v+.5,M,f);let k=t.p[P(U,h)]/255,N=n.lo+(1-k)*(n.hi-n.lo);return n.edge+(N-n.edge)*Math.min(1,(S-n.band)/(g?.85:Math.max(.115,n.pitch)))}if(!w&&!e&&(n.compact||_*d>36e5)){let U=Nc(n,be(n),_,d,y);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:U,pieces:[{idx:3,...U}]}}let R=(U,h,S)=>(v[f++]=U,v[f++]=h,v[f++]=S,f/3-1),O=(U,h,S)=>{u[E++]=U,u[E++]=h,u[E++]=S},x=(U,h,S,k)=>{O(U,S,k),O(U,k,h)},b=[];if(m){let U=Math.ceil(_/2),h=Array.from({length:U},(C,Y)=>4*Math.ceil(dn*(Y+1)*.5)),S=h.reduce((C,Y)=>C+Y,0),k=h[U-1];v=new Float32Array(3*(2+S+k)),u=new Uint32Array(3*(2*S+2*k)),R(0,0,l+y(.5,.5,o));let N=0,B=0;for(let C=0;C<U;C++){let Y=f/3,st=o*(C+1)/U,nt=h[C];for(let X=0;X<nt;X++){let ot=2*dn*X/nt,ut=st*Math.cos(ot),xt=st*Math.sin(ot);R(ut,xt,l+y(ut/r+.5,xt/r+.5,o-st))}if(C){let X=0,ot=0;for(;X<B||ot<nt;)(ot+1)*B<=(X+1)*nt?(O(N+X%B,Y+ot%nt,Y+(ot+1)%nt),ot++):(O(N+X%B,Y+ot%nt,N+(X+1)%B),X++)}else for(let X=0;X<nt;X++)O(0,Y+X,Y+(X+1)%nt);B=nt,N=Y}for(let C=0;C<k;C++)b.push(N+C)}else{let U=g?new Float64Array(_):null,h=g?_:_+1,S=2*(_+d),k=h*(d+1)+(g?2*_:S+1);v=new Float32Array(k*3),u=new Uint32Array(3*(2*_*d+(g?6*_:3*S)));for(let N=0;N<=d;N++)for(let B=0;B<h;B++){let C=B/_,Y=N/d;if(g){let st=y(C,Y,s*Math.min(Y,1-Y)),nt=Math.max(0,s*(1-Y)-n.band),X=N?Math.min(U[B]+.92*s/d,Math.max(st,n.edge-.92*nt)):n.edge;U[B]=X;let ot=2*dn*(C-.5),ut=a+p(Y)+X;R(ut*Math.sin(ot),-ut*Math.cos(ot),c+Y*s)}else R((C-.5)*r,(Y-.5)*s,l+y(C,Y,Math.min(r*Math.min(C,1-C),s*Math.min(Y,1-Y))));if(N<d&&B<_){let st=N*h+B,nt=N*h+(B+1)%h;O(st,nt,st+h),O(nt,nt+h,st+h)}}if(g){let N=f/3;for(let B=0;B<2;B++)for(let C=0;C<_;C++){let Y=2*dn*(C/_-.5);R(a*Math.sin(Y),-a*Math.cos(Y),c+B*s)}for(let B=0;B<_;B++){let C=(B+1)%_,Y=N+B,st=N+C;x(B,C,Y,st),x(d*_+C,d*_+B,st+_,Y+_),O(Y,Y+_,st),O(st,Y+_,st+_)}}else{for(let N=0;N<_;N++)b.push(N);for(let N=0;N<d;N++)b.push(N*h+_);for(let N=_;N>0;N--)b.push(d*h+N);for(let N=d;N>0;N--)b.push(N*h)}}if(!g){let U=f/3;for(let S of b)R(v[3*S],v[3*S+1],l);let h=R(0,0,l);for(let S=0;S<b.length;S++){let k=(S+1)%b.length;x(b[S],b[k],U+S,U+k),O(h,U+k,U+S)}}if(f!==v.length||E!==u.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v,t:u,ink:M},pieces:[{idx:3,v,t:u}]}}function Ko(n){let t=Ln(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=Ln({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,o=e/(s.m*s.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function Ar(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...Hs(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Ji="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",Ci=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function Hs(n){let t=be(n);return t.tea?[["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",un[n.style]],["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?vn:yn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,Ci(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Jo(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape>=2&&n.style===5&&n.grain>0?"normal(auto)":""}function Qo(n){return n.shape>=2&&!n.kit&&!!n.mounts&&!n.calibration}function Vs(n){let t=be(n),e=Ln(n),i=new Map;if(n.colour){let s=zn(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${nn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${In}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${nn[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+fc(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+Oe(t.A*2)+" \xD7 "+Oe(t.zt+3.75):Oe(t.A*2)+" \xD7 "+Oe(t.B*2)+" \xD7 "+Oe(t.F)} without stand
Pattern   ${un[n.style]} | ${(t.tube?vn:yn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+Oe(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${Ti(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape>=2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Jo(n)?"The Simple stand requests "+(n.shape>=2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${Qo(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":Ci(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${Ji}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function Bc(n,t,e,i,s){let r=pr(n)(t,e,i,.5),o=r&7,a=r>>3&7,l=r>>6;return fr(o,a,l,s).map(dc)}function Ws(n){let t=be(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,In],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var Gs=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function ta(n,t,e){let i=be(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${nn[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${nn[n.shape]}</h1>${i.tea?"<p>"+In+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:Ci(i.tube)} \u2197</a><p>${Ji}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${Ws(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${Gs(o)}</b> \xB7 ${Gs(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${Hs(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${Gs(a)}</td><td>${Gs(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${Gs(t)}</pre></html>`}var qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},id=0,zc=1,sd=2;var zh=1,rd=2,Yn=3,gi=0,Ve=1,qn=2,pi=0,ms=1,Hc=2,Vc=3,Gc=4,od=5,Fi=100,ad=101,ld=102,cd=103,hd=104,ud=200,dd=201,fd=202,pd=203,La=204,Da=205,md=206,gd=207,_d=208,xd=209,yd=210,vd=211,bd=212,Md=213,wd=214,Ua=0,Na=1,Fa=2,ys=3,ka=4,Oa=5,Ba=6,za=7,Hh=0,Sd=1,Td=2,mi=0,Ed=1,Ad=2,Cd=3,Rd=4,Pd=5,Id=6,Ld=7;var Vh=300,vs=301,bs=302,Ha=303,Va=304,So=306,Ga=1e3,Bi=1001,Wa=1002,mn=1003,Dd=1004;var Cr=1005;var En=1006,ea=1007;var zi=1008;var Kn=1009,Gh=1010,Wh=1011,er=1012,Yl=1013,Hi=1014,Zn=1015,lr=1016,ql=1017,Zl=1018,Ms=1020,Xh=35902,Yh=1021,qh=1022,An=1023,Zh=1024,jh=1025,gs=1026,ws=1027,$h=1028,jl=1029,Kh=1030,$l=1031;var Kl=1033,$r=33776,Kr=33777,Jr=33778,Qr=33779,Xa=35840,Ya=35841,qa=35842,Za=35843,ja=36196,$a=37492,Ka=37496,Ja=37808,Qa=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,ol=37816,al=37817,ll=37818,cl=37819,hl=37820,ul=37821,to=36492,dl=36494,fl=36495,Jh=36283,pl=36284,ml=36285,gl=36286;var no=2300,_l=2301,na=2302,Wc=2400,Xc=2401,Yc=2402;var Ud=3200,Nd=3201;var Qh=0,Fd=1,Un="",pn="srgb",yi="srgb-linear",Jl="display-p3",To="display-p3-linear",io="linear",_e="srgb",so="rec709",ro="p3";var Qi=7680;var qc=519,kd=512,Od=513,Bd=514,tu=515,zd=516,Hd=517,Vd=518,Gd=519,Zc=35044;var jc="300 es",jn=2e3,oo=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$c=1234567,Js=Math.PI/180,nr=180/Math.PI;function Ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function He(n,t,e){return Math.max(t,Math.min(e,n))}function Ql(n,t){return(n%t+t)%t}function Wd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Xd(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function Yd(n,t,e,i){return Qs(n,t,1-Math.exp(-e*i))}function qd(n,t=1){return t-Math.abs(Ql(n,t*2)-t)}function Zd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $d(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Kd(n,t){return n+Math.random()*(t-n)}function Jd(n){return n*(.5-Math.random())}function Qd(n){n!==void 0&&($c=n);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tf(n){return n*Js}function ef(n){return n*nr}function nf(n){return(n&n-1)===0&&n!==0}function sf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function of(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),m=o((t+i)/2),g=r((t-i)/2),p=o((t-i)/2),_=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*m,l*g,l*p,a*c);break;case"YZY":n.set(l*p,a*m,l*g,a*c);break;case"ZXZ":n.set(l*g,l*p,a*m,a*c);break;case"XZX":n.set(a*m,l*d,l*_,a*c);break;case"YXY":n.set(l*_,a*m,l*d,a*c);break;case"ZYZ":n.set(l*d,l*_,a*m,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var eu={DEG2RAD:Js,RAD2DEG:nr,generateUUID:Ps,clamp:He,euclideanModulo:Ql,mapLinear:Wd,inverseLerp:Xd,lerp:Qs,damp:Yd,pingpong:qd,smoothstep:Zd,smootherstep:jd,randInt:$d,randFloat:Kd,randFloatSpread:Jd,seededRandom:Qd,degToRad:tf,radToDeg:ef,isPowerOfTwo:nf,ceilPowerOfTwo:sf,floorPowerOfTwo:rf,setQuaternionFromProperEuler:of,normalize:qe,denormalize:fs},Qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let m=this.elements;return m[0]=t,m[1]=s,m[2]=a,m[3]=e,m[4]=r,m[5]=l,m[6]=i,m[7]=o,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],m=i[4],g=i[7],p=i[2],_=i[5],d=i[8],v=s[0],u=s[3],f=s[6],E=s[1],w=s[4],M=s[7],P=s[2],T=s[5],y=s[8];return r[0]=o*v+a*E+l*P,r[3]=o*u+a*w+l*T,r[6]=o*f+a*M+l*y,r[1]=c*v+m*E+g*P,r[4]=c*u+m*w+g*T,r[7]=c*f+m*M+g*y,r[2]=p*v+_*E+d*P,r[5]=p*u+_*w+d*T,r[8]=p*f+_*M+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],m=t[8];return e*o*m-e*a*c-i*r*m+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],m=t[8],g=m*o-a*c,p=a*l-m*r,_=c*r-o*l,d=e*g+i*p+s*_;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=g*v,t[1]=(s*c-m*i)*v,t[2]=(a*i-s*o)*v,t[3]=p*v,t[4]=(m*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=_*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ia.makeScale(t,e)),this}rotate(t){return this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ia=new ne;function nu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=ao("canvas");return n.style.display="block",n}var Kc={};function eo(n){n in Kc||(Kc[n]=!0,console.warn(n))}function lf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function cf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jc=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qc=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xs={[yi]:{transfer:io,primaries:so,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[pn]:{transfer:_e,primaries:so,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[To]:{transfer:io,primaries:ro,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Qc),fromReference:n=>n.applyMatrix3(Jc)},[Jl]:{transfer:_e,primaries:ro,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Qc),fromReference:n=>n.applyMatrix3(Jc).convertLinearToSRGB()}},uf=new Set([yi,To]),ue={enabled:!0,_workingColorSpace:yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!uf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Xs[t].toReference,s=Xs[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Xs[n].primaries},getTransfer:function(n){return n===Un?io:Xs[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Xs[t].luminanceCoefficients)}};function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ts,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=ao("canvas")),ts.width=t.width,ts.height=t.height;let i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ao("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_s(e[i]/255)*255):e[i]=_s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},df=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ra(s[o].image)):r.push(ra(s[o]))}else r=ra(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ff=0,an=class n extends Jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=En,o=zi,a=An,l=Kn,c=n.DEFAULT_ANISOTROPY,m=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Ps(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Vh;an.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],m=l[4],g=l[8],p=l[1],_=l[5],d=l[9],v=l[2],u=l[6],f=l[10];if(Math.abs(m-p)<.01&&Math.abs(g-v)<.01&&Math.abs(d-u)<.01){if(Math.abs(m+p)<.1&&Math.abs(g+v)<.1&&Math.abs(d+u)<.1&&Math.abs(c+_+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(_+1)/2,P=(f+1)/2,T=(m+p)/4,y=(g+v)/4,R=(d+u)/4;return w>M&&w>P?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=y/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=R/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=y/r,s=R/r),this.set(i,s,r,e),this}let E=Math.sqrt((u-d)*(u-d)+(g-v)*(g-v)+(p-m)*(p-m));return Math.abs(E)<.001&&(E=1),this.x=(u-d)/E,this.y=(g-v)/E,this.z=(p-m)/E,this.w=Math.acos((c+_+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Jn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new an(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new lo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},co=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],m=i[s+2],g=i[s+3],p=r[o+0],_=r[o+1],d=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=m,t[e+3]=g;return}if(a===1){t[e+0]=p,t[e+1]=_,t[e+2]=d,t[e+3]=v;return}if(g!==v||l!==p||c!==_||m!==d){let u=1-a,f=l*p+c*_+m*d+g*v,E=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let P=Math.sqrt(w),T=Math.atan2(P,f*E);u=Math.sin(u*T)/P,a=Math.sin(a*T)/P}let M=a*E;if(l=l*u+p*M,c=c*u+_*M,m=m*u+d*M,g=g*u+v*M,u===1-a){let P=1/Math.sqrt(l*l+c*c+m*m+g*g);l*=P,c*=P,m*=P,g*=P}}t[e]=l,t[e+1]=c,t[e+2]=m,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],m=i[s+3],g=r[o],p=r[o+1],_=r[o+2],d=r[o+3];return t[e]=a*d+m*g+l*_-c*p,t[e+1]=l*d+m*p+c*g-a*_,t[e+2]=c*d+m*_+a*p-l*g,t[e+3]=m*d-a*g-l*p-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),m=a(s/2),g=a(r/2),p=l(i/2),_=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*m*g+c*_*d,this._y=c*_*g-p*m*d,this._z=c*m*d+p*_*g,this._w=c*m*g-p*_*d;break;case"YXZ":this._x=p*m*g+c*_*d,this._y=c*_*g-p*m*d,this._z=c*m*d-p*_*g,this._w=c*m*g+p*_*d;break;case"ZXY":this._x=p*m*g-c*_*d,this._y=c*_*g+p*m*d,this._z=c*m*d+p*_*g,this._w=c*m*g-p*_*d;break;case"ZYX":this._x=p*m*g-c*_*d,this._y=c*_*g+p*m*d,this._z=c*m*d-p*_*g,this._w=c*m*g+p*_*d;break;case"YZX":this._x=p*m*g+c*_*d,this._y=c*_*g+p*m*d,this._z=c*m*d-p*_*g,this._w=c*m*g-p*_*d;break;case"XZY":this._x=p*m*g-c*_*d,this._y=c*_*g-p*m*d,this._z=c*m*d+p*_*g,this._w=c*m*g+p*_*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],m=e[6],g=e[10],p=i+a+g;if(p>0){let _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(m-l)*_,this._y=(r-c)*_,this._z=(o-s)*_}else if(i>a&&i>g){let _=2*Math.sqrt(1+i-a-g);this._w=(m-l)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+c)/_}else if(a>g){let _=2*Math.sqrt(1+a-i-g);this._w=(r-c)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(l+m)/_}else{let _=2*Math.sqrt(1+g-i-a);this._w=(o-s)/_,this._x=(r+c)/_,this._y=(l+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,m=e._w;return this._x=i*m+o*a+s*c-r*l,this._y=s*m+o*l+r*a-i*c,this._z=r*m+o*c+i*l-s*a,this._w=o*m-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*i+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),m=Math.atan2(c,a),g=Math.sin((1-e)*m)/c,p=Math.sin(e*m)/c;return this._w=o*g+this._w*p,this._x=i*g+this._x*p,this._y=s*g+this._y*p,this._z=r*g+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),m=2*(a*e-r*s),g=2*(r*i-o*e);return this.x=e+l*c+o*g-a*m,this.y=i+l*m+a*c-r*g,this.z=s+l*g+r*m-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oa=new J,th=new Cn,ti=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Pr.subVectors(this.max,Ys),es.subVectors(t.a,Ys),ns.subVectors(t.b,Ys),is.subVectors(t.c,Ys),ai.subVectors(ns,es),li.subVectors(is,ns),Ri.subVectors(es,is);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ai.z,0,-ai.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ai.y,ai.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!aa(e,es,ns,is,Pr)||(e=[1,0,0,0,1,0,0,0,1],!aa(e,es,ns,is,Pr))?!1:(Ir.crossVectors(ai,li),e=[Ir.x,Ir.y,Ir.z],aa(e,es,ns,is,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new J,new J,new J,new J,new J,new J,new J,new J],Mn=new J,Rr=new ti,es=new J,ns=new J,is=new J,ai=new J,li=new J,Ri=new J,Ys=new J,Pr=new J,Ir=new J,Pi=new J;function aa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pi.fromArray(n,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),m=i.dot(Pi);if(Math.max(-Math.max(l,c,m),Math.min(l,c,m))>a)return!1}return!0}var pf=new ti,qs=new J,la=new J,ir=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(la)),this.expandByPoint(qs.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new J,ca=new J,Lr=new J,ci=new J,ha=new J,Dr=new J,ua=new J,sr=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ca.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(ca);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=ci.dot(this.direction),l=-ci.dot(Lr),c=ci.lengthSq(),m=Math.abs(1-o*o),g,p,_,d;if(m>0)if(g=o*l-a,p=o*a-l,d=r*m,g>=0)if(p>=-d)if(p<=d){let v=1/m;g*=v,p*=v,_=g*(g+o*p+2*a)+p*(o*g+p+2*l)+c}else p=r,g=Math.max(0,-(o*p+a)),_=-g*g+p*(p+2*l)+c;else p=-r,g=Math.max(0,-(o*p+a)),_=-g*g+p*(p+2*l)+c;else p<=-d?(g=Math.max(0,-(-o*r+a)),p=g>0?-r:Math.min(Math.max(-r,-l),r),_=-g*g+p*(p+2*l)+c):p<=d?(g=0,p=Math.min(Math.max(-r,-l),r),_=p*(p+2*l)+c):(g=Math.max(0,-(o*r+a)),p=g>0?r:Math.min(Math.max(-r,-l),r),_=-g*g+p*(p+2*l)+c);else p=o>0?-r:r,g=Math.max(0,-(o*p+a)),_=-g*g+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(ca).addScaledVector(Lr,p),_}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let i=Vn.dot(this.direction),s=Vn.dot(Vn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),m>=0?(r=(t.min.y-p.y)*m,o=(t.max.y-p.y)*m):(r=(t.max.y-p.y)*m,o=(t.min.y-p.y)*m),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(t.min.z-p.z)*g,l=(t.max.z-p.z)*g):(a=(t.max.z-p.z)*g,l=(t.min.z-p.z)*g),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,i,s,r){ha.subVectors(e,t),Dr.subVectors(i,t),ua.crossVectors(ha,Dr);let o=this.direction.dot(ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);let l=a*this.direction.dot(Dr.crossVectors(ci,Dr));if(l<0)return null;let c=a*this.direction.dot(ha.cross(ci));if(c<0||l+c>o)return null;let m=-a*ci.dot(ua);return m<0?null:this.at(m/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,s,r,o,a,l,c,m,g,p,_,d,v,u){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,m,g,p,_,d,v,u)}set(t,e,i,s,r,o,a,l,c,m,g,p,_,d,v,u){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=m,f[10]=g,f[14]=p,f[3]=_,f[7]=d,f[11]=v,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),m=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let p=o*m,_=o*g,d=a*m,v=a*g;e[0]=l*m,e[4]=-l*g,e[8]=c,e[1]=_+d*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=d+_*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*m,_=l*g,d=c*m,v=c*g;e[0]=p+v*a,e[4]=d*a-_,e[8]=o*c,e[1]=o*g,e[5]=o*m,e[9]=-a,e[2]=_*a-d,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*m,_=l*g,d=c*m,v=c*g;e[0]=p-v*a,e[4]=-o*g,e[8]=d+_*a,e[1]=_+d*a,e[5]=o*m,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*m,_=o*g,d=a*m,v=a*g;e[0]=l*m,e[4]=d*c-_,e[8]=p*c+v,e[1]=l*g,e[5]=v*c+p,e[9]=_*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,_=o*c,d=a*l,v=a*c;e[0]=l*m,e[4]=v-p*g,e[8]=d*g+_,e[1]=g,e[5]=o*m,e[9]=-a*m,e[2]=-c*m,e[6]=_*g+d,e[10]=p-v*g}else if(t.order==="XZY"){let p=o*l,_=o*c,d=a*l,v=a*c;e[0]=l*m,e[4]=-g,e[8]=c*m,e[1]=p*g+v,e[5]=o*m,e[9]=_*g-d,e[2]=d*g-_,e[6]=a*m,e[10]=v*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,i){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),hi.crossVectors(i,rn),hi.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),hi.crossVectors(i,rn)),hi.normalize(),Ur.crossVectors(rn,hi),s[0]=hi.x,s[4]=Ur.x,s[8]=rn.x,s[1]=hi.y,s[5]=Ur.y,s[9]=rn.y,s[2]=hi.z,s[6]=Ur.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],m=i[1],g=i[5],p=i[9],_=i[13],d=i[2],v=i[6],u=i[10],f=i[14],E=i[3],w=i[7],M=i[11],P=i[15],T=s[0],y=s[4],R=s[8],O=s[12],x=s[1],b=s[5],I=s[9],z=s[13],U=s[2],h=s[6],S=s[10],k=s[14],N=s[3],B=s[7],C=s[11],Y=s[15];return r[0]=o*T+a*x+l*U+c*N,r[4]=o*y+a*b+l*h+c*B,r[8]=o*R+a*I+l*S+c*C,r[12]=o*O+a*z+l*k+c*Y,r[1]=m*T+g*x+p*U+_*N,r[5]=m*y+g*b+p*h+_*B,r[9]=m*R+g*I+p*S+_*C,r[13]=m*O+g*z+p*k+_*Y,r[2]=d*T+v*x+u*U+f*N,r[6]=d*y+v*b+u*h+f*B,r[10]=d*R+v*I+u*S+f*C,r[14]=d*O+v*z+u*k+f*Y,r[3]=E*T+w*x+M*U+P*N,r[7]=E*y+w*b+M*h+P*B,r[11]=E*R+w*I+M*S+P*C,r[15]=E*O+w*z+M*k+P*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],m=t[2],g=t[6],p=t[10],_=t[14],d=t[3],v=t[7],u=t[11],f=t[15];return d*(+r*l*g-s*c*g-r*a*p+i*c*p+s*a*_-i*l*_)+v*(+e*l*_-e*c*p+r*o*p-s*o*_+s*c*m-r*l*m)+u*(+e*c*g-e*a*_-r*o*g+i*o*_+r*a*m-i*c*m)+f*(-s*a*m-e*l*g+e*a*p+s*o*g-i*o*p+i*l*m)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],m=t[8],g=t[9],p=t[10],_=t[11],d=t[12],v=t[13],u=t[14],f=t[15],E=g*u*c-v*p*c+v*l*_-a*u*_-g*l*f+a*p*f,w=d*p*c-m*u*c-d*l*_+o*u*_+m*l*f-o*p*f,M=m*v*c-d*g*c+d*a*_-o*v*_-m*a*f+o*g*f,P=d*g*l-m*v*l-d*a*p+o*v*p+m*a*u-o*g*u,T=e*E+i*w+s*M+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/T;return t[0]=E*y,t[1]=(v*p*r-g*u*r-v*s*_+i*u*_+g*s*f-i*p*f)*y,t[2]=(a*u*r-v*l*r+v*s*c-i*u*c-a*s*f+i*l*f)*y,t[3]=(g*l*r-a*p*r-g*s*c+i*p*c+a*s*_-i*l*_)*y,t[4]=w*y,t[5]=(m*u*r-d*p*r+d*s*_-e*u*_-m*s*f+e*p*f)*y,t[6]=(d*l*r-o*u*r-d*s*c+e*u*c+o*s*f-e*l*f)*y,t[7]=(o*p*r-m*l*r+m*s*c-e*p*c-o*s*_+e*l*_)*y,t[8]=M*y,t[9]=(d*g*r-m*v*r-d*i*_+e*v*_+m*i*f-e*g*f)*y,t[10]=(o*v*r-d*a*r+d*i*c-e*v*c-o*i*f+e*a*f)*y,t[11]=(m*a*r-o*g*r-m*i*c+e*g*c+o*i*_-e*a*_)*y,t[12]=P*y,t[13]=(m*v*s-d*g*s+d*i*p-e*v*p-m*i*u+e*g*u)*y,t[14]=(d*a*s-o*v*s-d*i*l+e*v*l+o*i*u-e*a*u)*y,t[15]=(o*g*s-m*a*s+m*i*l-e*g*l-o*i*p+e*a*p)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,m=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,m*a+i,m*l-s*o,0,c*l-s*a,m*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,m=o+o,g=a+a,p=r*c,_=r*m,d=r*g,v=o*m,u=o*g,f=a*g,E=l*c,w=l*m,M=l*g,P=i.x,T=i.y,y=i.z;return s[0]=(1-(v+f))*P,s[1]=(_+M)*P,s[2]=(d-w)*P,s[3]=0,s[4]=(_-M)*T,s[5]=(1-(p+f))*T,s[6]=(u+E)*T,s[7]=0,s[8]=(d+w)*y,s[9]=(u-E)*y,s[10]=(1-(p+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let c=1/r,m=1/o,g=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=m,wn.elements[5]*=m,wn.elements[6]*=m,wn.elements[8]*=g,wn.elements[9]*=g,wn.elements[10]*=g,e.setFromRotationMatrix(wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=jn){let l=this.elements,c=2*r/(e-t),m=2*r/(i-s),g=(e+t)/(e-t),p=(i+s)/(i-s),_,d;if(a===jn)_=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===oo)_=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=m,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=jn){let l=this.elements,c=1/(e-t),m=1/(i-s),g=1/(o-r),p=(e+t)*c,_=(i+s)*m,d,v;if(a===jn)d=(o+r)*g,v=-2*g;else if(a===oo)d=r*g,v=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*m,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=v,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new J,wn=new xe,mf=new J(0,0,0),gf=new J(1,1,1),hi=new J,Ur=new J,rn=new J,eh=new xe,nh=new Cn,Nn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],m=s[9],g=s[2],p=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-m,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_f=0,ih=new J,rs=new Cn,Gn=new xe,Nr=new J,Zs=new J,xf=new J,yf=new Cn,sh=new J(1,0,0),rh=new J(0,1,0),oh=new J(0,0,1),ah={type:"added"},vf={type:"removed"},os={type:"childadded",child:null},da={type:"childremoved",child:null},je=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new J,e=new Nn,i=new Cn,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ne}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nr.copy(t):Nr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Zs,Nr,this.up):Gn.lookAt(Nr,Zs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Gn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,m=l.length;c<m;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),m=o(t.images),g=o(t.shapes),p=o(t.skeletons),_=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),m.length>0&&(i.images=m),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),_.length>0&&(i.animations=_),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let m=a[c];delete m.metadata,l.push(m)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};je.DEFAULT_UP=new J(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new J,Wn=new J,fa=new J,Xn=new J,as=new J,ls=new J,lh=new J,pa=new J,ma=new J,ga=new J,_a=new de,xa=new de,ya=new de,ki=class n{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Sn.subVectors(s,e),Wn.subVectors(i,e),fa.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Wn),l=Sn.dot(fa),c=Wn.dot(Wn),m=Wn.dot(fa),g=o*c-a*a;if(g===0)return r.set(0,0,0),null;let p=1/g,_=(c*l-a*m)*p,d=(o*m-a*l)*p;return r.set(1-_-d,d,_)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return _a.setScalar(0),xa.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,i),ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(ya,r.z),o}static isFrontFacing(t,e,i,s){return Sn.subVectors(i,e),Wn.subVectors(t,e),Sn.cross(Wn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Sn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,i),ls.subVectors(r,i),pa.subVectors(t,i);let l=as.dot(pa),c=ls.dot(pa);if(l<=0&&c<=0)return e.copy(i);ma.subVectors(t,s);let m=as.dot(ma),g=ls.dot(ma);if(m>=0&&g<=m)return e.copy(s);let p=l*g-m*c;if(p<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(as,o);ga.subVectors(t,r);let _=as.dot(ga),d=ls.dot(ga);if(d>=0&&_<=d)return e.copy(r);let v=_*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(ls,a);let u=m*d-_*g;if(u<=0&&g-m>=0&&_-d>=0)return lh.subVectors(r,s),a=(g-m)/(g-m+(_-d)),e.copy(s).addScaledVector(lh,a);let f=1/(u+v+p);return o=v*f,a=p*f,e.copy(i).addScaledVector(as,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function va(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Ql(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=va(o,r,t+1/3),this.g=va(o,r,t),this.b=va(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=pn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let i=iu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ue.fromWorkingColorSpace(ze.copy(this),t),Math.round(He(ze.r*255,0,255))*65536+Math.round(He(ze.g*255,0,255))*256+Math.round(He(ze.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,m=(a+o)/2;if(a===o)l=0,c=0;else{let g=o-a;switch(c=m<=.5?g/(o+a):g/(2-o-a),o){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=m,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=pn){ue.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Fr);let i=Qs(ui.h,Fr.h,e),s=Qs(ui.s,Fr.s,e),r=Qs(ui.l,Fr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new re;re.NAMES=iu;var bf=0,Vi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=ms,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_i=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new J,kr=new Qt,ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var uo=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fo=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $n=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mf=0,fn=new xe,ba=new je,cs=new J,on=new ti,js=new ti,Ne=new J,ei=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?fo:uo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return ba.lookAt(t),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $n(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(on.min,js.min),on.expandByPoint(Ne),Ne.addVectors(on.max,js.max),on.expandByPoint(Ne)):(on.expandByPoint(js.min),on.expandByPoint(js.max))}on.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,m=a.count;c<m;c++)Ne.fromBufferAttribute(a,c),l&&(cs.fromBufferAttribute(t,c),Ne.add(cs)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new J,l[R]=new J;let c=new J,m=new J,g=new J,p=new Qt,_=new Qt,d=new Qt,v=new J,u=new J;function f(R,O,x){c.fromBufferAttribute(i,R),m.fromBufferAttribute(i,O),g.fromBufferAttribute(i,x),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,O),d.fromBufferAttribute(r,x),m.sub(c),g.sub(c),_.sub(p),d.sub(p);let b=1/(_.x*d.y-d.x*_.y);isFinite(b)&&(v.copy(m).multiplyScalar(d.y).addScaledVector(g,-_.y).multiplyScalar(b),u.copy(g).multiplyScalar(_.x).addScaledVector(m,-d.x).multiplyScalar(b),a[R].add(v),a[O].add(v),a[x].add(v),l[R].add(u),l[O].add(u),l[x].add(u))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,O=E.length;R<O;++R){let x=E[R],b=x.start,I=x.count;for(let z=b,U=b+I;z<U;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let w=new J,M=new J,P=new J,T=new J;function y(R){P.fromBufferAttribute(s,R),T.copy(P);let O=a[R];w.copy(O),w.sub(P.multiplyScalar(P.dot(O))).normalize(),M.crossVectors(T,O);let b=M.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,b)}for(let R=0,O=E.length;R<O;++R){let x=E[R],b=x.start,I=x.count;for(let z=b,U=b+I;z<U;z+=3)y(t.getX(z+0)),y(t.getX(z+1)),y(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,_=i.count;p<_;p++)i.setXYZ(p,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,m=new J,g=new J;if(t)for(let p=0,_=t.count;p<_;p+=3){let d=t.getX(p+0),v=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,u),m.subVectors(o,r),g.subVectors(s,r),m.cross(g),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,u),a.add(m),l.add(m),c.add(m),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,_=e.count;p<_;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),m.subVectors(o,r),g.subVectors(s,r),m.cross(g),i.setXYZ(p+0,m.x,m.y,m.z),i.setXYZ(p+1,m.x,m.y,m.z),i.setXYZ(p+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){let c=a.array,m=a.itemSize,g=a.normalized,p=new c.constructor(l.length*m),_=0,d=0;for(let v=0,u=l.length;v<u;v++){a.isInterleavedBufferAttribute?_=l[v]*a.data.stride+a.offset:_=l[v]*m;for(let f=0;f<m;f++)p[d++]=c[_++]}return new ke(p,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let m=0,g=c.length;m<g;m++){let p=c[m],_=t(p,i);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],m=[];for(let g=0,p=c.length;g<p;g++){let _=c[g];m.push(_.toJSON(t.data))}m.length>0&&(s[l]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let m=s[c];this.setAttribute(c,m.clone(e))}let r=t.morphAttributes;for(let c in r){let m=[],g=r[c];for(let p=0,_=g.length;p<_;p++)m.push(g[p].clone(e));this.morphAttributes[c]=m}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,m=o.length;c<m;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ch=new xe,Ii=new sr,Or=new ir,hh=new J,Br=new J,zr=new J,Hr=new J,Ma=new J,Vr=new J,uh=new J,Gr=new J,fe=class extends je{constructor(t=new ei,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let m=a[l],g=r[l];m!==0&&(Ma.fromBufferAttribute(g,t),o?Vr.addScaledVector(Ma,m):Vr.addScaledVector(Ma.sub(e),m))}e.add(Vr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Or.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Or,hh)===null||Ii.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(ch),!(i.boundingBox!==null&&Ii.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,g=r.attributes.normal,p=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let u=p[d],f=o[u.materialIndex],E=Math.max(u.start,_.start),w=Math.min(a.count,Math.min(u.start+u.count,_.start+_.count));for(let M=E,P=w;M<P;M+=3){let T=a.getX(M),y=a.getX(M+1),R=a.getX(M+2);s=Wr(this,f,t,i,c,m,g,T,y,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),v=Math.min(a.count,_.start+_.count);for(let u=d,f=v;u<f;u+=3){let E=a.getX(u),w=a.getX(u+1),M=a.getX(u+2);s=Wr(this,o,t,i,c,m,g,E,w,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let u=p[d],f=o[u.materialIndex],E=Math.max(u.start,_.start),w=Math.min(l.count,Math.min(u.start+u.count,_.start+_.count));for(let M=E,P=w;M<P;M+=3){let T=M,y=M+1,R=M+2;s=Wr(this,f,t,i,c,m,g,T,y,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),v=Math.min(l.count,_.start+_.count);for(let u=d,f=v;u<f;u+=3){let E=u,w=u+1,M=u+2;s=Wr(this,o,t,i,c,m,g,E,w,M),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function wf(n,t,e,i,s,r,o,a){let l;if(t.side===Ve?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:n}}function Wr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Br),n.getVertexPosition(l,zr),n.getVertexPosition(c,Hr);let m=wf(n,t,e,i,Br,zr,Hr,uh);if(m){let g=new J;ki.getBarycoord(uh,Br,zr,Hr,g),s&&(m.uv=ki.getInterpolatedAttribute(s,a,l,c,g,new Qt)),r&&(m.uv1=ki.getInterpolatedAttribute(r,a,l,c,g,new Qt)),o&&(m.normal=ki.getInterpolatedAttribute(o,a,l,c,g,new J),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new J,materialIndex:0};ki.getNormal(Br,zr,Hr,p.normal),m.face=p,m.barycoord=g}return m}var Gi=class n extends ei{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],m=[],g=[],p=0,_=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $n(c,3)),this.setAttribute("normal",new $n(m,3)),this.setAttribute("uv",new $n(g,2));function d(v,u,f,E,w,M,P,T,y,R,O){let x=M/y,b=P/R,I=M/2,z=P/2,U=T/2,h=y+1,S=R+1,k=0,N=0,B=new J;for(let C=0;C<S;C++){let Y=C*b-z;for(let st=0;st<h;st++){let nt=st*x-I;B[v]=nt*E,B[u]=Y*w,B[f]=U,c.push(B.x,B.y,B.z),B[v]=0,B[u]=0,B[f]=T>0?1:-1,m.push(B.x,B.y,B.z),g.push(st/y),g.push(1-C/R),k+=1}}for(let C=0;C<R;C++)for(let Y=0;Y<y;Y++){let st=p+Y+h*C,nt=p+Y+h*(C+1),X=p+(Y+1)+h*(C+1),ot=p+(Y+1)+h*C;l.push(st,nt,ot),l.push(nt,X,ot),N+=6}a.addGroup(_,N,O),_+=N,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Ss(n[e]);for(let s in i)t[s]=i[s]}return t}function Sf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function su(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Tf={clone:Ss,merge:Ze},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},po=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new J,dh=new Qt,fh=new Qt,Je=class extends po{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,dh,fh),e.subVectors(fh,dh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,bl=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new Je(hs,us,t,e);r.layers=this.layers,this.add(r);let o=new Je(hs,us,t,e);o.layers=this.layers,this.add(o);let a=new Je(hs,us,t,e);a.layers=this.layers,this.add(a);let l=new Je(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new Je(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,m]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,m),t.setRenderTarget(g,p,_),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},mo=class extends an{constructor(t,e,i,s,r,o,a,l,c,m){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,i,s,r,o,a,l,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ml=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:pi});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=En),new bl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},wa=new J,Cf=new J,Rf=new ne,Tn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wa.subVectors(i,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(wa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(wa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new ir,Xr=new J,rr=class{constructor(t=new Tn,e=new Tn,i=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],m=s[5],g=s[6],p=s[7],_=s[8],d=s[9],v=s[10],u=s[11],f=s[12],E=s[13],w=s[14],M=s[15];if(i[0].setComponents(l-r,p-c,u-_,M-f).normalize(),i[1].setComponents(l+r,p+c,u+_,M+f).normalize(),i[2].setComponents(l+o,p+m,u+d,M+E).normalize(),i[3].setComponents(l-o,p-m,u-d,M-E).normalize(),i[4].setComponents(l-a,p-g,u-v,M-w).normalize(),e===jn)i[5].setComponents(l+a,p+g,u+v,M+w).normalize();else if(e===oo)i[5].setComponents(a,g,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ru(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pf(n){let t=new WeakMap;function e(a,l){let c=a.array,m=a.usage,g=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,m),a.onUploadCallback();let _;if(c instanceof Float32Array)_=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=n.SHORT;else if(c instanceof Uint32Array)_=n.UNSIGNED_INT;else if(c instanceof Int32Array)_=n.INT;else if(c instanceof Int8Array)_=n.BYTE;else if(c instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:g}}function i(a,l,c){let m=l.array,g=l.updateRanges;if(n.bindBuffer(c,a),g.length===0)n.bufferSubData(c,0,m);else{g.sort((_,d)=>_.start-d.start);let p=0;for(let _=1;_<g.length;_++){let d=g[p],v=g[_];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++p,g[p]=v)}g.length=p+1;for(let _=0,d=g.length;_<d;_++){let v=g[_];n.bufferSubData(c,v.start*m.BYTES_PER_ELEMENT,m,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=t.get(a);(!m||m.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ts=class n extends ei{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,m=l+1,g=t/a,p=e/l,_=[],d=[],v=[],u=[];for(let f=0;f<m;f++){let E=f*p-o;for(let w=0;w<c;w++){let M=w*g-r;d.push(M,-E,0),v.push(0,0,1),u.push(w/a),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){let w=E+c*f,M=E+c*(f+1),P=E+1+c*(f+1),T=E+1+c*f;_.push(w,M,T),_.push(M,P,T)}this.setIndex(_),this.setAttribute("position",new $n(d,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Xf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`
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
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Rp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:If,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:kf,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:Xf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:jf,color_fragment:$f,color_pars_fragment:Kf,color_pars_vertex:Jf,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:wp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:_p,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:vp,lights_lambert_pars_fragment:bp,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Ap,lights_physical_fragment:Cp,lights_physical_pars_fragment:Rp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:kp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:Yp,morphtarget_vertex:qp,normal_fragment_begin:Zp,normal_fragment_maps:jp,normal_pars_fragment:$p,normal_pars_vertex:Kp,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:_m,skinning_vertex:xm,skinnormal_vertex:ym,specularmap_fragment:vm,specularmap_pars_fragment:bm,tonemapping_fragment:Mm,tonemapping_pars_fragment:wm,transmission_fragment:Sm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Cm,worldpos_vertex:Rm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:km,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:zm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:Ym,meshlambert_frag:qm,meshmatcap_vert:Zm,meshmatcap_frag:jm,meshnormal_vert:$m,meshnormal_frag:Km,meshphong_vert:Jm,meshphong_frag:Qm,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg},Rt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Dn={basic:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ze([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ze([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ze([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ze([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ze([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ze([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ze([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ze([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ze([Rt.common,Rt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ze([Rt.lights,Rt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Dn.physical={uniforms:Ze([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Yr={r:0,b:0,g:0},Di=new Nn,hg=new xe;function ug(n,t,e,i,s,r,o){let a=new re(0),l=r===!0?0:1,c,m,g=null,p=0,_=null;function d(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?e:t).get(w)),w}function v(E){let w=!1,M=d(E);M===null?f(a,l):M&&M.isColor&&(f(M,1),w=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function u(E,w){let M=d(w);M&&(M.isCubeTexture||M.mapping===So)?(m===void 0&&(m=new fe(new Gi(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ss(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),Di.copy(w.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.material.uniforms.envMap.value=M,m.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Di)),m.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,(g!==M||p!==M.version||_!==n.toneMapping)&&(m.material.needsUpdate=!0,g=M,p=M.version,_=n.toneMapping),m.layers.enableAll(),E.unshift(m,m.geometry,m.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new fe(new Ts(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ss(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(g!==M||p!==M.version||_!==n.toneMapping)&&(c.material.needsUpdate=!0,g=M,p=M.version,_=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,w){E.getRGB(Yr,su(n)),i.buffers.color.setClear(Yr.r,Yr.g,Yr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),l=w,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(a,l)},render:v,addToRenderList:u}}function dg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(x,b,I,z,U){let h=!1,S=g(z,I,b);r!==S&&(r=S,c(r.object)),h=_(x,z,I,U),h&&d(x,z,I,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(h||o)&&(o=!1,M(x,b,I,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function m(x){return n.deleteVertexArray(x)}function g(x,b,I){let z=I.wireframe===!0,U=i[x.id];U===void 0&&(U={},i[x.id]=U);let h=U[b.id];h===void 0&&(h={},U[b.id]=h);let S=h[z];return S===void 0&&(S=p(l()),h[z]=S),S}function p(x){let b=[],I=[],z=[];for(let U=0;U<e;U++)b[U]=0,I[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:z,object:x,attributes:{},index:null}}function _(x,b,I,z){let U=r.attributes,h=b.attributes,S=0,k=I.getAttributes();for(let N in k)if(k[N].location>=0){let C=U[N],Y=h[N];if(Y===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),C===void 0||C.attribute!==Y||Y&&C.data!==Y.data)return!0;S++}return r.attributesNum!==S||r.index!==z}function d(x,b,I,z){let U={},h=b.attributes,S=0,k=I.getAttributes();for(let N in k)if(k[N].location>=0){let C=h[N];C===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(C=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(C=x.instanceColor));let Y={};Y.attribute=C,C&&C.data&&(Y.data=C.data),U[N]=Y,S++}r.attributes=U,r.attributesNum=S,r.index=z}function v(){let x=r.newAttributes;for(let b=0,I=x.length;b<I;b++)x[b]=0}function u(x){f(x,0)}function f(x,b){let I=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;I[x]=1,z[x]===0&&(n.enableVertexAttribArray(x),z[x]=1),U[x]!==b&&(n.vertexAttribDivisor(x,b),U[x]=b)}function E(){let x=r.newAttributes,b=r.enabledAttributes;for(let I=0,z=b.length;I<z;I++)b[I]!==x[I]&&(n.disableVertexAttribArray(I),b[I]=0)}function w(x,b,I,z,U,h,S){S===!0?n.vertexAttribIPointer(x,b,I,U,h):n.vertexAttribPointer(x,b,I,z,U,h)}function M(x,b,I,z){v();let U=z.attributes,h=I.getAttributes(),S=b.defaultAttributeValues;for(let k in h){let N=h[k];if(N.location>=0){let B=U[k];if(B===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(B=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(B=x.instanceColor)),B!==void 0){let C=B.normalized,Y=B.itemSize,st=t.get(B);if(st===void 0)continue;let nt=st.buffer,X=st.type,ot=st.bytesPerElement,ut=X===n.INT||X===n.UNSIGNED_INT||B.gpuType===Yl;if(B.isInterleavedBufferAttribute){let xt=B.data,yt=xt.stride,Tt=B.offset;if(xt.isInstancedInterleavedBuffer){for(let kt=0;kt<N.locationSize;kt++)f(N.location+kt,xt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let kt=0;kt<N.locationSize;kt++)u(N.location+kt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let kt=0;kt<N.locationSize;kt++)w(N.location+kt,Y/N.locationSize,X,C,yt*ot,(Tt+Y/N.locationSize*kt)*ot,ut)}else{if(B.isInstancedBufferAttribute){for(let xt=0;xt<N.locationSize;xt++)f(N.location+xt,B.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let xt=0;xt<N.locationSize;xt++)u(N.location+xt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let xt=0;xt<N.locationSize;xt++)w(N.location+xt,Y/N.locationSize,X,C,Y*ot,Y/N.locationSize*xt*ot,ut)}}else if(S!==void 0){let C=S[k];if(C!==void 0)switch(C.length){case 2:n.vertexAttrib2fv(N.location,C);break;case 3:n.vertexAttrib3fv(N.location,C);break;case 4:n.vertexAttrib4fv(N.location,C);break;default:n.vertexAttrib1fv(N.location,C)}}}}E()}function P(){R();for(let x in i){let b=i[x];for(let I in b){let z=b[I];for(let U in z)m(z[U].object),delete z[U];delete b[I]}delete i[x]}}function T(x){if(i[x.id]===void 0)return;let b=i[x.id];for(let I in b){let z=b[I];for(let U in z)m(z[U].object),delete z[U];delete b[I]}delete i[x.id]}function y(x){for(let b in i){let I=i[b];if(I[x.id]===void 0)continue;let z=I[x.id];for(let U in z)m(z[U].object),delete z[U];delete I[x.id]}}function R(){O(),o=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:O,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:u,disableUnusedAttributes:E}}function fg(n,t,e){let i;function s(c){i=c}function r(c,m){n.drawArrays(i,c,m),e.update(m,i,1)}function o(c,m,g){g!==0&&(n.drawArraysInstanced(i,c,m,g),e.update(m,i,g))}function a(c,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,m,0,g);let _=0;for(let d=0;d<g;d++)_+=m[d];e.update(_,i,1)}function l(c,m,g,p){if(g===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let d=0;d<c.length;d++)o(c[d],m[d],p[d]);else{_.multiDrawArraysInstancedWEBGL(i,c,0,m,0,p,0,g);let d=0;for(let v=0;v<g;v++)d+=m[v];for(let v=0;v<p.length;v++)e.update(d,i,p[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==An&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let R=y===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Kn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&y!==Zn&&!R)}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",m=l(c);m!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let g=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(p===!0){let y=t.get("EXT_clip_control");y.clipControlEXT(y.LOWER_LEFT_EXT,y.ZERO_TO_ONE_EXT)}let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=d>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:p,maxTextures:_,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function mg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Tn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let _=g.length!==0||p||i!==0||s;return s=p,i=g.length,_},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){e=m(g,p,0)},this.setState=function(g,p,_){let d=g.clippingPlanes,v=g.clipIntersection,u=g.clipShadows,f=n.get(g);if(!s||d===null||d.length===0||r&&!u)r?m(null):c();else{let E=r?0:i,w=E*4,M=f.clippingState||null;l.value=M,M=m(d,p,w,_);for(let P=0;P!==w;++P)M[P]=e[P];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function m(g,p,_,d){let v=g!==null?g.length:0,u=null;if(v!==0){if(u=l.value,d!==!0||u===null){let f=_+v*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(u===null||u.length<f)&&(u=new Float32Array(f));for(let w=0,M=_;w!==v;++w,M+=4)o.copy(g[w]).applyMatrix4(E,a),o.normal.toArray(u,M),u[M+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}function gg(n){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=vs:a===Va&&(o.mapping=bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ha||a===Va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ml(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Es=class extends po{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=m*this.view.offsetY,l=a-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,ph=[.125,.215,.35,.446,.526,.582],Oi=20,Sa=new Es,mh=new re,Ta=null,Ea=0,Aa=0,Ca=!1,Ni=(1+Math.sqrt(5))/2,ds=1/Ni,gh=[new J(-Ni,ds,0),new J(Ni,ds,0),new J(-ds,0,Ni),new J(ds,0,Ni),new J(0,Ni,-ds),new J(0,Ni,ds),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],As=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ta,Ea,Aa),this._renderer.xr.enabled=Ca,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ta=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:lr,format:An,colorSpace:yi,depthBuffer:!1},s=_h(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(r)),this._blurMaterial=xg(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,i,s){let a=new Je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,p=m.toneMapping;m.getClearColor(mh),m.toneMapping=mi,m.autoClear=!1;let _=new _i({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),d=new fe(new Gi,_),v=!1,u=t.background;u?u.isColor&&(_.color.copy(u),t.background=null,v=!0):(_.color.copy(mh),v=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):E===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let w=this._cubeSize;qr(s,E*w,f>2?w:0,w,w),m.setRenderTarget(s),v&&m.render(d,a),m.render(t,a)}d.geometry.dispose(),d.material.dispose(),m.toneMapping=p,m.autoClear=g,t.background=u}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vs||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;qr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Sa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gh[(s-r-1)%gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,g=new fe(this._lodPlanes[s],c),p=c.uniforms,_=this._sizeLods[i]-1,d=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Oi-1),v=r/d,u=isFinite(r)?1+Math.floor(m*v):Oi;u>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Oi}`);let f=[],E=0;for(let y=0;y<Oi;++y){let R=y/v,O=Math.exp(-R*R/2);f.push(O),y===0?E+=O:y<u&&(E+=2*O)}for(let y=0;y<f.length;y++)f[y]=f[y]/E;p.envMap.value=t.texture,p.samples.value=u,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=d,p.mipInt.value=w-i;let M=this._sizeLods[s],P=3*M*(s>w-ps?s-w+ps:0),T=4*(this._cubeSize-M);qr(e,P,T,3*M,2*M),l.setRenderTarget(e),l.render(g,Sa)}};function _g(n){let t=[],e=[],i=[],s=n,r=n-ps+1+ph.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ps?l=ph[o-n+ps-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),m=-c,g=1+c,p=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,d=6,v=3,u=2,f=1,E=new Float32Array(v*d*_),w=new Float32Array(u*d*_),M=new Float32Array(f*d*_);for(let T=0;T<_;T++){let y=T%3*2/3-1,R=T>2?0:-1,O=[y,R,0,y+2/3,R,0,y+2/3,R+1,0,y,R,0,y+2/3,R+1,0,y,R+1,0];E.set(O,v*d*T),w.set(p,u*d*T);let x=[T,T,T,T,T,T];M.set(x,f*d*T)}let P=new ei;P.setAttribute("position",new ke(E,v)),P.setAttribute("uv",new ke(w,u)),P.setAttribute("faceIndex",new ke(M,f)),t.push(P),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _h(n,t,e){let i=new Qn(n,t,e);return i.texture.mapping=So,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xg(n,t,e){let i=new Float32Array(Oi),s=new J(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function xh(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function yh(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function yg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ha||l===Va,m=l===vs||l===bs;if(c||m){let g=t.get(a),p=g!==void 0?g.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new As(n)),g=c?e.fromEquirectangular(a,g):e.fromCubemap(a,g),g.texture.pmremVersion=a.pmremVersion,t.set(a,g),g.texture;if(g!==void 0)return g.texture;{let _=a.image;return c&&_&&_.height>0||m&&_&&s(_)?(e===null&&(e=new As(n)),g=c?e.fromEquirectangular(a):e.fromCubemap(a),g.texture.pmremVersion=a.pmremVersion,t.set(a,g),a.addEventListener("dispose",r),g.texture):null}}}return a}function s(a){let l=0,c=6;for(let m=0;m<c;m++)a[m]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&eo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bg(n,t,e,i){let s={},r=new WeakMap;function o(g){let p=g.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);for(let d in p.morphAttributes){let v=p.morphAttributes[d];for(let u=0,f=v.length;u<f;u++)t.remove(v[u])}p.removeEventListener("dispose",o),delete s[p.id];let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(g,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(g){let p=g.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER);let _=g.morphAttributes;for(let d in _){let v=_[d];for(let u=0,f=v.length;u<f;u++)t.update(v[u],n.ARRAY_BUFFER)}}function c(g){let p=[],_=g.index,d=g.attributes.position,v=0;if(_!==null){let E=_.array;v=_.version;for(let w=0,M=E.length;w<M;w+=3){let P=E[w+0],T=E[w+1],y=E[w+2];p.push(P,T,T,y,y,P)}}else if(d!==void 0){let E=d.array;v=d.version;for(let w=0,M=E.length/3-1;w<M;w+=3){let P=w+0,T=w+1,y=w+2;p.push(P,T,T,y,y,P)}}else return;let u=new(nu(p)?fo:uo)(p,1);u.version=v;let f=r.get(g);f&&t.remove(f),r.set(g,u)}function m(g){let p=r.get(g);if(p){let _=g.index;_!==null&&p.version<_.version&&c(g)}else c(g);return r.get(g)}return{get:a,update:l,getWireframeAttribute:m}}function Mg(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,_){n.drawElements(i,_,r,p*o),e.update(_,i,1)}function c(p,_,d){d!==0&&(n.drawElementsInstanced(i,_,r,p*o,d),e.update(_,i,d))}function m(p,_,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,p,0,d);let u=0;for(let f=0;f<d;f++)u+=_[f];e.update(u,i,1)}function g(p,_,d,v){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let f=0;f<p.length;f++)c(p[f]/o,_[f],v[f]);else{u.multiDrawElementsInstancedWEBGL(i,_,0,r,p,0,v,0,d);let f=0;for(let E=0;E<d;E++)f+=_[E];for(let E=0;E<v.length;E++)e.update(f,i,v[E])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function wg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sg(n,t,e){let i=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,m=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=m!==void 0?m.length:0,p=i.get(a);if(p===void 0||p.count!==g){let O=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",O)};p!==void 0&&p.texture.dispose();let _=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],w=0;_===!0&&(w=1),d===!0&&(w=2),v===!0&&(w=3);let M=a.attributes.position.count*w,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*P*4*g),y=new co(T,M,P,g);y.type=Zn,y.needsUpdate=!0;let R=w*4;for(let x=0;x<g;x++){let b=u[x],I=f[x],z=E[x],U=M*P*4*x;for(let h=0;h<b.count;h++){let S=h*R;_===!0&&(s.fromBufferAttribute(b,h),T[U+S+0]=s.x,T[U+S+1]=s.y,T[U+S+2]=s.z,T[U+S+3]=0),d===!0&&(s.fromBufferAttribute(I,h),T[U+S+4]=s.x,T[U+S+5]=s.y,T[U+S+6]=s.z,T[U+S+7]=0),v===!0&&(s.fromBufferAttribute(z,h),T[U+S+8]=s.x,T[U+S+9]=s.y,T[U+S+10]=s.z,T[U+S+11]=z.itemSize===4?s.w:1)}}p={count:g,texture:y,size:new Qt(M,P)},i.set(a,p),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];let d=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Tg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,m=l.geometry,g=t.get(l,m);if(s.get(g)!==c&&(t.update(g),s.set(g,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return g}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var go=class extends an{constructor(t,e,i,s,r,o,a,l,c,m=gs){if(m!==gs&&m!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===gs&&(i=Hi),i===void 0&&m===ws&&(i=Ms),super(null,s,r,o,a,l,m,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ou=new an,vh=new go(1,1),au=new co,lu=new vl,cu=new mo,bh=[],Mh=[],wh=new Float32Array(16),Sh=new Float32Array(9),Th=new Float32Array(4);function Is(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bh[s];if(r===void 0&&(r=new Float32Array(s),bh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Eo(n,t){let e=Mh[t];e===void 0&&(e=new Int32Array(t),Mh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function Rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function Pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Th.set(i),n.uniformMatrix2fv(this.addr,!1,Th),Le(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Sh.set(i),n.uniformMatrix3fv(this.addr,!1,Sh),Le(e,i)}}function Lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;wh.set(i),n.uniformMatrix4fv(this.addr,!1,wh),Le(e,i)}}function Dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function kg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function Hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vh.compareFunction=tu,r=vh):r=ou,e.setTexture2D(t||r,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lu,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cu,s)}function Wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||au,s)}function Xg(n){switch(n){case 5126:return Eg;case 35664:return Ag;case 35665:return Cg;case 35666:return Rg;case 35674:return Pg;case 35675:return Ig;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return kg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Yg(n,t){n.uniform1fv(this.addr,t)}function qg(n,t){let e=Is(t,this.size,2);n.uniform2fv(this.addr,e)}function Zg(n,t){let e=Is(t,this.size,3);n.uniform3fv(this.addr,e)}function jg(n,t){let e=Is(t,this.size,4);n.uniform4fv(this.addr,e)}function $g(n,t){let e=Is(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kg(n,t){let e=Is(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jg(n,t){let e=Is(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qg(n,t){n.uniform1iv(this.addr,t)}function t0(n,t){n.uniform2iv(this.addr,t)}function e0(n,t){n.uniform3iv(this.addr,t)}function n0(n,t){n.uniform4iv(this.addr,t)}function i0(n,t){n.uniform1uiv(this.addr,t)}function s0(n,t){n.uniform2uiv(this.addr,t)}function r0(n,t){n.uniform3uiv(this.addr,t)}function o0(n,t){n.uniform4uiv(this.addr,t)}function a0(n,t,e){let i=this.cache,s=t.length,r=Eo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ou,r[o])}function l0(n,t,e){let i=this.cache,s=t.length,r=Eo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lu,r[o])}function c0(n,t,e){let i=this.cache,s=t.length,r=Eo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cu,r[o])}function h0(n,t,e){let i=this.cache,s=t.length,r=Eo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||au,r[o])}function u0(n){switch(n){case 5126:return Yg;case 35664:return qg;case 35665:return Zg;case 35666:return jg;case 35674:return $g;case 35675:return Kg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}var wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},Sl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u0(e.type)}},Tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ra=/(\w+)(\])?(\[|\.)?/g;function Eh(n,t){n.seq.push(t),n.map[t.id]=t}function d0(n,t,e){let i=n.name,s=i.length;for(Ra.lastIndex=0;;){let r=Ra.exec(i),o=Ra.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Eh(e,c===void 0?new wl(a,n,t):new Sl(a,n,t));break}else{let g=e.map[a];g===void 0&&(g=new Tl(a),Eh(e,g)),e=g}}}var xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ah(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var f0=37297,p0=0;function m0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function g0(n){let t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(n),i;switch(t===e?i="":t===ro&&e===so?i="LinearDisplayP3ToLinearSRGB":t===so&&e===ro&&(i="LinearSRGBToLinearDisplayP3"),n){case yi:case To:return[i,"LinearTransferOETF"];case pn:case Jl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ch(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m0(n.getShaderSource(t),o)}else return s}function _0(n,t){let e=g0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function x0(n,t){let e;switch(t){case Ed:e="Linear";break;case Ad:e="Reinhard";break;case Cd:e="Cineon";break;case Rd:e="ACESFilmic";break;case Id:e="AgX";break;case Ld:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zr=new J;function y0(){ue.getLuminanceCoefficients(Zr);let n=Zr.x.toFixed(4),t=Zr.y.toFixed(4),e=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function b0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ks(n){return n!==""}function Rh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ph(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w0=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(n){return n.replace(w0,T0)}var S0=new Map;function T0(n,t){let e=ee[t];if(e===void 0){let i=S0.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(n){return n.replace(E0,A0)}function A0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function C0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===rd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function R0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case bs:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function I0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hh:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case Td:t="ENVMAP_BLENDING_ADD";break}return t}function L0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function D0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C0(e),c=R0(e),m=P0(e),g=I0(e),p=L0(e),_=v0(e),d=b0(r),v=s.createProgram(),u,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ks).join(`
`),u.length>0&&(u+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ks).join(`
`),f.length>0&&(f+=`
`)):(u=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),f=[Lh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMap?"#define "+g:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ee.tonemapping_pars_fragment:"",e.toneMapping!==mi?x0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=El(o),o=Rh(o,e),o=Ph(o,e),a=El(a),a=Rh(a,e),a=Ph(a,e),o=Ih(o),a=Ih(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,u=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,f=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=E+u+o,M=E+f+a,P=Ah(s,s.VERTEX_SHADER,w),T=Ah(s,s.FRAGMENT_SHADER,M);s.attachShader(v,P),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(b){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(P).trim(),U=s.getShaderInfoLog(T).trim(),h=!0,S=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(h=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,T);else{let k=Ch(s,P,"vertex"),N=Ch(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+k+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(z===""||U==="")&&(S=!1);S&&(b.diagnostics={runnable:h,programLog:I,vertexShader:{log:z,prefix:u},fragmentShader:{log:U,prefix:f}})}s.deleteShader(P),s.deleteShader(T),R=new xs(s,v),O=M0(s,v)}let R;this.getUniforms=function(){return R===void 0&&y(this),R};let O;this.getAttributes=function(){return O===void 0&&y(this),O};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,f0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=T,this}var U0=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cl(t),e.set(t,i)),i}},Cl=class{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}};function N0(n,t,e,i,s,r,o){let a=new ho,l=new Al,c=new Set,m=[],g=s.logarithmicDepthBuffer,p=s.reverseDepthBuffer,_=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function f(x,b,I,z,U){let h=z.fog,S=U.geometry,k=x.isMeshStandardMaterial?z.environment:null,N=(x.isMeshStandardMaterial?e:t).get(x.envMap||k),B=N&&N.mapping===So?N.image.height:null,C=v[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let Y=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,st=Y!==void 0?Y.length:0,nt=0;S.morphAttributes.position!==void 0&&(nt=1),S.morphAttributes.normal!==void 0&&(nt=2),S.morphAttributes.color!==void 0&&(nt=3);let X,ot,ut,xt;if(C){let Re=Dn[C];X=Re.vertexShader,ot=Re.fragmentShader}else X=x.vertexShader,ot=x.fragmentShader,l.update(x),ut=l.getVertexShaderID(x),xt=l.getFragmentShaderID(x);let yt=n.getRenderTarget(),Tt=U.isInstancedMesh===!0,kt=U.isBatchedMesh===!0,Et=!!x.map,At=!!x.matcap,V=!!N,te=!!x.aoMap,zt=!!x.lightMap,Nt=!!x.bumpMap,It=!!x.normalMap,Kt=!!x.displacementMap,Ht=!!x.emissiveMap,F=!!x.metalnessMap,A=!!x.roughnessMap,j=x.anisotropy>0,lt=x.clearcoat>0,et=x.dispersion>0,Q=x.iridescence>0,ft=x.sheen>0,dt=x.transmission>0,ht=j&&!!x.anisotropyMap,gt=lt&&!!x.clearcoatMap,ct=lt&&!!x.clearcoatNormalMap,mt=lt&&!!x.clearcoatRoughnessMap,Pt=Q&&!!x.iridescenceMap,Dt=Q&&!!x.iridescenceThicknessMap,wt=ft&&!!x.sheenColorMap,Xt=ft&&!!x.sheenRoughnessMap,St=!!x.specularMap,Lt=!!x.specularColorMap,G=!!x.specularIntensityMap,Mt=dt&&!!x.transmissionMap,q=dt&&!!x.thicknessMap,K=!!x.gradientMap,at=!!x.alphaMap,vt=x.alphaTest>0,Zt=!!x.alphaHash,le=!!x.extensions,me=mi;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(me=n.toneMapping);let Jt={shaderID:C,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:ot,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:kt,batchingColor:kt&&U._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&U.instanceColor!==null,instancingMorph:Tt&&U.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:yi,alphaToCoverage:!!x.alphaToCoverage,map:Et,matcap:At,envMap:V,envMapMode:V&&N.mapping,envMapCubeUVHeight:B,aoMap:te,lightMap:zt,bumpMap:Nt,normalMap:It,displacementMap:_&&Kt,emissiveMap:Ht,normalMapObjectSpace:It&&x.normalMapType===Fd,normalMapTangentSpace:It&&x.normalMapType===Qh,metalnessMap:F,roughnessMap:A,anisotropy:j,anisotropyMap:ht,clearcoat:lt,clearcoatMap:gt,clearcoatNormalMap:ct,clearcoatRoughnessMap:mt,dispersion:et,iridescence:Q,iridescenceMap:Pt,iridescenceThicknessMap:Dt,sheen:ft,sheenColorMap:wt,sheenRoughnessMap:Xt,specularMap:St,specularColorMap:Lt,specularIntensityMap:G,transmission:dt,transmissionMap:Mt,thicknessMap:q,gradientMap:K,opaque:x.transparent===!1&&x.blending===ms&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:vt,alphaHash:Zt,combine:x.combine,mapUv:Et&&u(x.map.channel),aoMapUv:te&&u(x.aoMap.channel),lightMapUv:zt&&u(x.lightMap.channel),bumpMapUv:Nt&&u(x.bumpMap.channel),normalMapUv:It&&u(x.normalMap.channel),displacementMapUv:Kt&&u(x.displacementMap.channel),emissiveMapUv:Ht&&u(x.emissiveMap.channel),metalnessMapUv:F&&u(x.metalnessMap.channel),roughnessMapUv:A&&u(x.roughnessMap.channel),anisotropyMapUv:ht&&u(x.anisotropyMap.channel),clearcoatMapUv:gt&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&u(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&u(x.sheenRoughnessMap.channel),specularMapUv:St&&u(x.specularMap.channel),specularColorMapUv:Lt&&u(x.specularColorMap.channel),specularIntensityMapUv:G&&u(x.specularIntensityMap.channel),transmissionMapUv:Mt&&u(x.transmissionMap.channel),thicknessMapUv:q&&u(x.thicknessMap.channel),alphaMapUv:at&&u(x.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(It||j),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!S.attributes.uv&&(Et||at),fog:!!h,useFog:x.fog===!0,fogExp2:!!h&&h.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:p,skinning:U.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Et&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qn,flipSided:x.side===Ve,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:le&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&x.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function E(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(w(b,x),M(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function w(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function M(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),x.push(a.mask)}function P(x){let b=v[x.type],I;if(b){let z=Dn[b];I=Tf.clone(z.uniforms)}else I=x.uniforms;return I}function T(x,b){let I;for(let z=0,U=m.length;z<U;z++){let h=m[z];if(h.cacheKey===b){I=h,++I.usedTimes;break}}return I===void 0&&(I=new D0(n,b,x,r),m.push(I)),I}function y(x){if(--x.usedTimes===0){let b=m.indexOf(x);m[b]=m[m.length-1],m.pop(),x.destroy()}}function R(x){l.remove(x)}function O(){l.dispose()}return{getParameters:f,getProgramCacheKey:E,getUniforms:P,acquireProgram:T,releaseProgram:y,releaseShaderCache:R,programs:m,dispose:O}}function F0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function k0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Uh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(g,p,_,d,v,u){let f=n[t];return f===void 0?(f={id:g.id,object:g,geometry:p,material:_,groupOrder:d,renderOrder:g.renderOrder,z:v,group:u},n[t]=f):(f.id=g.id,f.object=g,f.geometry=p,f.material=_,f.groupOrder=d,f.renderOrder=g.renderOrder,f.z=v,f.group=u),t++,f}function a(g,p,_,d,v,u){let f=o(g,p,_,d,v,u);_.transmission>0?i.push(f):_.transparent===!0?s.push(f):e.push(f)}function l(g,p,_,d,v,u){let f=o(g,p,_,d,v,u);_.transmission>0?i.unshift(f):_.transparent===!0?s.unshift(f):e.unshift(f)}function c(g,p){e.length>1&&e.sort(g||k0),i.length>1&&i.sort(p||Dh),s.length>1&&s.sort(p||Dh)}function m(){for(let g=t,p=n.length;g<p;g++){let _=n[g];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:m,sort:c}}function O0(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Uh,n.set(i,[o])):s>=r.length?(o=new Uh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new re};break;case"SpotLight":e={position:new J,direction:new J,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function z0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var H0=0;function V0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function G0(n){let t=new B0,e=z0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);let s=new J,r=new xe,o=new xe;function a(c){let m=0,g=0,p=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let _=0,d=0,v=0,u=0,f=0,E=0,w=0,M=0,P=0,T=0,y=0;c.sort(V0);for(let O=0,x=c.length;O<x;O++){let b=c[O],I=b.color,z=b.intensity,U=b.distance,h=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)m+=I.r*z,g+=I.g*z,p+=I.b*z;else if(b.isLightProbe){for(let S=0;S<9;S++)i.probe[S].addScaledVector(b.sh.coefficients[S],z);y++}else if(b.isDirectionalLight){let S=t.get(b);if(S.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,N=e.get(b);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,i.directionalShadow[_]=N,i.directionalShadowMap[_]=h,i.directionalShadowMatrix[_]=b.shadow.matrix,E++}i.directional[_]=S,_++}else if(b.isSpotLight){let S=t.get(b);S.position.setFromMatrixPosition(b.matrixWorld),S.color.copy(I).multiplyScalar(z),S.distance=U,S.coneCos=Math.cos(b.angle),S.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),S.decay=b.decay,i.spot[v]=S;let k=b.shadow;if(b.map&&(i.spotLightMap[P]=b.map,P++,k.updateMatrices(b),b.castShadow&&T++),i.spotLightMatrix[v]=k.matrix,b.castShadow){let N=e.get(b);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=h,M++}v++}else if(b.isRectAreaLight){let S=t.get(b);S.color.copy(I).multiplyScalar(z),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),i.rectArea[u]=S,u++}else if(b.isPointLight){let S=t.get(b);if(S.color.copy(b.color).multiplyScalar(b.intensity),S.distance=b.distance,S.decay=b.decay,b.castShadow){let k=b.shadow,N=e.get(b);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,i.pointShadow[d]=N,i.pointShadowMap[d]=h,i.pointShadowMatrix[d]=b.shadow.matrix,w++}i.point[d]=S,d++}else if(b.isHemisphereLight){let S=t.get(b);S.skyColor.copy(b.color).multiplyScalar(z),S.groundColor.copy(b.groundColor).multiplyScalar(z),i.hemi[f]=S,f++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==_||R.pointLength!==d||R.spotLength!==v||R.rectAreaLength!==u||R.hemiLength!==f||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==M||R.numSpotMaps!==P||R.numLightProbes!==y)&&(i.directional.length=_,i.spot.length=v,i.rectArea.length=u,i.point.length=d,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=y,R.directionalLength=_,R.pointLength=d,R.spotLength=v,R.rectAreaLength=u,R.hemiLength=f,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=M,R.numSpotMaps=P,R.numLightProbes=y,i.version=H0++)}function l(c,m){let g=0,p=0,_=0,d=0,v=0,u=m.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let w=c[f];if(w.isDirectionalLight){let M=i.directional[g];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),g++}else if(w.isSpotLight){let M=i.spot[_];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(u),_++}else if(w.isRectAreaLight){let M=i.rectArea[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(u),o.identity(),r.copy(w.matrixWorld),r.premultiply(u),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),d++}else if(w.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(u),p++}else if(w.isHemisphereLight){let M=i.hemi[v];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(u),v++}}}return{setup:a,setupView:l,state:i}}function Nh(n){let t=new G0(n),e=[],i=[];function s(m){c.camera=m,e.length=0,i.length=0}function r(m){e.push(m)}function o(m){i.push(m)}function a(){t.setup(e)}function l(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function W0(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nh(n),t.set(s,[a])):r>=o.length?(a=new Nh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Rl=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function q0(n,t,e){let i=new rr,s=new Qt,r=new Qt,o=new de,a=new Rl({depthPacking:Nd}),l=new Pl,c={},m=e.maxTextureSize,g={[gi]:Ve,[Ve]:gi,[qn]:qn},p=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:X0,fragmentShader:Y0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let d=new ei;d.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(d,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zh;let f=this.type;this.render=function(T,y,R){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||T.length===0)return;let O=n.getRenderTarget(),x=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),I=n.state;I.setBlending(pi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=f!==Yn&&this.type===Yn,U=f===Yn&&this.type!==Yn;for(let h=0,S=T.length;h<S;h++){let k=T[h],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||z===!0||U===!0){let Y=this.type!==Yn?{minFilter:mn,magFilter:mn}:{};N.map!==null&&N.map.dispose(),N.map=new Qn(s.x,s.y,Y),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let C=N.getViewportCount();for(let Y=0;Y<C;Y++){let st=N.getViewport(Y);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),I.viewport(o),N.updateMatrices(k,Y),i=N.getFrustum(),M(y,R,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===Yn&&E(N,R),N.needsUpdate=!1}f=this.type,u.needsUpdate=!1,n.setRenderTarget(O,x,b)};function E(T,y){let R=t.update(v);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,R,p,v,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value=T.mapSize,_.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,R,_,v,null)}function w(T,y,R,O){let x=null,b=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(b!==void 0)x=b;else if(x=R.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let I=x.uuid,z=y.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let h=U[z];h===void 0&&(h=x.clone(),U[z]=h,y.addEventListener("dispose",P)),x=h}if(x.visible=y.visible,x.wireframe=y.wireframe,O===Yn?x.side=y.shadowSide!==null?y.shadowSide:y.side:x.side=y.shadowSide!==null?y.shadowSide:g[y.side],x.alphaMap=y.alphaMap,x.alphaTest=y.alphaTest,x.map=y.map,x.clipShadows=y.clipShadows,x.clippingPlanes=y.clippingPlanes,x.clipIntersection=y.clipIntersection,x.displacementMap=y.displacementMap,x.displacementScale=y.displacementScale,x.displacementBias=y.displacementBias,x.wireframeLinewidth=y.wireframeLinewidth,x.linewidth=y.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let I=n.properties.get(x);I.light=R}return x}function M(T,y,R,O,x){if(T.visible===!1)return;if(T.layers.test(y.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Yn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let z=t.update(T),U=T.material;if(Array.isArray(U)){let h=z.groups;for(let S=0,k=h.length;S<k;S++){let N=h[S],B=U[N.materialIndex];if(B&&B.visible){let C=w(T,B,O,x);T.onBeforeShadow(n,T,y,R,z,C,N),n.renderBufferDirect(R,null,z,C,T,N),T.onAfterShadow(n,T,y,R,z,C,N)}}}else if(U.visible){let h=w(T,U,O,x);T.onBeforeShadow(n,T,y,R,z,h,null),n.renderBufferDirect(R,null,z,h,T,null),T.onAfterShadow(n,T,y,R,z,h,null)}}let I=T.children;for(let z=0,U=I.length;z<U;z++)M(I[z],y,R,O,x)}function P(T){T.target.removeEventListener("dispose",P);for(let R in c){let O=c[R],x=T.target.uuid;x in O&&(O[x].dispose(),delete O[x])}}}var Z0={[Ua]:Na,[Fa]:Ba,[ka]:za,[ys]:Oa,[Na]:Ua,[Ba]:Fa,[za]:ka,[Oa]:ys};function j0(n){function t(){let G=!1,Mt=new de,q=null,K=new de(0,0,0,0);return{setMask:function(at){q!==at&&!G&&(n.colorMask(at,at,at,at),q=at)},setLocked:function(at){G=at},setClear:function(at,vt,Zt,le,me){me===!0&&(at*=le,vt*=le,Zt*=le),Mt.set(at,vt,Zt,le),K.equals(Mt)===!1&&(n.clearColor(at,vt,Zt,le),K.copy(Mt))},reset:function(){G=!1,q=null,K.set(-1,0,0,0)}}}function e(){let G=!1,Mt=!1,q=null,K=null,at=null;return{setReversed:function(vt){Mt=vt},setTest:function(vt){vt?ut(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(vt){q!==vt&&!G&&(n.depthMask(vt),q=vt)},setFunc:function(vt){if(Mt&&(vt=Z0[vt]),K!==vt){switch(vt){case Ua:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Fa:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Oa:n.depthFunc(n.GEQUAL);break;case Ba:n.depthFunc(n.GREATER);break;case za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=vt}},setLocked:function(vt){G=vt},setClear:function(vt){at!==vt&&(n.clearDepth(vt),at=vt)},reset:function(){G=!1,q=null,K=null,at=null}}}function i(){let G=!1,Mt=null,q=null,K=null,at=null,vt=null,Zt=null,le=null,me=null;return{setTest:function(Jt){G||(Jt?ut(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(Jt){Mt!==Jt&&!G&&(n.stencilMask(Jt),Mt=Jt)},setFunc:function(Jt,Re,$e){(q!==Jt||K!==Re||at!==$e)&&(n.stencilFunc(Jt,Re,$e),q=Jt,K=Re,at=$e)},setOp:function(Jt,Re,$e){(vt!==Jt||Zt!==Re||le!==$e)&&(n.stencilOp(Jt,Re,$e),vt=Jt,Zt=Re,le=$e)},setLocked:function(Jt){G=Jt},setClear:function(Jt){me!==Jt&&(n.clearStencil(Jt),me=Jt)},reset:function(){G=!1,Mt=null,q=null,K=null,at=null,vt=null,Zt=null,le=null,me=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},m={},g=new WeakMap,p=[],_=null,d=!1,v=null,u=null,f=null,E=null,w=null,M=null,P=null,T=new re(0,0,0),y=0,R=!1,O=null,x=null,b=null,I=null,z=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),h=!1,S=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(S=parseFloat(/^WebGL (\d)/.exec(k)[1]),h=S>=1):k.indexOf("OpenGL ES")!==-1&&(S=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),h=S>=2);let N=null,B={},C=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),st=new de().fromArray(C),nt=new de().fromArray(Y);function X(G,Mt,q,K){let at=new Uint8Array(4),vt=n.createTexture();n.bindTexture(G,vt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<q;Zt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(Mt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return vt}let ot={};ot[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),r.setFunc(ys),zt(!1),Nt(zc),ut(n.CULL_FACE),V(pi);function ut(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function xt(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function yt(G,Mt){return m[G]!==Mt?(n.bindFramebuffer(G,Mt),m[G]=Mt,G===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=Mt),G===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Tt(G,Mt){let q=p,K=!1;if(G){q=g.get(Mt),q===void 0&&(q=[],g.set(Mt,q));let at=G.textures;if(q.length!==at.length||q[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Zt=at.length;vt<Zt;vt++)q[vt]=n.COLOR_ATTACHMENT0+vt;q.length=at.length,K=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,K=!0);K&&n.drawBuffers(q)}function kt(G){return _!==G?(n.useProgram(G),_=G,!0):!1}let Et={[Fi]:n.FUNC_ADD,[ad]:n.FUNC_SUBTRACT,[ld]:n.FUNC_REVERSE_SUBTRACT};Et[cd]=n.MIN,Et[hd]=n.MAX;let At={[ud]:n.ZERO,[dd]:n.ONE,[fd]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[_d]:n.DST_COLOR,[md]:n.DST_ALPHA,[pd]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[gd]:n.ONE_MINUS_DST_ALPHA,[vd]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[Md]:n.CONSTANT_ALPHA,[wd]:n.ONE_MINUS_CONSTANT_ALPHA};function V(G,Mt,q,K,at,vt,Zt,le,me,Jt){if(G===pi){d===!0&&(xt(n.BLEND),d=!1);return}if(d===!1&&(ut(n.BLEND),d=!0),G!==od){if(G!==v||Jt!==R){if((u!==Fi||w!==Fi)&&(n.blendEquation(n.FUNC_ADD),u=Fi,w=Fi),Jt)switch(G){case ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFunc(n.ONE,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}f=null,E=null,M=null,P=null,T.set(0,0,0),y=0,v=G,R=Jt}return}at=at||Mt,vt=vt||q,Zt=Zt||K,(Mt!==u||at!==w)&&(n.blendEquationSeparate(Et[Mt],Et[at]),u=Mt,w=at),(q!==f||K!==E||vt!==M||Zt!==P)&&(n.blendFuncSeparate(At[q],At[K],At[vt],At[Zt]),f=q,E=K,M=vt,P=Zt),(le.equals(T)===!1||me!==y)&&(n.blendColor(le.r,le.g,le.b,me),T.copy(le),y=me),v=G,R=!1}function te(G,Mt){G.side===qn?xt(n.CULL_FACE):ut(n.CULL_FACE);let q=G.side===Ve;Mt&&(q=!q),zt(q),G.blending===ms&&G.transparent===!1?V(pi):V(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);let K=G.stencilWrite;o.setTest(K),K&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Kt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(G){O!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),O=G)}function Nt(G){G!==id?(ut(n.CULL_FACE),G!==x&&(G===zc?n.cullFace(n.BACK):G===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),x=G}function It(G){G!==b&&(h&&n.lineWidth(G),b=G)}function Kt(G,Mt,q){G?(ut(n.POLYGON_OFFSET_FILL),(I!==Mt||z!==q)&&(n.polygonOffset(Mt,q),I=Mt,z=q)):xt(n.POLYGON_OFFSET_FILL)}function Ht(G){G?ut(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function F(G){G===void 0&&(G=n.TEXTURE0+U-1),N!==G&&(n.activeTexture(G),N=G)}function A(G,Mt,q){q===void 0&&(N===null?q=n.TEXTURE0+U-1:q=N);let K=B[q];K===void 0&&(K={type:void 0,texture:void 0},B[q]=K),(K.type!==G||K.texture!==Mt)&&(N!==q&&(n.activeTexture(q),N=q),n.bindTexture(G,Mt||ot[G]),K.type=G,K.texture=Mt)}function j(){let G=B[N];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(G){st.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),st.copy(G))}function wt(G){nt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),nt.copy(G))}function Xt(G,Mt){let q=l.get(Mt);q===void 0&&(q=new WeakMap,l.set(Mt,q));let K=q.get(G);K===void 0&&(K=n.getUniformBlockIndex(Mt,G.name),q.set(G,K))}function St(G,Mt){let K=l.get(Mt).get(G);a.get(Mt)!==K&&(n.uniformBlockBinding(Mt,K,G.__bindingPointIndex),a.set(Mt,K))}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},N=null,B={},m={},g=new WeakMap,p=[],_=null,d=!1,v=null,u=null,f=null,E=null,w=null,M=null,P=null,T=new re(0,0,0),y=0,R=!1,O=null,x=null,b=null,I=null,z=null,st.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ut,disable:xt,bindFramebuffer:yt,drawBuffers:Tt,useProgram:kt,setBlending:V,setMaterial:te,setFlipSided:zt,setCullFace:Nt,setLineWidth:It,setPolygonOffset:Kt,setScissorTest:Ht,activeTexture:F,bindTexture:A,unbindTexture:j,compressedTexImage2D:lt,compressedTexImage3D:et,texImage2D:mt,texImage3D:Pt,updateUBOMapping:Xt,uniformBlockBinding:St,texStorage2D:gt,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:ft,compressedTexSubImage2D:dt,compressedTexSubImage3D:ht,scissor:Dt,viewport:wt,reset:Lt}}function Fh(n,t,e,i){let s=$0(i);switch(e){case Yh:return n*t;case Zh:return n*t;case jh:return n*t*2;case $h:return n*t/s.components*s.byteLength;case jl:return n*t/s.components*s.byteLength;case Kh:return n*t*2/s.components*s.byteLength;case $l:return n*t*2/s.components*s.byteLength;case qh:return n*t*3/s.components*s.byteLength;case An:return n*t*4/s.components*s.byteLength;case Kl:return n*t*4/s.components*s.byteLength;case $r:case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(n,16)*Math.max(t,8)/4;case Xa:case qa:return Math.max(n,8)*Math.max(t,8)/2;case ja:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case to:case dl:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jh:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $0(n){switch(n){case Kn:case Gh:return{byteLength:1,components:1};case er:case Wh:case lr:return{byteLength:2,components:1};case ql:case Zl:return{byteLength:2,components:4};case Hi:case Yl:case Zn:return{byteLength:4,components:1};case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function K0(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,m=new WeakMap,g,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(F,A){return _?new OffscreenCanvas(F,A):ao("canvas")}function v(F,A,j){let lt=1,et=Ht(F);if((et.width>j||et.height>j)&&(lt=j/Math.max(et.width,et.height)),lt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Q=Math.floor(lt*et.width),ft=Math.floor(lt*et.height);g===void 0&&(g=d(Q,ft));let dt=A?d(Q,ft):g;return dt.width=Q,dt.height=ft,dt.getContext("2d").drawImage(F,0,0,Q,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+ft+")."),dt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),F;return F}function u(F){return F.generateMipmaps&&F.minFilter!==mn&&F.minFilter!==En}function f(F){n.generateMipmap(F)}function E(F,A,j,lt,et=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Q=A;if(A===n.RED&&(j===n.FLOAT&&(Q=n.R32F),j===n.HALF_FLOAT&&(Q=n.R16F),j===n.UNSIGNED_BYTE&&(Q=n.R8)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(Q=n.R8UI),j===n.UNSIGNED_SHORT&&(Q=n.R16UI),j===n.UNSIGNED_INT&&(Q=n.R32UI),j===n.BYTE&&(Q=n.R8I),j===n.SHORT&&(Q=n.R16I),j===n.INT&&(Q=n.R32I)),A===n.RG&&(j===n.FLOAT&&(Q=n.RG32F),j===n.HALF_FLOAT&&(Q=n.RG16F),j===n.UNSIGNED_BYTE&&(Q=n.RG8)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(Q=n.RG8UI),j===n.UNSIGNED_SHORT&&(Q=n.RG16UI),j===n.UNSIGNED_INT&&(Q=n.RG32UI),j===n.BYTE&&(Q=n.RG8I),j===n.SHORT&&(Q=n.RG16I),j===n.INT&&(Q=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),j===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),j===n.UNSIGNED_INT&&(Q=n.RGB32UI),j===n.BYTE&&(Q=n.RGB8I),j===n.SHORT&&(Q=n.RGB16I),j===n.INT&&(Q=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),j===n.UNSIGNED_INT&&(Q=n.RGBA32UI),j===n.BYTE&&(Q=n.RGBA8I),j===n.SHORT&&(Q=n.RGBA16I),j===n.INT&&(Q=n.RGBA32I)),A===n.RGB&&j===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),A===n.RGBA){let ft=et?io:ue.getTransfer(lt);j===n.FLOAT&&(Q=n.RGBA32F),j===n.HALF_FLOAT&&(Q=n.RGBA16F),j===n.UNSIGNED_BYTE&&(Q=ft===_e?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function w(F,A){let j;return F?A===null||A===Hi||A===Ms?j=n.DEPTH24_STENCIL8:A===Zn?j=n.DEPTH32F_STENCIL8:A===er&&(j=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Hi||A===Ms?j=n.DEPTH_COMPONENT24:A===Zn?j=n.DEPTH_COMPONENT32F:A===er&&(j=n.DEPTH_COMPONENT16),j}function M(F,A){return u(F)===!0||F.isFramebufferTexture&&F.minFilter!==mn&&F.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function P(F){let A=F.target;A.removeEventListener("dispose",P),y(A),A.isVideoTexture&&m.delete(A)}function T(F){let A=F.target;A.removeEventListener("dispose",T),O(A)}function y(F){let A=i.get(F);if(A.__webglInit===void 0)return;let j=F.source,lt=p.get(j);if(lt){let et=lt[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&R(F),Object.keys(lt).length===0&&p.delete(j)}i.remove(F)}function R(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let j=F.source,lt=p.get(j);delete lt[A.__cacheKey],o.memory.textures--}function O(F){let A=i.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let et=0;et<A.__webglFramebuffer[lt].length;et++)n.deleteFramebuffer(A.__webglFramebuffer[lt][et]);else n.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)n.deleteFramebuffer(A.__webglFramebuffer[lt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let j=F.textures;for(let lt=0,et=j.length;lt<et;lt++){let Q=i.get(j[lt]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(j[lt])}i.remove(F)}let x=0;function b(){x=0}function I(){let F=x;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),x+=1,F}function z(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function U(F,A){let j=i.get(F);if(F.isVideoTexture&&It(F),F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){let lt=F.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(j,F,A);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function h(F,A){let j=i.get(F);if(F.version>0&&j.__version!==F.version){nt(j,F,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function S(F,A){let j=i.get(F);if(F.version>0&&j.__version!==F.version){nt(j,F,A);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function k(F,A){let j=i.get(F);if(F.version>0&&j.__version!==F.version){X(j,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}let N={[Ga]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},B={[mn]:n.NEAREST,[Dd]:n.NEAREST_MIPMAP_NEAREST,[Cr]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[ea]:n.LINEAR_MIPMAP_NEAREST,[zi]:n.LINEAR_MIPMAP_LINEAR},C={[kd]:n.NEVER,[Gd]:n.ALWAYS,[Od]:n.LESS,[tu]:n.LEQUAL,[Bd]:n.EQUAL,[Vd]:n.GEQUAL,[zd]:n.GREATER,[Hd]:n.NOTEQUAL};function Y(F,A){if(A.type===Zn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===En||A.magFilter===ea||A.magFilter===Cr||A.magFilter===zi||A.minFilter===En||A.minFilter===ea||A.minFilter===Cr||A.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,N[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,N[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,N[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,B[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,B[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,C[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==Cr&&A.minFilter!==zi||A.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function st(F,A){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",P));let lt=A.source,et=p.get(lt);et===void 0&&(et={},p.set(lt,et));let Q=z(A);if(Q!==F.__cacheKey){et[Q]===void 0&&(et[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),et[Q].usedTimes++;let ft=et[F.__cacheKey];ft!==void 0&&(et[F.__cacheKey].usedTimes--,ft.usedTimes===0&&R(A)),F.__cacheKey=Q,F.__webglTexture=et[Q].texture}return j}function nt(F,A,j){let lt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=n.TEXTURE_3D);let et=st(F,A),Q=A.source;e.bindTexture(lt,F.__webglTexture,n.TEXTURE0+j);let ft=i.get(Q);if(Q.version!==ft.__version||et===!0){e.activeTexture(n.TEXTURE0+j);let dt=ue.getPrimaries(ue.workingColorSpace),ht=A.colorSpace===Un?null:ue.getPrimaries(A.colorSpace),gt=A.colorSpace===Un||dt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let ct=v(A.image,!1,s.maxTextureSize);ct=Kt(A,ct);let mt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),Dt=E(A.internalFormat,mt,Pt,A.colorSpace,A.isVideoTexture);Y(lt,A);let wt,Xt=A.mipmaps,St=A.isVideoTexture!==!0,Lt=ft.__version===void 0||et===!0,G=Q.dataReady,Mt=M(A,ct);if(A.isDepthTexture)Dt=w(A.format===ws,A.type),Lt&&(St?e.texStorage2D(n.TEXTURE_2D,1,Dt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Dt,ct.width,ct.height,0,mt,Pt,null));else if(A.isDataTexture)if(Xt.length>0){St&&Lt&&e.texStorage2D(n.TEXTURE_2D,Mt,Dt,Xt[0].width,Xt[0].height);for(let q=0,K=Xt.length;q<K;q++)wt=Xt[q],St?G&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,wt.width,wt.height,mt,Pt,wt.data):e.texImage2D(n.TEXTURE_2D,q,Dt,wt.width,wt.height,0,mt,Pt,wt.data);A.generateMipmaps=!1}else St?(Lt&&e.texStorage2D(n.TEXTURE_2D,Mt,Dt,ct.width,ct.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,mt,Pt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,ct.width,ct.height,0,mt,Pt,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Dt,Xt[0].width,Xt[0].height,ct.depth);for(let q=0,K=Xt.length;q<K;q++)if(wt=Xt[q],A.format!==An)if(mt!==null)if(St){if(G)if(A.layerUpdates.size>0){let at=Fh(wt.width,wt.height,A.format,A.type);for(let vt of A.layerUpdates){let Zt=wt.data.subarray(vt*at/wt.data.BYTES_PER_ELEMENT,(vt+1)*at/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,vt,wt.width,wt.height,1,mt,Zt,0,0)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,ct.depth,mt,wt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Dt,wt.width,wt.height,ct.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,ct.depth,mt,Pt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Dt,wt.width,wt.height,ct.depth,0,mt,Pt,wt.data)}else{St&&Lt&&e.texStorage2D(n.TEXTURE_2D,Mt,Dt,Xt[0].width,Xt[0].height);for(let q=0,K=Xt.length;q<K;q++)wt=Xt[q],A.format!==An?mt!==null?St?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,wt.width,wt.height,mt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Dt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?G&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,wt.width,wt.height,mt,Pt,wt.data):e.texImage2D(n.TEXTURE_2D,q,Dt,wt.width,wt.height,0,mt,Pt,wt.data)}else if(A.isDataArrayTexture)if(St){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Dt,ct.width,ct.height,ct.depth),G)if(A.layerUpdates.size>0){let q=Fh(ct.width,ct.height,A.format,A.type);for(let K of A.layerUpdates){let at=ct.data.subarray(K*q/ct.data.BYTES_PER_ELEMENT,(K+1)*q/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ct.width,ct.height,1,mt,Pt,at)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,mt,Pt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,ct.width,ct.height,ct.depth,0,mt,Pt,ct.data);else if(A.isData3DTexture)St?(Lt&&e.texStorage3D(n.TEXTURE_3D,Mt,Dt,ct.width,ct.height,ct.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,mt,Pt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,ct.width,ct.height,ct.depth,0,mt,Pt,ct.data);else if(A.isFramebufferTexture){if(Lt)if(St)e.texStorage2D(n.TEXTURE_2D,Mt,Dt,ct.width,ct.height);else{let q=ct.width,K=ct.height;for(let at=0;at<Mt;at++)e.texImage2D(n.TEXTURE_2D,at,Dt,q,K,0,mt,Pt,null),q>>=1,K>>=1}}else if(Xt.length>0){if(St&&Lt){let q=Ht(Xt[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Dt,q.width,q.height)}for(let q=0,K=Xt.length;q<K;q++)wt=Xt[q],St?G&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,mt,Pt,wt):e.texImage2D(n.TEXTURE_2D,q,Dt,mt,Pt,wt);A.generateMipmaps=!1}else if(St){if(Lt){let q=Ht(ct);e.texStorage2D(n.TEXTURE_2D,Mt,Dt,q.width,q.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Pt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Dt,mt,Pt,ct);u(A)&&f(lt),ft.__version=Q.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function X(F,A,j){if(A.image.length!==6)return;let lt=st(F,A),et=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+j);let Q=i.get(et);if(et.version!==Q.__version||lt===!0){e.activeTexture(n.TEXTURE0+j);let ft=ue.getPrimaries(ue.workingColorSpace),dt=A.colorSpace===Un?null:ue.getPrimaries(A.colorSpace),ht=A.colorSpace===Un||ft===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,ct=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!gt&&!ct?mt[K]=v(A.image[K],!0,s.maxCubemapSize):mt[K]=ct?A.image[K].image:A.image[K],mt[K]=Kt(A,mt[K]);let Pt=mt[0],Dt=r.convert(A.format,A.colorSpace),wt=r.convert(A.type),Xt=E(A.internalFormat,Dt,wt,A.colorSpace),St=A.isVideoTexture!==!0,Lt=Q.__version===void 0||lt===!0,G=et.dataReady,Mt=M(A,Pt);Y(n.TEXTURE_CUBE_MAP,A);let q;if(gt){St&&Lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Xt,Pt.width,Pt.height);for(let K=0;K<6;K++){q=mt[K].mipmaps;for(let at=0;at<q.length;at++){let vt=q[at];A.format!==An?Dt!==null?St?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at,0,0,vt.width,vt.height,Dt,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at,Xt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at,0,0,vt.width,vt.height,Dt,wt,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at,Xt,vt.width,vt.height,0,Dt,wt,vt.data)}}}else{if(q=A.mipmaps,St&&Lt){q.length>0&&Mt++;let K=Ht(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(ct){St?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Dt,wt,mt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,mt[K].width,mt[K].height,0,Dt,wt,mt[K].data);for(let at=0;at<q.length;at++){let Zt=q[at].image[K].image;St?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at+1,0,0,Zt.width,Zt.height,Dt,wt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at+1,Xt,Zt.width,Zt.height,0,Dt,wt,Zt.data)}}else{St?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,wt,mt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,Dt,wt,mt[K]);for(let at=0;at<q.length;at++){let vt=q[at];St?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at+1,0,0,Dt,wt,vt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,at+1,Xt,Dt,wt,vt.image[K])}}}u(A)&&f(n.TEXTURE_CUBE_MAP),Q.__version=et.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ot(F,A,j,lt,et,Q){let ft=r.convert(j.format,j.colorSpace),dt=r.convert(j.type),ht=E(j.internalFormat,ft,dt,j.colorSpace);if(!i.get(A).__hasExternalTextures){let ct=Math.max(1,A.width>>Q),mt=Math.max(1,A.height>>Q);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,ht,ct,mt,A.depth,0,ft,dt,null):e.texImage2D(et,Q,ht,ct,mt,0,ft,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),Nt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,et,i.get(j).__webglTexture,0,zt(A)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,et,i.get(j).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(F,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let lt=A.depthTexture,et=lt&&lt.isDepthTexture?lt.type:null,Q=w(A.stencilBuffer,et),ft=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=zt(A);Nt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,Q,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,F)}else{let lt=A.textures;for(let et=0;et<lt.length;et++){let Q=lt[et],ft=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),ht=E(Q.internalFormat,ft,dt,Q.colorSpace),gt=zt(A);j&&Nt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,ht,A.width,A.height):Nt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,ht,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ht,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let lt=i.get(A.depthTexture).__webglTexture,et=zt(A);if(A.depthTexture.format===gs)Nt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(A.depthTexture.format===ws)Nt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function yt(F){let A=i.get(F),j=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let lt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",et)};lt.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=lt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");xt(A.__webglFramebuffer,F)}else if(j){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=n.createRenderbuffer(),ut(A.__webglDepthbuffer[lt],F,!1);else{let et=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ut(A.__webglDepthbuffer,F,!1);else{let lt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(F,A,j){let lt=i.get(F);A!==void 0&&ot(lt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&yt(F)}function kt(F){let A=F.texture,j=i.get(F),lt=i.get(A);F.addEventListener("dispose",T);let et=F.textures,Q=F.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=A.version,o.memory.textures++),Q){j.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[dt]=[];for(let ht=0;ht<A.mipmaps.length;ht++)j.__webglFramebuffer[dt][ht]=n.createFramebuffer()}else j.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)j.__webglFramebuffer[dt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(ft)for(let dt=0,ht=et.length;dt<ht;dt++){let gt=i.get(et[dt]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Nt(F)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let ht=et[dt];j.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[dt]);let gt=r.convert(ht.format,ht.colorSpace),ct=r.convert(ht.type),mt=E(ht.internalFormat,gt,ct,ht.colorSpace,F.isXRRenderTarget===!0),Pt=zt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,mt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,j.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),Y(n.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let ht=0;ht<A.mipmaps.length;ht++)ot(j.__webglFramebuffer[dt][ht],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ht);else ot(j.__webglFramebuffer[dt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);u(A)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let dt=0,ht=et.length;dt<ht;dt++){let gt=et[dt],ct=i.get(gt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),Y(n.TEXTURE_2D,gt),ot(j.__webglFramebuffer,F,gt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),u(gt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,lt.__webglTexture),Y(dt,A),A.mipmaps&&A.mipmaps.length>0)for(let ht=0;ht<A.mipmaps.length;ht++)ot(j.__webglFramebuffer[ht],F,A,n.COLOR_ATTACHMENT0,dt,ht);else ot(j.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,dt,0);u(A)&&f(dt),e.unbindTexture()}F.depthBuffer&&yt(F)}function Et(F){let A=F.textures;for(let j=0,lt=A.length;j<lt;j++){let et=A[j];if(u(et)){let Q=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ft=i.get(et).__webglTexture;e.bindTexture(Q,ft),f(Q),e.unbindTexture()}}}let At=[],V=[];function te(F){if(F.samples>0){if(Nt(F)===!1){let A=F.textures,j=F.width,lt=F.height,et=n.COLOR_BUFFER_BIT,Q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(F),dt=A.length>1;if(dt)for(let ht=0;ht<A.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<A.length;ht++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let gt=i.get(A[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,j,lt,0,0,j,lt,et,n.NEAREST),l===!0&&(At.length=0,V.length=0,At.push(n.COLOR_ATTACHMENT0+ht),F.depthBuffer&&F.resolveDepthBuffer===!1&&(At.push(Q),V.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let ht=0;ht<A.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let gt=i.get(A[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function zt(F){return Math.min(s.maxSamples,F.samples)}function Nt(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function It(F){let A=o.render.frame;m.get(F)!==A&&(m.set(F,A),F.update())}function Kt(F,A){let j=F.colorSpace,lt=F.format,et=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==yi&&j!==Un&&(ue.getTransfer(j)===_e?(lt!==An||et!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function Ht(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=b,this.setTexture2D=U,this.setTexture2DArray=h,this.setTexture3D=S,this.setTextureCube=k,this.rebindTextures=Tt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Nt}function J0(n,t){function e(i,s=Un){let r,o=ue.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===lr)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===qh)return n.RGB;if(i===An)return n.RGBA;if(i===Zh)return n.LUMINANCE;if(i===jh)return n.LUMINANCE_ALPHA;if(i===gs)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===$h)return n.RED;if(i===jl)return n.RED_INTEGER;if(i===Kh)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===$r||i===Kr||i===Jr||i===Qr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===Ya||i===qa||i===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===$a||i===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ja||i===$a)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===to||i===dl||i===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===to)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jh||i===pl||i===ml||i===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===to)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Il=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fi=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,i),f=this._getHandJoint(c,v);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let m=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],p=m.position.distanceTo(g.position),_=.02,d=.005;c.inputState.pinching&&p>_+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=_-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fn({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Jn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,m=null,g=null,p=null,_=null,d=null,v=new Ll,u=e.getContextAttributes(),f=null,E=null,w=[],M=[],P=new Qt,T=null,y=new Je;y.layers.enable(1),y.viewport=new de;let R=new Je;R.layers.enable(2),R.viewport=new de;let O=[y,R],x=new Il;x.layers.enable(1),x.layers.enable(2);let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=w[X];return ot===void 0&&(ot=new tr,w[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=w[X];return ot===void 0&&(ot=new tr,w[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=w[X];return ot===void 0&&(ot=new tr,w[X]=ot),ot.getHandSpace()};function z(X){let ot=M.indexOf(X.inputSource);if(ot===-1)return;let ut=w[ot];ut!==void 0&&(ut.update(X.inputSource,X.frame,c||o),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",h);for(let X=0;X<w.length;X++){let ot=M[X];ot!==null&&(M[X]=null,w[X].disconnect(ot))}b=null,I=null,v.reset(),t.setRenderTarget(f),_=null,p=null,g=null,s=null,E=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return g},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",U),s.addEventListener("inputsourceschange",h),u.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let ot={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new Qn(_.framebufferWidth,_.framebufferHeight,{format:An,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil})}else{let ot=null,ut=null,xt=null;u.depth&&(xt=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=u.stencil?ws:gs,ut=u.stencil?Ms:Hi);let yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};g=new XRWebGLBinding(s,e),p=g.createProjectionLayer(yt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),E=new Qn(p.textureWidth,p.textureHeight,{format:An,type:Kn,depthTexture:new go(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function h(X){for(let ot=0;ot<X.removed.length;ot++){let ut=X.removed[ot],xt=M.indexOf(ut);xt>=0&&(M[xt]=null,w[xt].disconnect(ut))}for(let ot=0;ot<X.added.length;ot++){let ut=X.added[ot],xt=M.indexOf(ut);if(xt===-1){for(let Tt=0;Tt<w.length;Tt++)if(Tt>=M.length){M.push(ut),xt=Tt;break}else if(M[Tt]===null){M[Tt]=ut,xt=Tt;break}if(xt===-1)break}let yt=w[xt];yt&&yt.connect(ut)}}let S=new J,k=new J;function N(X,ot,ut){S.setFromMatrixPosition(ot.matrixWorld),k.setFromMatrixPosition(ut.matrixWorld);let xt=S.distanceTo(k),yt=ot.projectionMatrix.elements,Tt=ut.projectionMatrix.elements,kt=yt[14]/(yt[10]-1),Et=yt[14]/(yt[10]+1),At=(yt[9]+1)/yt[5],V=(yt[9]-1)/yt[5],te=(yt[8]-1)/yt[0],zt=(Tt[8]+1)/Tt[0],Nt=kt*te,It=kt*zt,Kt=xt/(-te+zt),Ht=Kt*-te;if(ot.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ht),X.translateZ(Kt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),yt[10]===-1)X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let F=kt+Kt,A=Et+Kt,j=Nt-Ht,lt=It+(xt-Ht),et=At*Et/A*F,Q=V*Et/A*F;X.projectionMatrix.makePerspective(j,lt,et,Q,F,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ot=X.near,ut=X.far;v.texture!==null&&(v.depthNear>0&&(ot=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),x.near=R.near=y.near=ot,x.far=R.far=y.far=ut,(b!==x.near||I!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),b=x.near,I=x.far);let xt=X.parent,yt=x.cameras;B(x,xt);for(let Tt=0;Tt<yt.length;Tt++)B(yt[Tt],xt);yt.length===2?N(x,y,R):x.projectionMatrix.copy(y.projectionMatrix),C(X,x,xt)};function C(X,ot,ut){ut===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Y=null;function st(X,ot){if(m=ot.getViewerPose(c||o),d=ot,m!==null){let ut=m.views;_!==null&&(t.setRenderTargetFramebuffer(E,_.framebuffer),t.setRenderTarget(E));let xt=!1;ut.length!==x.cameras.length&&(x.cameras.length=0,xt=!0);for(let Tt=0;Tt<ut.length;Tt++){let kt=ut[Tt],Et=null;if(_!==null)Et=_.getViewport(kt);else{let V=g.getViewSubImage(p,kt);Et=V.viewport,Tt===0&&(t.setRenderTargetTextures(E,V.colorTexture,p.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(E))}let At=O[Tt];At===void 0&&(At=new Je,At.layers.enable(Tt),At.viewport=new de,O[Tt]=At),At.matrix.fromArray(kt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(kt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Et.x,Et.y,Et.width,Et.height),Tt===0&&(x.matrix.copy(At.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),xt===!0&&x.cameras.push(At)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let Tt=g.getDepthInformation(ut[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,s.renderState)}}for(let ut=0;ut<w.length;ut++){let xt=M[ut],yt=w[ut];xt!==null&&yt!==void 0&&yt.update(xt,ot,c||o)}Y&&Y(X,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),d=null}let nt=new ru;nt.setAnimationLoop(st),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},Ui=new Nn,n_=new xe;function i_(n,t){function e(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,su(n)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,E,w,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(u,f):f.isMeshToonMaterial?(r(u,f),g(u,f)):f.isMeshPhongMaterial?(r(u,f),m(u,f)):f.isMeshStandardMaterial?(r(u,f),p(u,f),f.isMeshPhysicalMaterial&&_(u,f,M)):f.isMeshMatcapMaterial?(r(u,f),d(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),v(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(o(u,f),f.isLineDashedMaterial&&a(u,f)):f.isPointsMaterial?l(u,f,E,w):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,e(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===Ve&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,e(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===Ve&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,e(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,e(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let E=t.get(f),w=E.envMap,M=E.envMapRotation;w&&(u.envMap.value=w,Ui.copy(M),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),u.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(Ui)),u.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,u.aoMapTransform))}function o(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform))}function a(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,E,w){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*E,u.scale.value=w*.5,f.map&&(u.map.value=f.map,e(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function m(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function g(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function p(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function _(u,f,E){u.ior.value=f.ior,f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ve&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=E.texture,u.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,u.specularIntensityMapTransform))}function d(u,f){f.matcap&&(u.matcap.value=f.matcap)}function v(u,f){let E=t.get(f).light;u.referencePosition.value.setFromMatrixPosition(E.matrixWorld),u.nearDistance.value=E.shadow.camera.near,u.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,w){let M=w.program;i.uniformBlockBinding(E,M)}function c(E,w){let M=s[E.id];M===void 0&&(d(E),M=m(E),s[E.id]=M,E.addEventListener("dispose",u));let P=w.program;i.updateUBOMapping(E,P);let T=t.render.frame;r[E.id]!==T&&(p(E),r[E.id]=T)}function m(E){let w=g();E.__bindingPointIndex=w;let M=n.createBuffer(),P=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function g(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){let w=s[E.id],M=E.uniforms,P=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,y=M.length;T<y;T++){let R=Array.isArray(M[T])?M[T]:[M[T]];for(let O=0,x=R.length;O<x;O++){let b=R[O];if(_(b,T,O,P)===!0){let I=b.__offset,z=Array.isArray(b.value)?b.value:[b.value],U=0;for(let h=0;h<z.length;h++){let S=z[h],k=v(S);typeof S=="number"||typeof S=="boolean"?(b.__data[0]=S,n.bufferSubData(n.UNIFORM_BUFFER,I+U,b.__data)):S.isMatrix3?(b.__data[0]=S.elements[0],b.__data[1]=S.elements[1],b.__data[2]=S.elements[2],b.__data[3]=0,b.__data[4]=S.elements[3],b.__data[5]=S.elements[4],b.__data[6]=S.elements[5],b.__data[7]=0,b.__data[8]=S.elements[6],b.__data[9]=S.elements[7],b.__data[10]=S.elements[8],b.__data[11]=0):(S.toArray(b.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(E,w,M,P){let T=E.value,y=w+"_"+M;if(P[y]===void 0)return typeof T=="number"||typeof T=="boolean"?P[y]=T:P[y]=T.clone(),!0;{let R=P[y];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[y]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function d(E){let w=E.uniforms,M=0,P=16;for(let y=0,R=w.length;y<R;y++){let O=Array.isArray(w[y])?w[y]:[w[y]];for(let x=0,b=O.length;x<b;x++){let I=O[x],z=Array.isArray(I.value)?I.value:[I.value];for(let U=0,h=z.length;U<h;U++){let S=z[U],k=v(S),N=M%P,B=N%k.boundary,C=N+B;M+=B,C!==0&&P-C<k.storage&&(M+=P-C),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=k.storage}}}let T=M%P;return T>0&&(M+=P-T),E.__size=M,E.__cache={},this}function v(E){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function u(E){let w=E.target;w.removeEventListener("dispose",u);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var _o=class{constructor(t={}){let{canvas:e=af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),d=new Int32Array(4),v=null,u=null,f=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=mi,this.toneMappingExposure=1;let w=this,M=!1,P=0,T=0,y=null,R=-1,O=null,x=new de,b=new de,I=null,z=new re(0),U=0,h=e.width,S=e.height,k=1,N=null,B=null,C=new de(0,0,h,S),Y=new de(0,0,h,S),st=!1,nt=new rr,X=!1,ot=!1,ut=new xe,xt=new xe,yt=new J,Tt=new de,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function At(){return y===null?k:1}let V=i;function te(L,Z){return e.getContext(L,Z)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){let Z="webgl2";if(V=te(Z,L),V===null)throw te(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let zt,Nt,It,Kt,Ht,F,A,j,lt,et,Q,ft,dt,ht,gt,ct,mt,Pt,Dt,wt,Xt,St,Lt,G;function Mt(){zt=new vg(V),zt.init(),St=new J0(V,zt),Nt=new pg(V,zt,t,St),It=new j0(V),Nt.reverseDepthBuffer&&It.buffers.depth.setReversed(!0),Kt=new wg(V),Ht=new F0,F=new K0(V,zt,It,Ht,Nt,St,Kt),A=new gg(w),j=new yg(w),lt=new Pf(V),Lt=new dg(V,lt),et=new bg(V,lt,Kt,Lt),Q=new Tg(V,et,lt,Kt),Dt=new Sg(V,Nt,F),ct=new mg(Ht),ft=new N0(w,A,j,zt,Nt,Lt,ct),dt=new i_(w,Ht),ht=new O0,gt=new W0(zt),Pt=new ug(w,A,j,It,Q,p,l),mt=new q0(w,Q,Nt),G=new s_(V,Kt,Nt,It),wt=new fg(V,zt,Kt),Xt=new Mg(V,zt,Kt),Kt.programs=ft.programs,w.capabilities=Nt,w.extensions=zt,w.properties=Ht,w.renderLists=ht,w.shadowMap=mt,w.state=It,w.info=Kt}Mt();let q=new Dl(w,V);this.xr=q,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let L=zt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=zt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(h,S,!1))},this.getSize=function(L){return L.set(h,S)},this.setSize=function(L,Z,it=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}h=L,S=Z,e.width=Math.floor(L*k),e.height=Math.floor(Z*k),it===!0&&(e.style.width=L+"px",e.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set(h*k,S*k).floor()},this.setDrawingBufferSize=function(L,Z,it){h=L,S=Z,k=it,e.width=Math.floor(L*it),e.height=Math.floor(Z*it),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(x)},this.getViewport=function(L){return L.copy(C)},this.setViewport=function(L,Z,it,rt){L.isVector4?C.set(L.x,L.y,L.z,L.w):C.set(L,Z,it,rt),It.viewport(x.copy(C).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(Y)},this.setScissor=function(L,Z,it,rt){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,Z,it,rt),It.scissor(b.copy(Y).multiplyScalar(k).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(L){It.setScissorTest(st=L)},this.setOpaqueSort=function(L){N=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(L=!0,Z=!0,it=!0){let rt=0;if(L){let $=!1;if(y!==null){let bt=y.texture.format;$=bt===Kl||bt===$l||bt===jl}if($){let bt=y.texture.type,Ct=bt===Kn||bt===Hi||bt===er||bt===Ms||bt===ql||bt===Zl,Ot=Pt.getClearColor(),Bt=Pt.getClearAlpha(),Yt=Ot.r,jt=Ot.g,Vt=Ot.b;Ct?(_[0]=Yt,_[1]=jt,_[2]=Vt,_[3]=Bt,V.clearBufferuiv(V.COLOR,0,_)):(d[0]=Yt,d[1]=jt,d[2]=Vt,d[3]=Bt,V.clearBufferiv(V.COLOR,0,d))}else rt|=V.COLOR_BUFFER_BIT}Z&&(rt|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),it&&(rt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ht.dispose(),gt.dispose(),Ht.dispose(),A.dispose(),j.dispose(),Q.dispose(),Lt.dispose(),G.dispose(),ft.dispose(),q.dispose(),q.removeEventListener("sessionstart",ni),q.removeEventListener("sessionend",_n),Ge.stop()};function K(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Kt.autoReset,Z=mt.enabled,it=mt.autoUpdate,rt=mt.needsUpdate,$=mt.type;Mt(),Kt.autoReset=L,mt.enabled=Z,mt.autoUpdate=it,mt.needsUpdate=rt,mt.type=$}function vt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Zt(L){let Z=L.target;Z.removeEventListener("dispose",Zt),le(Z)}function le(L){me(L),Ht.remove(L)}function me(L){let Z=Ht.get(L).programs;Z!==void 0&&(Z.forEach(function(it){ft.releaseProgram(it)}),L.isShaderMaterial&&ft.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,it,rt,$,bt){Z===null&&(Z=kt);let Ct=$.isMesh&&$.matrixWorld.determinant()<0,Ot=Io(L,Z,it,rt,$);It.setMaterial(rt,Ct);let Bt=it.index,Yt=1;if(rt.wireframe===!0){if(Bt=et.getWireframeAttribute(it),Bt===void 0)return;Yt=2}let jt=it.drawRange,Vt=it.attributes.position,se=jt.start*Yt,ie=(jt.start+jt.count)*Yt;bt!==null&&(se=Math.max(se,bt.start*Yt),ie=Math.min(ie,(bt.start+bt.count)*Yt)),Bt!==null?(se=Math.max(se,0),ie=Math.min(ie,Bt.count)):Vt!=null&&(se=Math.max(se,0),ie=Math.min(ie,Vt.count));let ge=ie-se;if(ge<0||ge===1/0)return;Lt.setup($,rt,Ot,it,Bt);let Ue,ce=wt;if(Bt!==null&&(Ue=lt.get(Bt),ce=Xt,ce.setIndex(Ue)),$.isMesh)rt.wireframe===!0?(It.setLineWidth(rt.wireframeLinewidth*At()),ce.setMode(V.LINES)):ce.setMode(V.TRIANGLES);else if($.isLine){let Gt=rt.linewidth;Gt===void 0&&(Gt=1),It.setLineWidth(Gt*At()),$.isLineSegments?ce.setMode(V.LINES):$.isLineLoop?ce.setMode(V.LINE_LOOP):ce.setMode(V.LINE_STRIP)}else $.isPoints?ce.setMode(V.POINTS):$.isSprite&&ce.setMode(V.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ce.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ce.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Gt=$._multiDrawStarts,Ee=$._multiDrawCounts,qt=$._multiDrawCount,We=Bt?lt.get(Bt).bytesPerElement:1,kn=Ht.get(rt).currentProgram.getUniforms();for(let Fe=0;Fe<qt;Fe++)kn.setValue(V,"_gl_DrawID",Fe),ce.render(Gt[Fe]/We,Ee[Fe])}else if($.isInstancedMesh)ce.renderInstances(se,ge,$.count);else if(it.isInstancedBufferGeometry){let Gt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Ee=Math.min(it.instanceCount,Gt);ce.renderInstances(se,ge,Ee)}else ce.render(se,ge)};function Jt(L,Z,it){L.transparent===!0&&L.side===qn&&L.forceSinglePass===!1?(L.side=Ve,L.needsUpdate=!0,bi(L,Z,it),L.side=gi,L.needsUpdate=!0,bi(L,Z,it),L.side=qn):bi(L,Z,it)}this.compile=function(L,Z,it=null){it===null&&(it=L),u=gt.get(it),u.init(Z),E.push(u),it.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),L!==it&&L.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),u.setupLights();let rt=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let bt=$.material;if(bt)if(Array.isArray(bt))for(let Ct=0;Ct<bt.length;Ct++){let Ot=bt[Ct];Jt(Ot,it,$),rt.add(Ot)}else Jt(bt,it,$),rt.add(bt)}),E.pop(),u=null,rt},this.compileAsync=function(L,Z,it=null){let rt=this.compile(L,Z,it);return new Promise($=>{function bt(){if(rt.forEach(function(Ct){Ht.get(Ct).currentProgram.isReady()&&rt.delete(Ct)}),rt.size===0){$(L);return}setTimeout(bt,10)}zt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Re=null;function $e(L){Re&&Re(L)}function ni(){Ge.stop()}function _n(){Ge.start()}let Ge=new ru;Ge.setAnimationLoop($e),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(L){Re=L,q.setAnimationLoop(L),L===null?Ge.stop():Ge.start()},q.addEventListener("sessionstart",ni),q.addEventListener("sessionend",_n),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(Z),Z=q.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,Z,y),u=gt.get(L,E.length),u.init(Z),E.push(u),xt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),nt.setFromProjectionMatrix(xt),ot=this.localClippingEnabled,X=ct.init(this.clippingPlanes,ot),v=ht.get(L,f.length),v.init(),f.push(v),q.enabled===!0&&q.isPresenting===!0){let bt=w.xr.getDepthSensingMesh();bt!==null&&vi(bt,Z,-1/0,w.sortObjects)}vi(L,Z,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(N,B),Et=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Et&&Pt.addToRenderList(v,L),this.info.render.frame++,X===!0&&ct.beginShadows();let it=u.state.shadowsArray;mt.render(it,L,Z),X===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=v.opaque,$=v.transmissive;if(u.setupLights(),Z.isArrayCamera){let bt=Z.cameras;if($.length>0)for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){let Bt=bt[Ct];oe(rt,$,L,Bt)}Et&&Pt.render(L);for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++){let Bt=bt[Ct];ln(v,L,Bt,Bt.viewport)}}else $.length>0&&oe(rt,$,L,Z),Et&&Pt.render(L),ln(v,L,Z);y!==null&&(F.updateMultisampleRenderTarget(y),F.updateRenderTargetMipmap(y)),L.isScene===!0&&L.onAfterRender(w,L,Z),Lt.resetDefaultState(),R=-1,O=null,E.pop(),E.length>0?(u=E[E.length-1],X===!0&&ct.setGlobalState(w.clippingPlanes,u.state.camera)):u=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function vi(L,Z,it,rt){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)it=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)u.pushLight(L),L.castShadow&&u.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||nt.intersectsSprite(L)){rt&&Tt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(xt);let Ct=Q.update(L),Ot=L.material;Ot.visible&&v.push(L,Ct,Ot,it,Tt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||nt.intersectsObject(L))){let Ct=Q.update(L),Ot=L.material;if(rt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Tt.copy(L.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Tt.copy(Ct.boundingSphere.center)),Tt.applyMatrix4(L.matrixWorld).applyMatrix4(xt)),Array.isArray(Ot)){let Bt=Ct.groups;for(let Yt=0,jt=Bt.length;Yt<jt;Yt++){let Vt=Bt[Yt],se=Ot[Vt.materialIndex];se&&se.visible&&v.push(L,Ct,se,it,Tt.z,Vt)}}else Ot.visible&&v.push(L,Ct,Ot,it,Tt.z,null)}}let bt=L.children;for(let Ct=0,Ot=bt.length;Ct<Ot;Ct++)vi(bt[Ct],Z,it,rt)}function ln(L,Z,it,rt){let $=L.opaque,bt=L.transmissive,Ct=L.transparent;u.setupLightsView(it),X===!0&&ct.setGlobalState(w.clippingPlanes,it),rt&&It.viewport(x.copy(rt)),$.length>0&&ji($,Z,it),bt.length>0&&ji(bt,Z,it),Ct.length>0&&ji(Ct,Z,it),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function oe(L,Z,it,rt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[rt.id]===void 0&&(u.state.transmissionRenderTarget[rt.id]=new Qn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?lr:Kn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let bt=u.state.transmissionRenderTarget[rt.id],Ct=rt.viewport||x;bt.setSize(Ct.z,Ct.w);let Ot=w.getRenderTarget();w.setRenderTarget(bt),w.getClearColor(z),U=w.getClearAlpha(),U<1&&w.setClearColor(16777215,.5),w.clear(),Et&&Pt.render(it);let Bt=w.toneMapping;w.toneMapping=mi;let Yt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),u.setupLightsView(rt),X===!0&&ct.setGlobalState(w.clippingPlanes,rt),ji(L,it,rt),F.updateMultisampleRenderTarget(bt),F.updateRenderTargetMipmap(bt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Vt=0,se=Z.length;Vt<se;Vt++){let ie=Z[Vt],ge=ie.object,Ue=ie.geometry,ce=ie.material,Gt=ie.group;if(ce.side===qn&&ge.layers.test(rt.layers)){let Ee=ce.side;ce.side=Ve,ce.needsUpdate=!0,Ds(ge,it,rt,Ue,ce,Gt),ce.side=Ee,ce.needsUpdate=!0,jt=!0}}jt===!0&&(F.updateMultisampleRenderTarget(bt),F.updateRenderTargetMipmap(bt))}w.setRenderTarget(Ot),w.setClearColor(z,U),Yt!==void 0&&(rt.viewport=Yt),w.toneMapping=Bt}function ji(L,Z,it){let rt=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,bt=L.length;$<bt;$++){let Ct=L[$],Ot=Ct.object,Bt=Ct.geometry,Yt=rt===null?Ct.material:rt,jt=Ct.group;Ot.layers.test(it.layers)&&Ds(Ot,Z,it,Bt,Yt,jt)}}function Ds(L,Z,it,rt,$,bt){L.onBeforeRender(w,Z,it,rt,$,bt),L.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(w,Z,it,rt,L,bt),$.transparent===!0&&$.side===qn&&$.forceSinglePass===!1?($.side=Ve,$.needsUpdate=!0,w.renderBufferDirect(it,Z,rt,$,L,bt),$.side=gi,$.needsUpdate=!0,w.renderBufferDirect(it,Z,rt,$,L,bt),$.side=qn):w.renderBufferDirect(it,Z,rt,$,L,bt),L.onAfterRender(w,Z,it,rt,$,bt)}function bi(L,Z,it){Z.isScene!==!0&&(Z=kt);let rt=Ht.get(L),$=u.state.lights,bt=u.state.shadowsArray,Ct=$.state.version,Ot=ft.getParameters(L,$.state,bt,Z,it),Bt=ft.getProgramCacheKey(Ot),Yt=rt.programs;rt.environment=L.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(L.isMeshStandardMaterial?j:A).get(L.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&L.envMap===null?Z.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",Zt),Yt=new Map,rt.programs=Yt);let jt=Yt.get(Bt);if(jt!==void 0){if(rt.currentProgram===jt&&rt.lightsStateVersion===Ct)return ur(L,Ot),jt}else Ot.uniforms=ft.getUniforms(L),L.onBeforeCompile(Ot,w),jt=ft.acquireProgram(Ot,Bt),Yt.set(Bt,jt),rt.uniforms=Ot.uniforms;let Vt=rt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Vt.clippingPlanes=ct.uniform),ur(L,Ot),rt.needsLights=Do(L),rt.lightsStateVersion=Ct,rt.needsLights&&(Vt.ambientLightColor.value=$.state.ambient,Vt.lightProbe.value=$.state.probe,Vt.directionalLights.value=$.state.directional,Vt.directionalLightShadows.value=$.state.directionalShadow,Vt.spotLights.value=$.state.spot,Vt.spotLightShadows.value=$.state.spotShadow,Vt.rectAreaLights.value=$.state.rectArea,Vt.ltc_1.value=$.state.rectAreaLTC1,Vt.ltc_2.value=$.state.rectAreaLTC2,Vt.pointLights.value=$.state.point,Vt.pointLightShadows.value=$.state.pointShadow,Vt.hemisphereLights.value=$.state.hemi,Vt.directionalShadowMap.value=$.state.directionalShadowMap,Vt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Vt.spotShadowMap.value=$.state.spotShadowMap,Vt.spotLightMatrix.value=$.state.spotLightMatrix,Vt.spotLightMap.value=$.state.spotLightMap,Vt.pointShadowMap.value=$.state.pointShadowMap,Vt.pointShadowMatrix.value=$.state.pointShadowMatrix),rt.currentProgram=jt,rt.uniformsList=null,jt}function Us(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=xs.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function ur(L,Z){let it=Ht.get(L);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.batchingColor=Z.batchingColor,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.instancingMorph=Z.instancingMorph,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function Io(L,Z,it,rt,$){Z.isScene!==!0&&(Z=kt),F.resetTextureUnits();let bt=Z.fog,Ct=rt.isMeshStandardMaterial?Z.environment:null,Ot=y===null?w.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:yi,Bt=(rt.isMeshStandardMaterial?j:A).get(rt.envMap||Ct),Yt=rt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,jt=!!it.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Vt=!!it.morphAttributes.position,se=!!it.morphAttributes.normal,ie=!!it.morphAttributes.color,ge=mi;rt.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(ge=w.toneMapping);let Ue=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,ce=Ue!==void 0?Ue.length:0,Gt=Ht.get(rt),Ee=u.state.lights;if(X===!0&&(ot===!0||L!==O)){let H=L===O&&rt.id===R;ct.setState(rt,L,H)}let qt=!1;rt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ee.state.version||Gt.outputColorSpace!==Ot||$.isBatchedMesh&&Gt.batching===!1||!$.isBatchedMesh&&Gt.batching===!0||$.isBatchedMesh&&Gt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Gt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Gt.instancing===!1||!$.isInstancedMesh&&Gt.instancing===!0||$.isSkinnedMesh&&Gt.skinning===!1||!$.isSkinnedMesh&&Gt.skinning===!0||$.isInstancedMesh&&Gt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Gt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Gt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Gt.instancingMorph===!1&&$.morphTexture!==null||Gt.envMap!==Bt||rt.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ct.numPlanes||Gt.numIntersection!==ct.numIntersection)||Gt.vertexAlphas!==Yt||Gt.vertexTangents!==jt||Gt.morphTargets!==Vt||Gt.morphNormals!==se||Gt.morphColors!==ie||Gt.toneMapping!==ge||Gt.morphTargetsCount!==ce)&&(qt=!0):(qt=!0,Gt.__version=rt.version);let We=Gt.currentProgram;qt===!0&&(We=bi(rt,Z,$));let kn=!1,Fe=!1,Mi=!1,ye=We.getUniforms(),D=Gt.uniforms;if(It.useProgram(We.program)&&(kn=!0,Fe=!0,Mi=!0),rt.id!==R&&(R=rt.id,Fe=!0),kn||O!==L){Nt.reverseDepthBuffer?(ut.copy(L.projectionMatrix),cf(ut),hf(ut),ye.setValue(V,"projectionMatrix",ut)):ye.setValue(V,"projectionMatrix",L.projectionMatrix),ye.setValue(V,"viewMatrix",L.matrixWorldInverse);let H=ye.map.cameraPosition;H!==void 0&&H.setValue(V,yt.setFromMatrixPosition(L.matrixWorld)),Nt.logarithmicDepthBuffer&&ye.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&ye.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),O!==L&&(O=L,Fe=!0,Mi=!0)}if($.isSkinnedMesh){ye.setOptional(V,$,"bindMatrix"),ye.setOptional(V,$,"bindMatrixInverse");let H=$.skeleton;H&&(H.boneTexture===null&&H.computeBoneTexture(),ye.setValue(V,"boneTexture",H.boneTexture,F))}$.isBatchedMesh&&(ye.setOptional(V,$,"batchingTexture"),ye.setValue(V,"batchingTexture",$._matricesTexture,F),ye.setOptional(V,$,"batchingIdTexture"),ye.setValue(V,"batchingIdTexture",$._indirectTexture,F),ye.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&ye.setValue(V,"batchingColorTexture",$._colorsTexture,F));let W=it.morphAttributes;if((W.position!==void 0||W.normal!==void 0||W.color!==void 0)&&Dt.update($,it,We),(Fe||Gt.receiveShadow!==$.receiveShadow)&&(Gt.receiveShadow=$.receiveShadow,ye.setValue(V,"receiveShadow",$.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(D.envMap.value=Bt,D.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Z.environment!==null&&(D.envMapIntensity.value=Z.environmentIntensity),Fe&&(ye.setValue(V,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&Lo(D,Mi),bt&&rt.fog===!0&&dt.refreshFogUniforms(D,bt),dt.refreshMaterialUniforms(D,rt,k,S,u.state.transmissionRenderTarget[L.id]),xs.upload(V,Us(Gt),D,F)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(xs.upload(V,Us(Gt),D,F),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&ye.setValue(V,"center",$.center),ye.setValue(V,"modelViewMatrix",$.modelViewMatrix),ye.setValue(V,"normalMatrix",$.normalMatrix),ye.setValue(V,"modelMatrix",$.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let H=rt.uniformsGroups;for(let tt=0,pt=H.length;tt<pt;tt++){let Ft=H[tt];G.update(Ft,We),G.bind(Ft,We)}}return We}function Lo(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function Do(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(L,Z,it){Ht.get(L.texture).__webglTexture=Z,Ht.get(L.depthTexture).__webglTexture=it;let rt=Ht.get(L);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=it===void 0,rt.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,Z){let it=Ht.get(L);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,it=0){y=L,P=Z,T=it;let rt=!0,$=null,bt=!1,Ct=!1;if(L){let Bt=Ht.get(L);if(Bt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(V.FRAMEBUFFER,null),rt=!1;else if(Bt.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(Bt.__hasExternalTextures)F.rebindTextures(L,Ht.get(L.texture).__webglTexture,Ht.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Vt=L.depthTexture;if(Bt.__boundDepthTexture!==Vt){if(Vt!==null&&Ht.has(Vt)&&(L.width!==Vt.image.width||L.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}let Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ct=!0);let jt=Ht.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(jt[Z])?$=jt[Z][it]:$=jt[Z],bt=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?$=Ht.get(L).__webglMultisampledFramebuffer:Array.isArray(jt)?$=jt[it]:$=jt,x.copy(L.viewport),b.copy(L.scissor),I=L.scissorTest}else x.copy(C).multiplyScalar(k).floor(),b.copy(Y).multiplyScalar(k).floor(),I=st;if(It.bindFramebuffer(V.FRAMEBUFFER,$)&&rt&&It.drawBuffers(L,$),It.viewport(x),It.scissor(b),It.setScissorTest(I),bt){let Bt=Ht.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,it)}else if(Ct){let Bt=Ht.get(L.texture),Yt=Z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.__webglTexture,it||0,Yt)}R=-1},this.readRenderTargetPixels=function(L,Z,it,rt,$,bt,Ct){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){It.bindFramebuffer(V.FRAMEBUFFER,Ot);try{let Bt=L.texture,Yt=Bt.format,jt=Bt.type;if(!Nt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-rt&&it>=0&&it<=L.height-$&&V.readPixels(Z,it,rt,$,St.convert(Yt),St.convert(jt),bt)}finally{let Bt=y!==null?Ht.get(y).__webglFramebuffer:null;It.bindFramebuffer(V.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(L,Z,it,rt,$,bt,Ct){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ot=Ot[Ct]),Ot){let Bt=L.texture,Yt=Bt.format,jt=Bt.type;if(!Nt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=L.width-rt&&it>=0&&it<=L.height-$){It.bindFramebuffer(V.FRAMEBUFFER,Ot);let Vt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Vt),V.bufferData(V.PIXEL_PACK_BUFFER,bt.byteLength,V.STREAM_READ),V.readPixels(Z,it,rt,$,St.convert(Yt),St.convert(jt),0);let se=y!==null?Ht.get(y).__webglFramebuffer:null;It.bindFramebuffer(V.FRAMEBUFFER,se);let ie=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await lf(V,ie,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Vt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,bt),V.deleteBuffer(Vt),V.deleteSync(ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,Z=null,it=0){L.isTexture!==!0&&(eo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1]);let rt=Math.pow(2,-it),$=Math.floor(L.image.width*rt),bt=Math.floor(L.image.height*rt),Ct=Z!==null?Z.x:0,Ot=Z!==null?Z.y:0;F.setTexture2D(L,0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,Ct,Ot,$,bt),It.unbindTexture()},this.copyTextureToTexture=function(L,Z,it=null,rt=null,$=0){L.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,L=arguments[1],Z=arguments[2],$=arguments[3]||0,it=null);let bt,Ct,Ot,Bt,Yt,jt;it!==null?(bt=it.max.x-it.min.x,Ct=it.max.y-it.min.y,Ot=it.min.x,Bt=it.min.y):(bt=L.image.width,Ct=L.image.height,Ot=0,Bt=0),rt!==null?(Yt=rt.x,jt=rt.y):(Yt=0,jt=0);let Vt=St.convert(Z.format),se=St.convert(Z.type);F.setTexture2D(Z,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let ie=V.getParameter(V.UNPACK_ROW_LENGTH),ge=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ue=V.getParameter(V.UNPACK_SKIP_PIXELS),ce=V.getParameter(V.UNPACK_SKIP_ROWS),Gt=V.getParameter(V.UNPACK_SKIP_IMAGES),Ee=L.isCompressedTexture?L.mipmaps[$]:L.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ot),V.pixelStorei(V.UNPACK_SKIP_ROWS,Bt),L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,$,Yt,jt,bt,Ct,Vt,se,Ee.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,$,Yt,jt,Ee.width,Ee.height,Vt,Ee.data):V.texSubImage2D(V.TEXTURE_2D,$,Yt,jt,bt,Ct,Vt,se,Ee),V.pixelStorei(V.UNPACK_ROW_LENGTH,ie),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ue),V.pixelStorei(V.UNPACK_SKIP_ROWS,ce),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Gt),$===0&&Z.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,it=null,rt=null,$=0){L.isTexture!==!0&&(eo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,rt=arguments[1]||null,L=arguments[2],Z=arguments[3],$=arguments[4]||0);let bt,Ct,Ot,Bt,Yt,jt,Vt,se,ie,ge=L.isCompressedTexture?L.mipmaps[$]:L.image;it!==null?(bt=it.max.x-it.min.x,Ct=it.max.y-it.min.y,Ot=it.max.z-it.min.z,Bt=it.min.x,Yt=it.min.y,jt=it.min.z):(bt=ge.width,Ct=ge.height,Ot=ge.depth,Bt=0,Yt=0,jt=0),rt!==null?(Vt=rt.x,se=rt.y,ie=rt.z):(Vt=0,se=0,ie=0);let Ue=St.convert(Z.format),ce=St.convert(Z.type),Gt;if(Z.isData3DTexture)F.setTexture3D(Z,0),Gt=V.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)F.setTexture2DArray(Z,0),Gt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ee=V.getParameter(V.UNPACK_ROW_LENGTH),qt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),We=V.getParameter(V.UNPACK_SKIP_PIXELS),kn=V.getParameter(V.UNPACK_SKIP_ROWS),Fe=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,ge.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Yt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,jt),L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Gt,$,Vt,se,ie,bt,Ct,Ot,Ue,ce,ge.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Gt,$,Vt,se,ie,bt,Ct,Ot,Ue,ge.data):V.texSubImage3D(Gt,$,Vt,se,ie,bt,Ct,Ot,Ue,ce,ge),V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,We),V.pixelStorei(V.UNPACK_SKIP_ROWS,kn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Fe),$===0&&Z.generateMipmaps&&V.generateMipmap(Gt),It.unbindTexture()},this.initRenderTarget=function(L){Ht.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),It.unbindTexture()},this.resetState=function(){P=0,T=0,y=null,It.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Jl?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===To?"display-p3":"srgb"}};var Cs=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Wi=class extends an{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function r_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends Rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-i;break;case Yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,l=2*i-e;break;case Yc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,m=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,m=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,_=this._weightNext,d=(i-e)/(s-e),v=d*d,u=v*d,f=-p*u+2*p*v-p*d,E=(1+p)*u+(-1.5-2*p)*v+(-.5+p)*d+1,w=(-1-_)*u+(1.5+_)*v+.5*d,M=_*u-_*v;for(let P=0;P!==a;++P)r[P]=f*o[m+P]+E*o[c+P]+w*o[l+P]+M*o[g+P];return r}},Nl=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,m=(i-e)/(s-e),g=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*m;return r}},Fl=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&r_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],m=t[a+1];if(c!==m&&(a!==1||c!==t[0]))if(s)l=!0;else{let g=a*i,p=g-i,_=g+i;for(let d=0;d!==i;++d){let v=e[g+d];if(v!==e[p+d]||v!==e[_+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let g=a*i,p=o*i;for(let _=0;_!==i;++_)e[p+_]=e[g+_]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=_l;var Xi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=no;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Rn{};kl.prototype.ValueTypeName="color";var Ol=class extends Rn{};Ol.prototype.ValueTypeName="number";var Bl=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let m=c+a;c!==m;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends Rn{InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=no;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Rn{};zl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(m){a++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,a),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return l?l(m):m},this.setURLModifier=function(m){return l=m,this},this.addHandler=function(m,g){return c.push(m,g),this},this.removeHandler=function(m){let g=c.indexOf(m);return g!==-1&&c.splice(g,2),this},this.getHandler=function(m){for(let g=0,p=c.length;g<p;g+=2){let _=c[g],d=c[g+1];if(_.global&&(_.lastIndex=0),_.test(m))return d}return null}}},o_=new Hl,Vl=class{constructor(t){this.manager=t!==void 0?t:o_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yo=class extends or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pa=new xe,kh=new J,Oh=new J,vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bh=new xe,$s=new J,Ia=new J,Gl=class extends vo{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),i.position.copy($s),Ia.copy(i.position),Ia.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ia),i.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),Bh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh)}},bo=class extends or{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wl=class extends vo{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ec="\\[\\]\\.:\\/",a_=new RegExp("["+ec+"]","g"),nc="[^"+ec+"]",l_="[^"+ec.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",nc),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),f_=new RegExp("^"+c_+h_+u_+d_+"$"),p_=["material","materials","bones","map"],Xl=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(t){let e=f_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===c){c=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Xl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);var ar=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(He(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wo=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function uu(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,o=0,a=new WeakMap;function l(m,g){let p=Math.min(1.35,devicePixelRatio||1,1024/Math.max(m,g));e=n.width=Math.max(1,Math.round(p*m)),i=n.height=Math.max(1,Math.round(p*g)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function c(m,g){o||(o=requestAnimationFrame(()=>{if(o=0,!s)return;let p=s.data;p.fill(0),r.fill(1/0),m.updateMatrixWorld(!0),g.updateMatrixWorld(!0);let _=new xe().multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);m.traverse(d=>{if(!d.isMesh||!d.userData.zone)return;let v=d.geometry,u=d.material,f=v.attributes.position.array,E=v.index.array,w=v.attributes.color?.array,M=v.attributes.uv?.array,P=new xe().multiplyMatrices(_,d.matrixWorld).elements,T=new Float32Array(f.length),y;if(M&&u.map){let x=u.map.image;a.has(x)||a.set(x,x.getContext("2d").getImageData(0,0,x.width,x.height)),y=a.get(x)}let R=u.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),O=u.userData.flux;for(let x=0;x<f.length;x+=3){let b=f[x],I=f[x+1],z=f[x+2];T[x]=(P[0]*b+P[4]*I+P[8]*z+P[12]+1)*e*.5,T[x+1]=(1-P[1]*b-P[5]*I-P[9]*z-P[13])*i*.5,T[x+2]=(P[2]*b+P[6]*I+P[10]*z+P[14])*g.far*i*g.zoom/(2*(g.top-g.bottom))}for(let x=0;x<E.length;x+=3){let b=3*E[x],I=3*E[x+1],z=3*E[x+2],U=T[b],h=T[b+1],S=T[b+2],k=T[I]-U,N=T[I+1]-h,B=T[I+2]-S,C=T[z]-U,Y=T[z+1]-h,st=T[z+2]-S,nt=k*Y-N*C;if(nt>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(U,T[I],T[z])-.5)),ot=Math.min(e-1,Math.floor(Math.max(U,T[I],T[z])-.5)),ut=Math.max(0,Math.ceil(Math.min(h,T[I+1],T[z+1])-.5)),xt=Math.min(i-1,Math.floor(Math.max(h,T[I+1],T[z+1])-.5));if(X>ot||ut>xt)continue;let yt=N*st-B*Y,Tt=B*C-k*st,kt=Math.sqrt(yt*yt+Tt*Tt+nt*nt),Et=Math.max(0,(-.42*yt-.67*Tt-.6*nt)/kt),At=O?O*(.65-.35*nt/kt):.63+.49*Et,V=R[0]*At,te=R[1]*At,zt=R[2]*At;for(let Nt=ut;Nt<=xt;Nt++)for(let It=X;It<=ot;It++){let Kt=It+.5-U,Ht=Nt+.5-h,F=(Kt*Y-Ht*C)/nt,A=(Ht*k-Kt*N)/nt,j=1-F-A;if(F<-1e-5||A<-1e-5||j<-1e-5)continue;let lt=Nt*e+It,et=S+B*F+st*A;if(et>=r[lt])continue;r[lt]=et;let Q=4*lt;if(w)for(let ft=0;ft<3;ft++)p[Q+ft]=255*Math.sqrt(Math.max(0,At*(j*w[b+ft]+F*w[I+ft]+A*w[z+ft])));else if(y){let ft=2*E[x],dt=2*E[x+1],ht=2*E[x+2],gt=Math.min(y.width-1,Math.max(0,Math.floor(y.width*(M[ft]*j+M[dt]*F+M[ht]*A)))),mt=4*(Math.min(y.height-1,Math.max(0,Math.floor(y.height*(1-M[ft+1]*j-M[dt+1]*F-M[ht+1]*A))))*y.width+gt);for(let Pt=0;Pt<3;Pt++)p[Q+Pt]=At*y.data[mt+Pt]}else p[Q]=V,p[Q+1]=te,p[Q+2]=zt;p[Q+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function m_(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=r*r,a=0;for(let c=0;c<=48;c++)for(let m=0;m<=48;m++){let g=(c/48-.5)*t.h,p=(m/48-.5)*t.w,_=n.kit===2?1/(1+(.25*p*p+(g+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(g+t.h/2)**2:p*p+g*g)/1600):0;if(t.route.runs)_=globalThis.Wind.flux(t.route,p,g,o);else for(let d=1;d<t.route.points.length;d++){let[v,u,f,E]=t.route.points[d],w=t.route.points[d-1],M=Math.hypot(v-w[0],u-w[1],f-w[2]),P=2*t.rt*Math.sin((Math.PI*2*m/48-1.5*Math.PI-E)*.5),T=9+n.tape*.5+f-c/48*t.h,y=o+P*P+T*T;_+=M/(y*Math.sqrt(y))}a=Math.max(a,_),s[m+49*c]=_}let l=.61/Math.max(1e-5,a);return(c,m,g)=>{let p=t.tube?Math.atan2(c,-m)/(2*Math.PI)+.5:c/t.w+.5,_=t.tube?(g-t.zi)/t.h:m/t.h+.5,d=Math.min(48-1e-5,Math.max(0,p*48)),v=Math.min(48-1e-5,Math.max(0,_*48)),u=d|0,f=v|0,E=49*f+u;return d-=u,v-=f,(.39+l*((1-v)*((1-d)*s[E]+d*s[E+1])+v*((1-d)*s[E+49]+d*s[E+49+1])))*n.exposure}}function du(n,t,e,i,s){let r=n.v,o=new Float32Array(r.length),a=s?m_(t,e):null;for(let l=0;l<r.length;l+=3){let c=r[l],m=r[l+1],g=r[l+2],p=e.tube?Math.hypot(c,m)-e.ri-e.bulge((g-e.zi)/e.h):g-e.D,_=n.ink?.[l]||0,d=n.ink?.[l+1]||0,v=n.ink?.[l+2]||0;if(s){let u=Math.max(.2,p-.1*(_+d+v)),f=t.colour?2.16:1.55,E=a(c,m,g)*Math.exp(-f*(u-1)-.132*(_+d+v)),w=Math.max(.003,E),M=fr(_,d,v,w);o.set(M,l)}else{let u=.74+.18*Math.max(0,Math.min(1,(t.hi-p)/(t.hi-t.lo)));o[l]=u*i.r*Math.exp(-.06*_),o[l+1]=u*i.g*Math.exp(-.06*d),o[l+2]=u*i.b*Math.exp(-.06*v)}}if(s&&t.scatter>0){let l=new Float32Array(o.length),c=new Uint16Array(o.length/3),m=n.t;for(let g=0;g<2;g++){l.fill(0),c.fill(0);for(let p=0;p<m.length;p+=3){let _=m[p],d=m[p+1],v=m[p+2];if(!(!e.tube&&(r[3*_+2]<=e.D+.01||r[3*d+2]<=e.D+.01||r[3*v+2]<=e.D+.01))){c[_]+=2,c[d]+=2,c[v]+=2;for(let u=0;u<3;u++){let f=3*_+u,E=3*d+u,w=3*v+u;l[f]+=o[E]+o[w],l[E]+=o[f]+o[w],l[w]+=o[f]+o[E]}}}for(let p=0;p<o.length;p++)c[p/3|0]&&(o[p]+=t.scatter*(l[p]/c[p/3|0]-o[p]))}}return o}var fu={type:"change"},sc={type:"start"},mu={type:"end"},Ao=new sr,pu=new Tn,g_=Math.cos(70*eu.DEG2RAD),De=new J,Qe=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ic=1e-6,Co=class extends wo{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new Cn,this._lastTargetPosition=new J,this._quat=new Cn().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ar,this._sphericalDelta=new ar,this._scale=1,this._panOffset=new J,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new J,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=x_.bind(this),this._onPointerDown=__.bind(this),this._onPointerUp=y_.bind(this),this._onContextMenu=E_.bind(this),this._onMouseWheel=M_.bind(this),this._onKeyDown=w_.bind(this),this._onTouchStart=S_.bind(this),this._onTouchMove=T_.bind(this),this._onMouseDown=v_.bind(this),this._onMouseMove=b_.bind(this),this._interceptControlDown=A_.bind(this),this._interceptControlUp=C_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fu),this.update(),this.state=pe.NONE}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Qe:i>Math.PI&&(i-=Qe),s<-Math.PI?s+=Qe:s>Math.PI&&(s-=Qe),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=De.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new J(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ao.origin.copy(this.object.position),Ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ao.direction))<g_?this.object.lookAt(this.target):(pu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ao.intersectPlane(pu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ic||this._lastTargetPosition.distanceToSquared(this.target)>ic?(this.dispatchEvent(fu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qe/60*this.autoRotateSpeed*t:Qe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function __(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function x_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function y_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mu),this.state=pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function v_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pe.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pe.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(sc)}function b_(n){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function M_(n){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(n.preventDefault(),this.dispatchEvent(sc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(mu))}function w_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function S_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=pe.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pe.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(sc)}function T_(n){switch(this._trackPointer(n),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pe.NONE}}function E_(n){this.enabled!==!1&&n.preventDefault()}function A_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function C_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ro=class extends Cs{constructor(){super();let t=new Gi;t.deleteAttribute("uv");let e=new xi({side:Ve}),i=new xi,s=new bo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new fe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new fe(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new fe(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new fe(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new fe(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let m=new fe(t,i);m.position.set(2.291,-.756,-2.621),m.rotation.set(0,-.286,0),m.scale.set(1.546,1.552,1.496),this.add(m);let g=new fe(t,i);g.position.set(-2.193,-.369,-5.547),g.rotation.set(0,.516,0),g.scale.set(3.875,3.487,2.986),this.add(g);let p=new fe(t,Ls(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let _=new fe(t,Ls(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let d=new fe(t,Ls(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let v=new fe(t,Ls(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let u=new fe(t,Ls(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new fe(t,Ls(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ls(n){let t=new _i;return t.color.setScalar(n),t}var{sin:gn,cos:rc,abs:gu}=Math,R_=0,cr=new Float32Array(65536),oc=1124;for(let n=0;n<65536;n++)oc=Math.imul(oc,1664525)+1013904223>>>0,cr[n]=oc/2147483648-1;function Te(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(cr[s&65535]*(1-n)+cr[s+1&65535]*n)*(1-t)+(cr[s+257&65535]*(1-n)+cr[s+258&65535]*n)*t}var ac=n=>Math.max(0,Math.min(n,1));function _u(n,t){return Te(n*.065,t*.065)+.47*Te(.16*n,.16*t)+.21*Te(n*.36,t*.36)+.1*Te(n*.86,t*.86)+.05*Te(n*1.65,t*1.65)+.03*Te(n*4.9,t*4.9)}function xu(n,t){let e=t+1.39*Te(n/61,t/13)+.52*Te(n/24,t/8)+.22*Te(n/9.6,t/5),i=e+.09*Te(n/6,e/2)+.55*gn(n/26+t*.32),s=Te(n*.039,i*.74),r=Te(n*.12,i*4.8),o=Te(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*gn(n*.025))/2.7,c=a*a+l*l,m=.8*Math.exp(-c)*gn(l*2),g=i*3.47+m*4.6+.43*s+1.7*Te(n*.015,i*.28),p=ac(gn(g)*.5+.5),_=Math.max(0,Te(n*.2,i*6.48)-.32);return .99+.24*Te(n/50,e*.28)+.12*s+.115*r+.065*o+.044*gn(g*4.74)-.19*p**6+.1*gn(g)-.44*_-.17*Math.exp(-c*3)+.09*gn(9*c)*Math.exp(-c)}function yu(n,t,e,i,s){let r=e*.034+i*.021,o=.86+.19*gn(r*1.92)+.14*gn(r*4.32+1.3)+.25*Math.pow(Math.max(0,rc(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,gn(r*3.25)),8),a=.85+.26*rc(2*s+.2)+.27*Math.pow(Math.max(0,rc(4*s-2)),6);return .04+(.076*Te(n*.013,t*9)+.052*Te(n*.19,t*13)+.025*Te(n*.31,t*6))+(R_===1?.37*o+.63*a:o)}function vu(n,t,e){let i=n+.26*t,s=t-.27*n,r=_u(i*.38+12,s*.38+5),o=_u(i,s)*.62+r*.78,a=gu(gn((i+.83*s)*.105+o+Te(n*.027,t*.024+5))),l=gu(gn((i-.56*s)*.144+o*1.6-.41)),c=ac(.65+.6*Te(i*.04,s*.053)),m=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*c,g=ac(.58+.47*Te(i*.026,s*.031+62))*Math.exp(-a*4);return e===0?1+.047*r+.055*o-m-.13*g:1+.16*r+.16*o+4.4*m+.7*g}var Po=n=>n.shape<2&&n.vertical;var hr=(...n)=>new J(...n),P_=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function bu(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new _o({canvas:e,context:s,...i}):uu(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new Cs,a=new Es(-1,1,1,-1,.1,9e3),l=new fi,c=new Co(a,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,o.add(l),s){let b=new As(r),I=new Ro;o.environment=b.fromScene(I,.03).texture,o.environmentIntensity=.46,I.dispose(),b.dispose()}o.add(new yo(16776437,13754592,.91));for(let[b,I,z]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let U=new Mo(z,I);U.position.set(...b),o.add(U)}function m(){let b=document.createElement("canvas");b.width=b.height=256;let I=b.getContext("2d"),z=I.createRadialGradient(128,128,0,128,128,128);for(let[h,S]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])z.addColorStop(h,"rgba(22,39,42,"+S+")");I.fillStyle=z,I.fillRect(0,0,256,256);let U=new fe(new Ts(1,1),new _i({transparent:!0,map:new Wi(b),depthWrite:!1,opacity:.77}));return o.add(U),U.rotation.x=-Math.PI*.5,U}let g=m(),p=0,_,d,v,u,f=null,E="",w=null;function M(){r.render(o,a)}c.addEventListener("change",M);function P(){let b=[_.style,_.marble,d.w,d.h,d.round,sn(_)[0]].join();if(E===b)return f;f?.dispose(),E=b;let I=document.createElement("canvas"),z=I.width=640,U=I.height=640,h=I.getContext("2d"),S=h.createImageData(z,U),k=new re(sn(_)[0]).convertLinearToSRGB().toArray();for(let N=0;N<U;N++)for(let B=0;B<z;B++){let C=4*(B+N*z),Y=d.A*(B/z*2-1),st=d.B*(1-N/U*2),nt=Y,X=st;d.round?(nt=Math.atan2(st,Y)*d.A,X=d.A-Math.hypot(Y,st)):d.A-Math.abs(Y)<d.B-Math.abs(st)?(nt=st,X=d.A-Math.abs(Y)):X=d.B-Math.abs(st);let ot=_.style===3?xu(nt,X):_.style===4?yu(nt,X,Y,st,0):vu(Y,st,_.marble);for(let ut=0;ut<3;ut++)S.data[C+ut]=255*k[ut]*ot;S.data[C+3]=255}return h.putImageData(S,0,0),f=new Wi(I),f.colorSpace=pn,f.anisotropy=4,f}function T(b,I,z,U={}){let h=new ei,S=b.v,k=sn(_);h.setAttribute("position",new ke(S,3)),h.setIndex(new ke(b.t,1)),h.computeVertexNormals();let N;if(I==="picture"){let C=v&&p!==8,Y=du(b,_,d,new re("#ffffff"),C);h.setAttribute("color",new ke(Y,3)),N=new xi({vertexColors:!0,color:C?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:C?.1:.22}),N.userData.flux=C?.15+.085*_.dimmer:0,N.customProgramCacheKey=()=>String(N.userData.flux),C&&(N.onBeforeCompile=st=>{st.fragmentShader=st.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(_.dimmer||10)).toFixed(3)};`)})}else{let C=!d.tea&&_.style>=3&&b.idx===0&&!_.monoView,Y={color:k[b.idx]||8556690,flatShading:I!=="picture",roughness:C&&_.style===4?.36:.57,metalness:C&&_.style===4?.52:.075,...U};if(C){let st=new Float32Array(S.length/3*2);for(let nt=0,X=0;nt<S.length;nt+=3,X+=2)st[X]=.5+.5*S[nt]/d.A,st[X+1]=.5+.5*(I==="foot"&&!d.tube?S[nt+2]-22:S[nt+1])/d.B;h.setAttribute("uv",new ke(st,2)),Y.map=P(),Y.color=16777215}N=new xi(Y)}let B=new fe(h,N);return B.userData={zone:I,name:z},l.add(B),B}function y(b){for(let I of[...l.children])(!b||b(I))&&(l.remove(I),I.geometry.dispose(),I.material.dispose())}function R(b,I,z,U,h,S=!0){_=b,d=be(_),v=U,p=z,u=I,y(),l.rotation.x=d.tube||p===8&&!Po(_)?-Math.PI/2:0,o.environmentIntensity=p===7&&!v||p===8?.19:.46;let k=[null,null,null,["rear","foot","light"],d.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][p];d.tea&&p===4&&(k=["foot"]);for(let B of I.parts)if(!(B.zone==="locks"||k&&!k.includes(B.zone)))for(let C of B.pieces)T(C,B.zone,B.name);if((!k||k.includes("picture"))&&T(Er(_,h,!0).mono,"picture","Lithophane"),p===8&&Po(_))for(let B of I.ribs||[])T(B,"rib",B.name,{color:14982472,metalness:.1});for(let B of I.refs){let C=B.name==="LED tape";if(B.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(p)&&T(B,"guide",B.name,{color:B.c,emissive:B.c,emissiveIntensity:.31});continue}(p===6||p===3||p===4||B.name==="LED tea light"&&p!==7&&p!==8)&&T(B,C?"strip":"kit",B.name,B.name==="LED tea light"?{color:15985366,...v?{emissive:16756294,emissiveIntensity:.035*_.dimmer}:{}}:{color:B.c,...C&&v?{emissive:16756294,emissiveIntensity:.054*_.dimmer}:{}})}if(p===6)for(let B of l.children){let C=B.userData.zone;d.tube?(B.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[C],C==="diffuser"&&(B.position.x=d.A*2.35),C==="picture"&&(B.position.x=d.A*4.64)):(B.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[C],C==="foot"&&(B.position.y=-38))}let N=new ti().setFromObject(l,!0);w={center:N.getCenter(hr()),size:N.getSize(hr())},g.visible=p===9||p===8||p===0||p===1||p===2||p===5,g.position.set(w.center.x,N.min.y-.4,w.center.z),g.scale.set(w.size.x*1.72,w.size.z*1.94,1),S?x():M()}function O(){let b=t.clientWidth,I=t.clientHeight;if(!b||!I||(r.setSize(b,I,!1),!w))return;let{size:z}=w,U=a.position.clone().sub(c.target).normalize(),h=hr().crossVectors(a.up,U).normalize(),S=hr().crossVectors(U,h);function k(B){return Math.abs(B.x)*z.x+Math.abs(B.y)*z.y+Math.abs(B.z)*z.z}let N=Math.max(k(S)/(.86*I),k(h)/(.86*b))*I/2;a.left=-N*b/I,a.right=N*b/I,a.top=N,a.bottom=-N,a.updateProjectionMatrix(),M()}function x(){if(!w)return;a.zoom=1;let b=p===9?d.tube?[.48,.29,1]:[.42,.39,1]:p===8?Po(_)?[1,.58,.9]:[.6,1,.84]:d.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][p]:P_[p];c.target.copy(w.center),a.position.copy(w.center).addScaledVector(hr(...b).normalize(),1200),c.update(),O()}new ResizeObserver(O).observe(t),n("home").onclick=x;for(let[b,I]of[["plus",1.22],["minus",1/1.22]])n(b).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*I)),a.updateProjectionMatrix(),M()};return{show:R,home:x}}function Mu(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),o=i.height=Math.round(t*s),a=i.getContext("2d",{willReadFrequently:!0});if(e){let d=Math.max(r/e.width,o/e.height);a.drawImage(e,(r-d*e.width)/2,(o-d*e.height)/2,d*e.width,d*e.height);let v=a.getImageData(0,0,r,o),u=v.data;for(let f=0;f<u.length;f+=4){let E=u[f]*.21+u[f+1]*.72+u[f+2]*.07;u[f]=u[f+1]=u[f+2]=E}a.putImageData(v,0,0)}else{let u=function(U,h,S,k,N,B=1){a.strokeStyle=N,a.lineWidth=B,a.beginPath(),a.moveTo(U,h),a.lineTo(S,k),a.stroke()},f=function(U,h){a.fillStyle=h,a.beginPath();for(let S of U)a.lineTo(...S);a.closePath(),a.fill()},E=function(U,h,S,k){a.fillStyle=k,a.beginPath(),a.arc(U,h,S,0,Math.PI*2),a.fill()},x=function(U,h,S,k){let N=[[U,h-S]];for(let B of[-1,1]){let C=[];for(let Y=0;Y<16;Y++){let st=(Y+1)/17;C.push([U+S*B*(.015+.108*st)*(.6+.65*v()),h-S*(1-st)],[U+S*B*(.009+.046*st),h-S*(1-st+.022)])}B>0&&C.reverse(),N.push(...C)}f(N,k),u(U,h-S*.47,U,h+1,k,Math.max(1,S*.019))},b=function(U,h,S,k){let N=U.map(([C,Y])=>[C*r,Y*o]),B=[];for(let C=1;C<N.length;C++){let[Y,st]=N[C-1],[nt,X]=N[C];for(let ot=Y;ot<nt;ot+=1.75){let ut=(ot-Y)/(nt-Y),xt=st+(X-st)*ut+o*(.003*Math.sin(.06*ot)+.0025*Math.cos(.102*ot)+.0035*(v()-.5)+.0045*Math.sin(.031*ot))*Math.sin(Math.PI*ut);B.push([ot,xt])}}if(f([...B,[r+2,M],[-2,M]],w(h)),S)for(let[C,Y]of B){let st=Math.sin(C*.025)*.018+.019,nt=(st+v()*.026)*o,X=nt*(.55+.6*Math.sin(C*.033));Y<M-.13*o&&f([[C-1,Y],[C+2,Y],[C+X,Y+nt]],"rgba(255,255,255,"+(.4*v()+.16)+")")}if(k)for(let[C,Y]of B)v()<.7&&x(C,Y+5,k*o*(.17+.83*v()**2),w(h))};var c=u,m=f,g=E,p=x,_=b;let d=18042,v=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,w=U=>"rgb("+U+","+U+","+U+")",M=.673*o,P=r*.634,T=.3*o,y=.184*Math.min(r,o),R=a.createLinearGradient(0,0,0,M);for(let[U,h]of[[0,131],[.32,213],[.74,251],[1,185]])R.addColorStop(U,w(h));a.fillStyle=R,a.fillRect(0,0,r,o);let O=a.createRadialGradient(P,T,y*.92,P,T,2.1*y);O.addColorStop(0,"#fff7"),O.addColorStop(1,"#fff0"),a.fillStyle=O,a.fillRect(0,0,r,o),E(P,T,y,"white");for(let U=0;U<96;U++){let h=v()*r,S=v()*.22*o;E(h,S,.4+v()*1.6,"#ffffffaa")}for(let U=0;U<16;U++){let h=v()*r-.1*r,S=(.06+.34*v())*o,k=r*(.06+v()*.36);f([[h,S],[h+k*.55,S-o*.0035],[h+k,S+2],[h+k*.38,S+3]],"#ffffff4a")}for(let U=0;U<6;U++){let h=r*(.18+U*.041),S=o*(.205-.028*Math.sin(U*1.25)-U*.008),k=(.007+v()*.006)*r;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(h-k,S-.55*k),a.quadraticCurveTo(h-.2*k,S-.4*k,h,S),a.quadraticCurveTo(h+.3*k,S-.55*k,h+k,S-.45*k),a.stroke()}b([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),b([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),b([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),b([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),b([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),b([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let I=document.createElement("canvas");I.width=r,I.height=o,I.getContext("2d").drawImage(i,0,0);for(let U=Math.floor(M);U<o;U+=2){let h=U-M,S=h/(o-M);a.drawImage(I,0,M-h*.86,r,2,(v()-.5)*S*28,U,r,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*S)+")",a.fillRect(0,U,r,2);for(let N=0;N<7;N++){let B=v()*r;u(B,U,B+v()*r*.14,U,"#ffffff42",1+v())}let k=(.11+.42*S)*r*v()**2;u(P-k*.5+(v()-.5)*r*.08,U,P+k*.47,U,"#ffffffaa",v()*2)}for(let U of[0,1]){let h=U*r,S=U?-1:1,k=U?.94:.87;f([[h,o*k],[h+S*r*.42,o],[h,o]],"#292929");for(let N=0;N<74;N++){let B=v()**2*.42;x(h+S*B*r,o*(k+(1-k)*B/.42)+.026*o,(.1+.36*v()**3)*o*(1-B/.42),w(26+Math.round(v()*22)))}}let z=a.createLinearGradient(0,o*.8,0,o);z.addColorStop(0,"#12121200"),z.addColorStop(1,"#12121299"),a.fillStyle=z,a.fillRect(0,.8*o,r,o*.2)}let l=new Wi(i);return l.anisotropy=4,l.colorSpace=Un,l}function wu(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(D,W)=>'<button class="secondary" id="'+D+'">'+W+"</button>",o=(D,W)=>'<button class="primary full" id="'+D+'">'+W+"</button>";function a(){let D=Ko(h),W=D.optimum.toFixed(2),H=h.pitch===D.optimum,tt=D.mb>=1e3?(D.mb/1e3).toFixed(2)+" GB":D.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(D.heavy?"warn":"")+'"><div class="between"><b>'+D.level+"</b>"+(H?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+W+" mm</button>")+"</div><p>"+W+" mm is suggested for this nozzle and picture type. "+(D.ratio>1.01?D.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(D.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+q("Dense surface STL",tt)+q("Working memory scale",D.mem>=1e3?(D.mem/1e3).toFixed(2)+" GB":D.mem+" MB")+at("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(C.tea?In:Ji)+"</p></div>";function c(){let D=Ws(h),W=e.filter(Boolean).length;return K("Assembly checklist","Exploded \u2197","explode")+at("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+W*10+'%"></div></div>'+q("Completed",W+" / 10")+'<div class="buildlist">'+D.map(([H,tt,pt],Ft)=>'<div class="step '+(i===Ft?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+Ft+'" aria-label="Complete '+H+'" '+(e[Ft]?"checked":"")+'><button data-step="'+Ft+'"><span>'+String(Ft+1).padStart(2,"0")+"</span> "+H+"</button></div>"+(i===Ft?"<p>"+pt+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+Lt(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+Hs(h).map(([,H,tt,pt])=>"<p><b>"+H+" \xD7 "+tt+"</b><br>"+pt+"</p>").join("")+"</details>"+q("Lighting",globalThis.Wind.label(C.route))+l()}function m(D,W,H=!0){clearTimeout(kt);let tt=d("task");tt.hidden=!1,d("job").textContent=D,d("bar").value=W,d("percentage").textContent=W+"%",d("cancel").hidden=!H,W===100&&(kt=setTimeout(()=>tt.hidden=!0,2500))}function g(D,W){It(D,W),m("Download ready \xB7 "+(W.size>999999?(W.size/1e6).toFixed(2)+" MB":Math.ceil(W.size/1e3)+" KB"),100,!1)}let p=()=>new Promise(D=>requestAnimationFrame(()=>setTimeout(D,0)));async function _(D){if(yt)return;let W=yt={terminate(){}};dt(),m("Preparing download",10);try{if(await p(),yt!==W)return;let H=nn[h.shape],tt,pt=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(D){case"getParts":tt=[H+"_Parts.csv",pt?pt.table(Ar(h)):Ar(h),"text/csv;charset=utf-8"];break;case"getManual":tt=[H+"_Build_Guide.html",pt?pt.page(ta(h,Vs(h),e)):ta(h,Vs(h),e),"text/html;charset=utf-8"];break;case"notes2":tt=[H+"_Assembly.txt",pt?pt.doc(Vs(h)):Vs(h),"text/plain;charset=utf-8"];break}if(m("Preparing "+tt[0],85),await p(),yt!==W)return;gt(),g(tt[0],new Blob([tt[1]],{type:tt[2]}))}catch(H){gt(),Nt(H.message)}}let d=D=>n.getElementById(D),v=d("panel"),u=(D,W,H)=>Math.max(W,Math.min(D,H)),f=D=>D?" selected":"",E=D=>D?' class="active" aria-pressed="true"':' aria-pressed="false"',w=D=>JSON.parse(JSON.stringify(D)),M=()=>w(On),P=!1,T=LumaPhoto.session,y=T.photos,R=T.active;function O(){if(h.photoEdits?.[R]){for(let D of te)h.photoEdits[R][D]=h[D];T.edits[R]=LumaPhoto.fromDIY(h.photoEdits[R])}T.active=R,T.layout=h.photoLayout}function x(){h.photoEdits?.[R]&&Object.assign(h,h.photoEdits[R])}function b(){y=T.photos,R=Math.min(T.active,Math.max(0,y.length-1)),h.photoLayout=T.layout,h.photoEdits=T.edits.map(LumaPhoto.toDIY),y.length&&(st=y[R].img,nt=y[R].src,P=!1,x())}function I(){!y.length||!C||(LumaPhoto.adapt(C.lightWidth,C.lightHeight),h.photoLayout=T.layout,h.photoEdits=T.edits.map(LumaPhoto.toDIY),R=Math.min(T.active,y.length-1),st=y[R].img,nt=y[R].src,x())}function z(){return LumaPhoto.layoutControls(y.length,h.photoLayout,R)}function U(D){if(y.length){if(D==="clear"){LumaPhoto.clearSession(),y=T.photos,R=0,h.photoEdits=[],P=!1,nt="",We(),oe(),ft();return}if(O(),D==="remove")y.splice(R,1),T.edits.splice(R,1),R=Math.min(R,y.length-1);else{let W=R+(D==="earlier"?-1:1);if(W<0||W>=y.length)return;[y[W],y[R]]=[y[R],y[W]],[T.edits[W],T.edits[R]]=[T.edits[R],T.edits[W]],R=W}T.active=R,y.length?(h.photoEdits=T.edits.map(LumaPhoto.toDIY),st=y[R].img,nt=y[R].src,x()):(LumaPhoto.clearSession(),R=0,nt="",We()),oe(),ft()}}let h=M(),S=0,k=0,N=!0,B=null,C,Y,st,nt="",X={},ot="",ut=!1,xt,yt,Tt,kt,Et=0;try{Y=bu(d)}catch(D){d("alert").textContent="The 3D preview could not start in this browser. File exports still work.",d("alert").hidden=!1,console.warn(D)}let At={...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,D])=>D.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},V={photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},te=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],zt=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function Nt(D,W=!1){d("toast").hidden=!D,d("toast").firstElementChild.textContent=D,d("cancel").hidden=!W,W||setTimeout(()=>d("toast").hidden=!0,4700)}function It(D,W){let H=document.createElement("a");H.href=URL.createObjectURL(W),H.download=D,document.body.appendChild(H),H.click(),H.remove(),setTimeout(()=>URL.revokeObjectURL(H.href),9e4)}function Kt(){if(ut||!B?.parts?.length)return null;let D=[1/0,1/0,1/0],W=[-1/0,-1/0,-1/0];for(let H of B.parts)for(let{v:tt,t:pt}of H.pieces){let Ft=0;for(let Wt of pt)Wt>=Ft&&(Ft=Wt+1);let Ut=tt.length/Ft;for(let Wt=0;Wt<Ft;Wt++)for(let $t=0;$t<3;$t++){let Me=tt[Wt*Ut+$t];Me<D[$t]&&(D[$t]=Me),Me>W[$t]&&(W[$t]=Me)}}return W.map((H,tt)=>H-D[tt])}let Ht=()=>({p:h,d:C,size:Kt(),housing:Pt(),busy:!!yt,problem:!ut&&!!(ot||B?.issues?.length)}),F=t?()=>t(Ht()):Bo(Ht,It);function A(){h=uc(h),h.manualCut&&(h.cut=Oe(h.customCut)),h.compact||(h.cluster=!1),h.shape>=2&&(h.band=Math.max(5,h.band)),h.shape>=2&&(h.vertical=!0),h.colour&&(h.brace=!1),h.pitch=Math.max(.06,h.pitch),h.colour&&(h.lo=Math.max(h.lo,h.shape>=2?1.5:1),h.edge=Math.max(h.edge,h.lo),h.hi=Math.max(h.lo+.4,h.hi)),h.hi=Math.max(h.hi,h.lo+.25),C=be(h),k=Ho(k,!!C.tea,C.tube)}function j(D){I();let W=et(D),H;do H=W.next();while(!H.done);return H.value}let lt=new Image;lt.onload=()=>{let D=lt.naturalWidth/3,W=lt.naturalHeight/3;for(let[H,tt,pt,Ft]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Ut=document.createElement("canvas");Ut.width=Math.round(Ft*D)-10,Ut.height=Math.round(W)-10,Ut.getContext("2d").drawImage(lt,5+tt*D,5+pt*W,Ut.width,Ut.height,0,0,Ut.width,Ut.height),X[H]=Ut}!nt&&B&&ft()},lt.src="data:image/webp;base64,LUMA_ART_WEBP";function*et(D){let{m:W,n:H}=h.colour?zn(h,D):Ln(h,D),tt=W+1,pt=H+1,Ft=h.colour?new Uint8Array(3*tt*pt):null;if(!nt){let ae=String(h.shape);X[ae]||(X[ae]=Mu(...[[109,153],[165,165],[545,156],[545,156]][h.shape],null).image),st=X[ae]}let Ut=document.createElement("canvas"),Wt=new Uint8Array(tt*pt),$t=D&&S===1&&d("thumb"),Me,he=D?tt:Math.min(tt,4096),tn=D?pt:Math.min(pt,1024);for(let ae=0;ae<pt;ae+=tn)for(let we=0;we<tt;we+=he){let Se=Ut.width=Math.min(tt-we,he),en=Ut.height=Math.min(pt-ae,tn),Ae=Ut.getContext("2d",{willReadFrequently:!0});Ae.fillStyle="white",Ae.fillRect(0,0,tt,pt),y.length>1?LumaPhoto.compose(Ae,y.map(Ke=>Ke.img),h.photoEdits,tt,pt,h.photoLayout,!1,we,ae):(Ae.save(),Ae.translate(-we,-ae),LumaPhoto.draw(Ae,st,tt,pt,{zoom:h.zoom,x:h.dx,y:h.dy,rotation:h.rotation,mirror:h.mirror}),Ae.restore()),Me=Ae.getImageData(0,0,Se,en);let hn=Me.data;for(let Ke=0,wi=0;wi<en;wi++)for(let Uo=0,$i=(ae+wi)*tt+we;Uo<Se;Uo++,Ke+=4,$i++){let ii=y.length>1?h.photoEdits[LumaPhoto.slotAt(y.length,h.photoLayout,(we+Uo)/tt,(ae+wi)/pt)]:h,xn=(.2126*hn[Ke]+.7152*hn[Ke+1]+.0722*hn[Ke+2])/255;if(xn=u(.5+(xn-.5)*ii.contrast+ii.brightness,0,1)**(1/ii.gamma),ii.invert&&(xn=1-xn),Wt[$i]=Math.round(255*xn),Ft){let Su=$i/(tt*pt)<.47,lc=Su?[.53,.81,1]:[.24,.7,.69],Tu=u(1.7*xn-.45,0,1);for(let Pn=0;Pn<3;Pn++){let Si=nt?hn[Ke+Pn]/255:xn*(lc[Pn]+(1-lc[Pn])*Tu);if(!nt&&xn>.69){let cc=u((xn-.69)/.12,0,1);Si=Si*(1-cc)+cc*(xn*[1,.88,.67][Pn]+(xn-.69)*[0,.25,.49][Pn])}nt&&(Si=u(.5+(Si-.5)*ii.contrast+ii.brightness,0,1)**(1/ii.gamma),ii.invert&&(Si=1-Si)),Ft[3*$i+Pn]=Math.round(u(Si,0,1)*255),hn[Ke+Pn]=Ft[3*$i+Pn]}}else $t&&(hn[Ke]=hn[Ke+1]=hn[Ke+2]=Wt[$i])}D||(yield(ae*tt+en*(we+Se))/(pt*tt))}if($t){let ae=y.length||1,we=LumaPhoto.slots(ae,h.photoLayout)[R]||LumaPhoto.slots(1)[0];$t.width=Math.round(tt*we.w),$t.height=Math.round(pt*we.h);let Se=$t.getContext("2d");Se.putImageData(Me,-Math.round(we.x*tt),-Math.round(we.y*pt));let en=v.querySelector("[data-photo-overview]");if(en){en.width=tt,en.height=pt,en.style.cssText="width:100%;max-height:260px;object-fit:contain";let cn=en.getContext("2d");cn.putImageData(Me,0,0),C.circle&&(cn.globalCompositeOperation="destination-in",cn.beginPath(),cn.arc(tt/2,pt/2,tt/2,0,2*dn),cn.fill(),cn.globalCompositeOperation="source-over"),LumaPhoto.outlineSelection(cn,tt,pt,ae,h.photoLayout,R)}C.circle&&ae===1&&(Se.globalCompositeOperation="destination-in",Se.beginPath(),Se.arc(tt/2,pt/2,tt/2,0,2*dn),Se.fill());let Ae=h.colour?1:h.band*tt/C.lightWidth;Se.globalCompositeOperation="source-over",Se.strokeStyle="#e6be78",Se.lineWidth=1.6,C.circle&&ae===1?(Se.beginPath(),Se.arc(tt/2,pt/2,tt/2-Ae,0,2*dn),Se.stroke()):ae===1&&Se.strokeRect(C.tube?-4:Ae,Ae,C.tube?$t.width+8:tt-2*Ae,pt-2*Ae)}return{w:tt,h:pt,p:Wt,rgb:Ft}}let Q=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function ft(D=!1){if(!B||ut||ot){S===1&&j(!0);return}let W=j(!0);try{Y?.show(h,B,k,N,W,D)}catch(H){console.error(H),Nt("Preview failed. "+H.message)}}function dt(){F(),d("save").disabled=!!yt,d("panel").inert=!!yt,d("tabs").inert=!!yt;for(let H of["reset","load","printFiles","guide","check"])d(H).disabled=!!yt;let D=ot||B?.issues?.join(" \xB7 "),W=C.cutError;d("status").className="status "+(ut?"wait":D||W?"error":""),d("sceneWait").hidden=!ut,d("status").querySelector("span").textContent=ut?"Checking part fit\u2026":D?"Check the layout before printing":W?"Review the light fit":B.checks+" fit checks \xB7 No overlaps found";for(let H of n.querySelectorAll("[data-dl]"))H.disabled=!!yt||P&&["stl","3mf","picture","photo3mf","proof"].includes(H.dataset.dl)||!!W&&["3mf","frame","stl"].includes(H.dataset.dl)||(ut||!!D)&&!["test","picture"].includes(H.dataset.dl);d("checks")&&(d("checks").textContent=ut?"Rebuilding geometry\u2026":D||W||B.parts.length+1+" printable parts. "+B.checks+" pair checks passed. "+(C.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function ht(){clearTimeout(Et),xt?.terminate(),ut=!0,ot="",dt(),Et=setTimeout(()=>{let D=xt=new Worker(Q);function W(H){xt===D&&(D.terminate(),xt=null,ut=!1,ot=H.error||"",B=H.data||null,ot?Nt(ot):ft(!0),dt(),F())}D.onmessage=H=>W(H.data),D.onerror=H=>W({error:H.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),D.postMessage({kind:"show",p:h})},95)}function gt(){yt?.terminate(),yt=null,d("task").hidden=!0,dt()}async function ct(D){if(yt)return;let W=yt=new Worker(Q);dt(),m(D==="save"?"Collecting settings":"Preparing export",2),W.onmessage=({data:H})=>{if(yt===W){if(H.status){m(H.status,H.progress);return}gt(),H.error?Nt(H.error):g(H.name,H.file)}},W.onerror=H=>{yt===W&&(gt(),Nt(H.message||"Export failed. Try a coarser image spacing."))};try{if(await p(),yt!==W)return;if(D==="save"){O(),W.postMessage({kind:D,p:h,photo:nt,photos:y.map(tt=>tt.src),checks:e,waitingForPhoto:P});return}let H=null;if(!["test","frame","standmf","stand"].includes(D)&&!(D==="3mf"&&h.colour)){let tt=et(!1);for(;;){let pt=tt.next();if(pt.done){H=pt.value;break}if(m("Sampling image",Math.round(3+9*pt.value)),await p(),yt!==W)return}}W.postMessage({p:h,img:H,kind:D,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},H?[H.p.buffer,...H.rgb?[H.rgb.buffer]:[]]:[])}catch(H){yt===W&&(gt(),Nt(H.message))}}function mt(){d("return").hidden=k===0,d("light").hidden=![0,1,4,6,7].includes(k),d("views").innerHTML=zo(!!C.tea,C.tube).map(([H,tt])=>'<button data-mode="'+H+'"'+E(k===H)+">"+tt+"</button>").join(""),d("tabs").innerHTML=_r.map(([H,tt])=>'<button data-tab="'+H+'" aria-pressed="'+(S===H)+'"'+E(S===H)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[_r.findIndex(([pt])=>pt===H)][0])+"<span>"+tt+"</span></button>").join(""),d("eyebrow").textContent="0"+(h.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER","SPHERE"][h.shape],d("family").textContent=nn[h.shape]+"  \xB7  "+un[h.style],d("light").setAttribute("aria-pressed",String(N)),d("light").lastElementChild.textContent=N?"Lamp on":"Lamp off";let D=Pt(),W=[["Assembled lamp",C.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",C.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],h.fastener?["Five recessed M3 screws",C.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",C.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(C.route)+" \xB7 "+globalThis.Wind.details(C.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(C.route)+(h.kit?" \xB7 Check the plug and cable bend before fixing the disc.":C.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(C.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",C.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",N?"Simulated backlight through the relief and "+(h.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",C.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":h.colour&&!h.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":h.vertical?h.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(C.tube?vn:yn)[h.stand]+(C.tube?" base":" stand"),me()+" Drag to rotate. Select Lamp to return."]][k];C.tea&&k!==7&&k!==8&&(W=[k===9?"LED tea-light "+(C.tube?"base":"stand"):h.frame?"Open-frame picture":"Frameless picture",(h.frame?"The open frame sits in its matching tea-light stand.":C.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+C.route.name+". "+In]),d("viewTitle").textContent=W[0],d("caption").textContent=W[1],d("metric").textContent=C.tea?Dt()+" mm":k===9?"Fits "+D+" mm":(k>=7?Dt():D)+" mm"}function Pt(){return(C.round?"\xD8 ":"")+[2*C.A,...C.round?[]:[2*C.B],C.tube?C.zt+3.75:C.F].map(Oe).join(" \xD7 ")}function Dt(){return(C.round?"\xD8 ":"")+C.w+(C.circle?"":" \xD7 "+C.h)}let wt=(D,W,H)=>'<button data-key="'+D+'" data-val="'+W+'"'+E(h[D]===W)+">"+H+"</button>",Xt=(D,W,H=tt=>tt)=>'<div class="segment">'+W.map(tt=>wt(D,tt,H(tt))).join("")+"</div>";function St(D,W,H="mm"){let[tt,pt,Ft]=At[D];return D==="band"&&C.tube&&(tt=5),"<label>"+W+'<div class="num"><input type="number" id="'+D+'" min="'+tt+'" max="'+pt+'" step="'+Ft+'" value="'+h[D]+'"><span>'+H+"</span></div></label>"}let Lt=(...D)=>'<div class="two">'+D.join("")+"</div>",G=(D,W)=>'<label class="field"><span>'+W+'</span><input type="range" id="'+D+'" min="'+At[D][0]+'" max="'+At[D][1]+'" step="'+At[D][2]+'" value="'+h[D]+'"><output id="o'+D+'">'+h[D]+"</output></label>",Mt=(D,W,H,tt=pt=>pt)=>'<label class="field">'+H+'<select id="'+D+'">'+W.map(pt=>'<option value="'+pt+'"'+f(h[D]===pt)+">"+tt(pt)+"</option>").join("")+"</select></label>",q=(D,W)=>'<div class="result"><span>'+D+"</span><b>"+W+"</b></div>",K=(D,W,H)=>'<div class="between"><h3>'+D+"</h3>"+(W?'<button class="link" id="'+H+'">'+W+"</button>":"")+"</div>",at=D=>'<p class="note">'+D+"</p>",vt=(D,W,H=!1)=>'<button class="full '+(H?"primary":"secondary")+'" data-dl="'+D+'">'+W+" \u2193</button>",Zt=(D,W)=>'<label class="checkline"><input type="checkbox" id="'+D+'" '+(h[D]?"checked":"")+">"+W+"</label>";function le(){let D=Ti(h);return D.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':D.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function me(){return h.stand===11?C.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+Oe(C.circle?1.3*C.A:1.97*C.A)+" mm wide \xD7 "+Oe(Math.max(C.F+10,(C.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":h.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][h.stand-8]+" Check balance at the chosen dimensions.":(C.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[h.stand]}function Jt(){let D=C.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return D.push(...C.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(W,H)=>"M"+(7+H*6)+" 9q"+(H<4?5:-5)+" 9 0 17h3q"+(H<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((W,H)=>"M"+(5+5*H)+" 27v-"+W+"h3v"+W+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),D.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),D.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+D.map((W,H)=>wt("stand",H,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+W+'"/></svg>'+(C.tube?vn:yn)[H])).join("")+"</div>"}function Re(){return globalThis.LumaSettings.colourControls(h,{heading:D=>K(D,"Reset","resetColour"),segments:(D,W)=>Xt(D,W.map(([,H])=>H),H=>W.find(([,tt])=>tt===H)[0]),range:(D,W)=>D==="pitch"?Mt(D,V.pitch,W,H=>H.toFixed(2)+" mm"):G(D,W),checkbox:Zt,note:at,proof:'<div class="box"><b>Try all three on one strip</b>'+vt("proof","Colour test strip \xB7 3MF")+"</div>"})}function $e(){return K("Choose picture type","Reference settings","preset")+'<div class="segment">'+wt("colour",0,"Monochrome")+wt("colour",1,"Full colour")+"</div>"+(h.colour&&(C.tube||h.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(h.colour?Re():at(C.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function ni(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+G("exposure","Intensity")+G("scatter","Scattering")+at("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function _n(){return K("Picture setup","Print view \u2197","bed")+(C.tube?at("Upright on the bottom ring. Check brim and seam placement.")+(h.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):h.colour&&!h.vertical?at("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):Xt("vertical",[!0,!1],D=>D?"Vertical":"Flat")+(h.vertical?Zt("brace","Include four removable braces")+at("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function Ge(){return K("File size")+Xt("compact",[!0,!1],D=>D?"Compact":"Original")+at(h.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(h.colour&&h.compact?Zt("cluster","Group colour dots for smaller files")+at(h.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function vi(){return globalThis.LumaSettings.slicer==="stl"&&!h.colour?"":vt("photo3mf",h.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function ln(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function oe(D=!1){I();let W=D?0:v.scrollTop,H=D?[]:[...v.querySelectorAll("details[open] summary")].map(Ut=>Ut.textContent);mt();let tt=Ln(h,!1),pt=sn(h),Ft="";if(S===0){let Ut=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>'];Ft=(t?"":K("Lamp shape")+'<div class="cards">'+nn.map((Wt,$t)=>wt("shape",$t,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+Ut[$t]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+Wt+"<small>"+["Rectangle","Circle","Cylinder","Sphere"][$t]+"</small>")).join("")+"</div><hr>")+K("Lithophane size",C.round?"":h.lock?"Unlock ratio":"Lock ratio","lock")+(C.tube?Lt(St("diam","Edge diameter"),St("tall","Height")):C.circle?'<div class="two">'+St("d","Diameter")+"<div>"+at("The image crops to a circle.")+"</div></div>":Lt(St("w","Width"),St("h","Height")))+(C.cutError?'<div class="box warn">'+C.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+at("80\u2013350 mm per picture dimension."+(C.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(C.tea?q("Frame",h.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):q("Housing, no stand",Pt()+" mm"))+q("Picture edge",h.edge+" mm")+(C.tube?q("Wrap length",Oe(C.lightWidth)+" mm"):"")+"</div>"+le()+(C.tea?"":L())+K("Lighting","Change lighting \u2197","cutEdit")+at(globalThis.Wind.label(C.route))+K("Stand","Edit stand \u2197","standSettings")+at(C.tea?C.tube?"LED tea-light ring base":"LED tea-light stand":(C.tube?vn:yn)[h.stand])+"<hr>"+K("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(nt?"Add photos":"Add your own photo")+"</button>"+(C.tea?"":"<details><summary>Light and cable fit</summary>"+$()+"</details>")}else if(S===1)Ft=K("Picture",nt||P?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(P?"Choose original photo":nt?"Add photos":"Upload a photo")+"</button>"+z()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+$e()+ni()+at((C.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(h.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+bi(tt)+"<hr>"+K("Crop","Reset crop","resetCrop")+G("zoom","Zoom")+G("dx","Horizontal")+G("dy","Vertical")+Xt("rotation",V.rotation,Ut=>Ut+"\xB0")+'<div class="two">'+["mirror","invert"].map((Ut,Wt)=>'<button data-key="'+Ut+'" data-val="'+!h[Ut]+'"'+E(h[Ut])+">"+["Mirror","Invert tones"][Wt]+"</button>").join("")+"</div>"+K("Image tones")+(h.colour?G("blend","Colour dither")+at("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+G("brightness","Brightness")+G("contrast","Contrast")+G("gamma","Gamma")+"<hr>"+K("Thickness and border")+Lt(St("lo","Lightest"),St("hi","Darkest"))+Lt(St("edge","Edge thickness"),St("band","Flat border"))+at(C.tea&&h.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":C.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+_n(),Ft+='<button id="review" class="primary full">Review print files \u2192</button>';else if(S===6)Ft=K("Stand",k===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(C.tea?'<div class="box"><b>'+(C.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(h.frame?"The stand seat follows the selected open frame.":C.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+at("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':Jt()+Do()+at(me()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(S===2&&C.tea){let Ut=h.matchBase?0:h.standInk;Ft=K(h.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...h.frame?[0]:[],Ut,3])].map(Wt=>'<label><input id="col'+Wt+'" type="color" value="'+h.cols[Wt]+'">'+(Wt===3?"Picture":Wt===0&&h.frame?Ut===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+at("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+at("Use translucent white for the picture.")}else if(S===2){let Ut=h.style===1?h.pin:h.style===2?h.tide:1,Wt=["","","","wood","metal","marble"][h.style],$t=[h.cols[0],"linear-gradient(0deg,"+h.cols[0]+" 40%,"+h.cols[1]+" 40% 53%,"+h.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+h.cols[0]+" 42%,"+h.cols[1]+" 44% 64%,"+(h.tide>2?h.cols[2]:h.cols[0])+" 66% 80%,"+h.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],Me=he=>'<div class="grid">'+he.map(tn=>wt("style",tn,'<i style="background:'+$t[tn]+'"></i>'+un[tn])).join("")+"</div>";Ft=K("Colour patterns")+Me([0,1,2])+K("Material finishes")+Me([3,4,5])+"<hr>",Ut>1&&(Ft+=K("Frame colours")+Xt(h.style===1?"pin":"tide",[2,3,4],he=>he+" colours")+at(Ut===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),Wt&&(Ft+=K(un[h.style]+" texture")+Xt("grain",[0,1,2],he=>dr[h.style-3][he])+Mt("texture",[.65,1,1.35],"Cut depth",he=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(he)])+Zt("smoothBack","Smooth rear face \xB7 faster slicing")+(C.tube?Zt("smoothCap","Smooth cap face \xB7 faster slicing"):"")+at(C.tube?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":h.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+K(un[h.style]+" finish")+Xt(Wt,[0,1,2],he=>Ns[h.style-3][he][0])+Zt("monoView","Use a single custom filament colour")+at("Custom colour turns off the simulated material and keeps the printed relief.")),Wt||(Ft+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+zt.map(([he],tn)=>'<option value="'+tn+'">'+he+"</option>").join("")+"</select></label>"),Ft+='<div class="colors">'+[0,1,2,3].filter(he=>he===3||(!Wt||h.monoView)&&he<Ut).map(he=>'<label><input id="col'+he+'" type="color" value="'+h.cols[he]+'">'+["Body","Accent","Outer band",Ut===4?"Light + stripe":"Light parts"][he]+"</label>").join("")+"</div>"+at("Use translucent white for the picture and diffuser.")+Zt("matchBase","Match stand to frame")+(h.matchBase?"":Mt("standInk",[1,2,3],"Stand filament",he=>"Slot "+(he+1)+" \xB7 "+h.cols[he])+(h.standInk>=Ut&&h.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+h.standInk+'" value="'+h.cols[h.standInk]+'"></label>':"")+at("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+q("Distinct filaments",new Set(pt).size+" of 4")+q("Frame finish",un[h.style])+"</div>"}else S===4?Ft=$():S===3&&s?Ft=ln()+c():Ft=ln()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+K("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+a()+((C.tube||h.vertical)&&h.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+K(h.colour?C.tube||h.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+_n()+Ge()+le()+vi()+(globalThis.LumaSettings.slicer==="stl"?"":vt("3mf",Ti(h).large?"Individual 3MFs \xB7 ZIP":C.tea?h.frame?"Frame + stand"+(h.colour?"":" + picture")+" 3MF":h.colour?"Stand 3MF":"Stand + picture 3MF":h.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0)+(h.colour||C.tea?"":vt("frame",Ti(h).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF")))+vt("stl","Complete STL kit + guide",globalThis.LumaSettings.slicer==="stl")+(C.tea?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':Lt('<button class="secondary" data-dl="picture">Picture STL \u2193</button>','<button class="secondary" data-dl="test">Fit test \u2193</button>'))+(!C.tea&&h.style>=3?at(C.tube?"If slicing is slow, use Finish to smooth the cap or rear face.":h.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(Qo(h)?at("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Jo(h)?at("The Simple stand uses automatic "+(C.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+K("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':Lt('<button class="secondary" data-dl="standmf">Stand 3MF \u2193</button>','<button class="secondary" data-dl="stand">Stand STL \u2193</button>'))+at("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(Ti(h).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(h.colour?at("Selected colour profile \xB7 "+Fs[h.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(C.tube||h.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+at(C.tea&&h.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":C.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+bi(tt)+"<hr>"+$()+"<hr>"+K("Assembly notes")+at(C.tea?(h.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+In:h.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';P&&[0,1,3].includes(S)&&(Ft='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(S===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+Ft),S===2&&(Ft=K("Frame")+Xt("frame",[!0,!1],Ut=>Ut?"Frame":"Frameless")+at(h.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+Ft),v.innerHTML=Ft+globalThis.LumaSettings.stepNav(_r,S);for(let Ut of v.querySelectorAll("details"))H.includes(Ut.querySelector("summary")?.textContent)&&(Ut.open=!0);v.scrollTop=W,Ds(),S===1&&(j(!0),ji()),(B||ut||ot)&&dt()}function ji(){let D=d("thumb");D&&LumaPhoto.bind(D,()=>({zoom:h.zoom,xOffset:h.dx,yOffset:h.dy}),W=>{h.photoEdits?.[R]&&(h.photoEdits[R].auto=!1),W.x!==void 0&&(h.dx=u(W.x,-1,1)),W.y!==void 0&&(h.dy=u(W.y,-1,1)),W.zoom!==void 0&&(h.zoom=u(W.zoom,.05,5)),O();for(let H of["zoom","dx","dy"])d(H)&&(d(H).value=h[H]),d("o"+H)&&(d("o"+H).textContent=h[H].toFixed(2));ft()})}function Ds(){let D=d("sourceNote");if(!D)return;let W=Ln(h);if(!nt){D.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let H=h.rotation%180!==0?st.height:st.width,tt=h.rotation%180!==0?st.width:st.height,pt=Math.max(W.m/H,W.n/tt)*h.zoom;D.classList.toggle("short",pt>1.003),D.textContent="Photo after crop \xB7 "+Math.round(W.m/pt)+" \xD7 "+Math.round(W.n/pt)+" px. "+(pt>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function bi(D){let W=V.pitch,H=Ut=>Ut.toFixed(2)+" mm"+(Ut===.06?" \xB7 Finest":Ut===.08?" \xB7 Very fine":Ut===.1?" \xB7 Fine":h.colour&&Ut===.22?" \xB7 Reference":""),tt=D.m*D.n,pt=h.colour?zn(h):null,Ft=pt?Tr(h,pt)[0]*pt.u/pt.m:0;return K("Image resolution")+Xt("nozzle",[.4,.2],Ut=>Ut.toFixed(1)+" mm nozzle")+Mt("pitch",W,"Sample spacing",H)+'<div class="box hdBox"><div class="result"><span>'+(h.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+D.m+" \xD7 "+D.n+"</span></div>"+q("Image samples",(tt/1e6).toFixed(2)+" million")+(pt?q("Colour patch","\u2248 "+Ft.toFixed(2)+" mm"):"")+q("Effective spacing","\u2248 "+D.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(h.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(S===1?a():"")+at("0.06 mm is the finest image spacing. Layer height is separate."+(h.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(tt>35e5?" Large files can take several minutes to build and slice.":""))+(h.nozzle===.2?Zt("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(h.nozzle!==.2||!h.x1?at("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Us(){return'<div class="segment">'+[0,1,2].map(D=>h.frame===!1&&D<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][D]+"</button>":wt("kit",D,["USB strip","USB puck","LED tea light"][D])).join("")+"</div>"}function ur(){return K("Lighting")+Us()+'<div class="box warn"><b>'+(h.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+In+"</p></div>"+at(h.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(C.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+K("LED tea lights")+Xt("teaCount",[0,1,2,3,4],D=>D||"Auto")+at(C.cutError||C.tea.count+" LED tea light"+(C.tea.count===1?"":"s")+" \xB7 "+C.tea.max+(C.tea.max===1?" fits":" fit")+" by width."+(C.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(C.tube?St("teaD","LED diameter"):Lt(St("teaD","LED diameter"),St("teaGap","Rear spacing")))+at("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(C.w,C.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+G("dimmer","Preview brightness")}function Io(){let D=new Map;return'<label class="field">Cut interval<select id="cut">'+V.cut.map(W=>'<option value="'+W+'"'+f(!h.manualCut&&h.cut===W)+">"+W+" mm</option>").join("")+'<option value="custom"'+f(h.manualCut)+">Custom</option></select></label>"+(h.manualCut?St("customCut","Distance between cut marks")+at("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+C.route.capacity+" mm."):"")+(C.cutError?'<div class="box warn">'+C.cutError+"</div>":"")}function Lo(){return C.route.sparse||!h.kit&&!C.tube&&Math.max(C.w,C.h)>2.8*C.route.outer?at("The edges may look dim. Check illumination before printing the final picture."):""}function Do(){return h.stand<8||h.stand===11?"":'<div class="box">'+(C.tube?G("baseWidth","Foot spread \xB7 %"):G("baseWidth","Width \xB7 %")+G("baseDepth","Foot depth \xB7 mm"))+(h.stand===8?"":G("baseRise","Stand height \xB7 mm")+G("stem","Stem thickness \xB7 mm")+G("lean","Lean \xB7 %")+(h.stand===9?G("branch","Branch spread \xB7 %"):""))+"</div>"}function L(){return K("Back attachment")+at("M3 screws \xB7 required for LED-lit frames")+at("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function Z(){if(C.tube)return"";let D=globalThis.Wind,W=C.route;return K("LED layout")+Mt("routing",V.routing,"Route",H=>D.layouts[H])+at("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(h.routing===0||h.routing>=3?Mt("axis",V.axis,"Direction",H=>["Auto","Vertical","Horizontal"][H])+St("spacing","Target row spacing"):"")+St("margin","Edge clearance")+(h.routing===4?K("Electrical connection")+Xt("join",[0,1],H=>H?"Solderless":"Solder wires")+at("Unplug and check polarity. "+D.alt)+(h.join?Lt(St("plugW","Connector width"),St("plugL","Connector length"))+St("plugH","Connector height"):"")+Mt("wireHold",V.wireHold,"Wire retention",H=>D.wireNames[H])+St("wireD","One insulated wire \xD8"):"")+(h.routing===4||h.mounts?St("slack","Print clearance"):"")+(W.error?at(W.error):'<div class="box"><b>'+D.label(W)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-C.A,-C.B,2*C.A,2*C.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+D.diagram(W,C.tape)+'<path d="M0 '+-W.lead.at(-1)[1]+"V"+C.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+D.details(W)+"</div>")}function it(){return K("Strip mounting")+Mt("mounts",C.tube?[1,0]:[1,2,3,0],"Retention",D=>globalThis.Wind.mountNames[D])+(h.mounts?G("clipStep","Clip spacing \xB7 mm")+G("clipLift","Height above strip \xB7 mm")+G("grip","Edge grip \xB7 mm")+at("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):at("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function rt(){return!C.tube&&h.routing===4?"":K("Turn count")+Xt("turnCount",[0,h.turnCount||3],D=>D?"Choose count":"Auto count")+(h.turnCount?St("turnCount","Selected turns",""):"")+at("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function $(){return C.tea?ur():K("USB lighting","See inside \u2197","inside")+Us()+at("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(h.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+G("dimmer","Preview brightness")+St("fit","Fit per side")+Mt("gap",V.gap,"Light gap",D=>D+" mm"):'<div class="box"><b>'+Ci(C.tube)+"</b>"+globalThis.Wind.supplies(C.tube).map(([D,W,H])=>'<p><a class="link" href="'+D+'" target="_blank" rel="noopener noreferrer">'+W+" \u2197</a><br>"+H+"</p>").join("")+"</div>"+G("dimmer","Preview level \xB7 1\u201310")+at("The slider simulates the light. Use the inline dimmer on the actual strip.")+Lo()+Lt(St(C.tube?"tape":"flatW","Strip width"),St(C.tube?"ledH":"flatH","Mounted height"))+St("fit","Fit per side")+Io()+Mt("gap",V.gap,"Minimum light gap",D=>D+" mm")+Lt(St("length","Available strip"),St("bend","Min. bend radius"))+Z()+rt()+it()+vt("test","Print a small fit test")+'<div class="box">'+q(C.route.joins?.length?"Total cut length":"One continuous piece",C.cutError?"Check fit":C.total+" mm")+q("Full intervals",Math.round(C.total/h.cut))+q("Mounts",C.route.clips.length)+q("Turns",C.route.turns)+q("Pitch",C.route.pitch+" mm")+q("Unused",Oe(h.length-C.total)+" mm")+(C.tube?"":q("Actual clearance to diffuser",Oe(C.dz-2.1-C.thick)+" mm"))+"</div>"+at(globalThis.Wind.caution+" "+globalThis.Wind.note)+at(C.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(h,C.route)))}function bt(D,W){if(D==="turnCount"&&(W=Math.round(W)),(D==="w"||D==="h")&&h.lock){let H=D==="w"?"h":"w",tt=h[H]/h[D],pt=u(W*tt,At[H][0],At[H][1]);h[H]=Math.round(10*pt)/10,W=Math.round(pt/tt*10)/10}if(!(D==="kit"&&W<2&&h.frame===!1)){if(h[D]=W,te.includes(D)&&(h.photoEdits?.[R]&&(h.photoEdits[R].auto=!1),O()),D==="frame"&&W===!1&&(h.kit=2),D==="nozzle"&&h.pitch!==.06&&(h.pitch=h.colour?W===.2?.1:.2:W===.2?.12:.2),D==="colour"&&(h.nozzle=.2,h.x1=!0,h.hi=W?2.5:3.2,h.lo=1,h.edge=h.hi,h.pitch=Math.min(h.pitch,W?.1:.12),h.vertical=h.shape>=2||!W,h.brace=!W,k!==7&&(k=0),N=!0),D==="style"&&(h.grain=0),D==="shape"&&(O(),T.active=R),D==="shape"&&W>=2&&h.mounts>1&&(h.mounts=1),D==="routing"&&(k=3),D==="shape"&&W<2&&h.band===5&&(h.band=2),D==="shape"&&h.colour&&(h.lo=1),(D==="wood"||D==="metal"||D==="marble")&&(h.monoView=!1),(D==="shape"||D==="stand"||D==="style")&&(k=k===9?9:0),(D==="shape"||D==="style")&&(N=!0),D==="dimmer"){h.dimmer=Math.round(W),N=!0,mt(),ft();return}[...te,"pitch","nozzle","lock","x1"].includes(D)||(e.fill(!1),i=-1),A(),oe(),[...te,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock"].includes(D)?ft():ht()}}let Ct=null,Ot=1,Bt=null,Yt=null,jt=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function Vt(D){if(!Bt)return;let{m:W,n:H,rgba:tt,doses:pt,round:Ft}=Bt,Ut=+d("layer").value,Wt=Ut-3;for(let ae of["layer","layerNumber","layerLegend"])d(ae).hidden=!D;for(let[ae,we]of[["whole",!D],["layerMode",D]])d(ae).setAttribute("aria-pressed",String(we)),d(ae).classList.toggle("active",we);d("inspectTitle").textContent=(D?"Material map":"Backlit detail")+" \xB7 "+W+" \xD7 "+H,d("layerNumber").textContent="Layer "+Ut+" \xB7 top Z "+(Ut*.1).toFixed(2)+" mm",d("inspectNote").textContent=D?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let $t=ie.getContext("2d");if(!D){$t.putImageData(new ImageData(tt,W,H),0,0);return}Yt||(Yt=$t.createImageData(W,H));let Me=Yt.data,he=[0,0,0,0];for(let ae=0;ae<H;ae++){let we=Ft?((Math.abs(ae+.5-H/2)+.5)*2/H)**2:0;for(let Se=0;Se<W;Se++){let en=3*(ae*W+Se),Ae=4*((H-ae-1)*W+Se);if(!tt[Ae+3])continue;let cn=0;if(Wt>=0&&Wt<7&&(!Ft||((Math.abs(Se+.5-W/2)+.5)*2/W)**2+we<=1)){let Ke=pt[en],wi=Ke+pt[en+1];cn=Wt<Ke?1:Wt<wi?2:Wt<wi+pt[en+2]?3:0}he[cn]++;let hn=jt[cn];Me[Ae]=hn[0],Me[Ae+1]=hn[1],Me[Ae+2]=hn[2],Me[Ae+3]=255}}let tn=he.reduce((ae,we)=>ae+we,0);d("inspectNote").textContent="Before slicing \xB7 "+he.map((ae,we)=>["White","Cyan","Magenta","Yellow"][we]+" "+(100*ae/tn).toFixed(1)+"%").join(" \xB7 ")+". "+(Ut<=2?"White foundation.":Ut<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),$t.putImageData(Yt,0,0)}d("layer").oninput=()=>Vt(!0),d("whole").onclick=()=>Vt(!1),d("layerMode").onclick=()=>Vt(!0);let se=d("detailArea"),ie=d("detailCanvas"),ge=d("inspect");function Ue(D,W=!1){let H=se,tt=ie,pt=W?.5:(H.scrollLeft+H.clientWidth/2)/Math.max(H.clientWidth,tt.offsetWidth),Ft=W?.5:(H.scrollTop+H.clientHeight/2)/Math.max(H.clientHeight,tt.offsetHeight);Ot=D;let Ut=D||Math.min((H.clientWidth-16)/tt.width,(H.clientHeight-16)/tt.height,1);tt.style.width=tt.width*Ut+"px",tt.style.height=tt.height*Ut+"px",tt.style.imageRendering=D===2?"pixelated":"auto",H.scrollLeft=pt*tt.offsetWidth-H.clientWidth/2,H.scrollTop=Ft*tt.offsetHeight-H.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Wt,$t)=>{d(Wt).classList.toggle("active",D===$t),d(Wt).setAttribute("aria-pressed",String(D===$t))})}function ce(){if(!h.colour)return;let D=Ct=new Worker(Q);ie.style.display="none",d("detailStatus").hidden=!1,d("detailStatus").textContent="Building full-resolution preview\u2026",d("inspectTitle").textContent="Backlit detail",se.setAttribute("aria-busy","true"),d("layer").value="3",d("whole").disabled=d("layerMode").disabled=!0;for(let H of["layer","layerNumber","layerLegend"])d(H).hidden=!0;ge.showModal(),Ot=1;function W(H){if(D!==Ct)return;if(D.terminate(),Ct=null,se.setAttribute("aria-busy","false"),H.error){d("detailStatus").textContent=H.error;return}d("detailStatus").hidden=!0,ie.style.display="block";let{m:tt,n:pt,rgba:Ft}=H;ie.width=tt,ie.height=pt,Bt={...H,round:C.circle},d("whole").disabled=d("layerMode").disabled=!1,Vt(!1),Ue(Ot,!0)}D.onmessage=H=>W(H.data),D.onerror=H=>W({error:H.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(Ct===D)try{let H=et(!1);for(;;){let tt=H.next();if(tt.done){let pt=tt.value;d("detailStatus").textContent="Simulating the backlight\u2026",D.postMessage({kind:"inspect",p:h,img:pt},[pt.p.buffer,pt.rgb.buffer]);break}if(d("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*tt.value)+"%",await p(),Ct!==D)return}}catch(H){W({error:H.message})}},0))}ge.addEventListener("close",()=>{Ct?.terminate(),Ct=null,Bt=Yt=null,ie.width=ie.height=1});let Gt=null;ie.onpointerdown=D=>{D.pointerType!=="touch"&&(ie.setPointerCapture(D.pointerId),Gt=[D.clientX+se.scrollLeft,D.clientY+se.scrollTop])},ie.onpointermove=D=>{Gt&&(se.scrollLeft=Gt[0]-D.clientX,se.scrollTop=Gt[1]-D.clientY)},ie.onlostpointercapture=()=>Gt=null;let Ee=!0;function qt(D,W){k===0&&D!==0&&(Ee=N),D===7&&(N=W===!0),D===0&&k!==0&&(N=Ee),k=Ho(D,!!C.tea,C.tube),mt(),ft(!0)}n.addEventListener("keydown",D=>{D.key==="Escape"&&!n.querySelector("dialog[open]")&&k!==0&&qt(0)});function We(){for(let D of te)h[D]=On[D]}function kn(D){return new Promise((W,H)=>{let tt=new FileReader;tt.onload=()=>W(tt.result),tt.onerror=H,tt.readAsDataURL(D)})}function Fe(D){return new Promise((W,H)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(D)){H(Error("Please use PNG, JPG or WebP."));return}let tt=new Image;tt.onload=()=>W(tt),tt.onerror=()=>H(Error("Could not decode the picture.")),tt.src=D})}async function Mi(D,W,H){if(D)try{if(W){let tt=Array.isArray(D)?D:[D],pt=P?[]:y,Ft=pt.length;LumaPhoto.checkCount(Ft+tt.length),O();let Ut=[];for(let he of tt){let tn=await kn(he),ae=await Fe(tn);Ut.push({src:tn,img:ae})}let Wt=P,$t=Wt&&h.photoEdits?.length?h.photoEdits.map(LumaPhoto.fromDIY):T.edits.slice(0,pt.length);y.splice(0,y.length,...pt,...Ut),T.photos=y,R=Ft,T.active=R,st=y[R].img,nt=y[R].src;let Me=()=>LumaPhoto.fromDIY({auto:!0});T.edits=Wt&&$t.length===y.length?$t:[...$t.slice(0,Ft),...Ut.map(Me)],h.photoEdits=T.edits.map(LumaPhoto.toDIY),h.photoLayout=T.layout,x(),e.fill(!1),i=-1,P=!1,S=1,k=0,N=!0,oe(!0),ft(!0)}else{let tt=JSON.parse(await D.text());if(tt.luma!==1||!tt.settings)throw Error("Choose a Luma design JSON file.");let pt=M();for(let[Wt,$t]of Object.entries(tt.settings))Object.hasOwn(At,Wt)&&Number.isFinite($t)&&(pt[Wt]=u(Wt==="dimmer"||Wt==="turnCount"?Math.round($t):$t,At[Wt][0],At[Wt][1])),Object.hasOwn(V,Wt)&&V[Wt].includes($t)&&(pt[Wt]=$t),Wt==="pitch"&&typeof $t=="number"&&$t<.06&&(pt[Wt]=.06),typeof On[Wt]=="boolean"&&typeof $t=="boolean"&&(pt[Wt]=$t),Wt==="cols"&&Array.isArray($t)&&$t.length===4&&$t.every(Me=>typeof Me=="string"&&/^#[a-f0-9]{6}$/i.test(Me))&&(pt.cols=$t);if(Object.hasOwn(tt.settings,"routing")||(pt.routing=1),pt.shape>=2&&pt.mounts>1&&(pt.mounts=1),Object.hasOwn(tt.settings,"frame")||(pt.frame=pt.kit!==2),Object.hasOwn(tt.settings,"fastener")||(pt.fastener=1),tt.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let Ft=tt.purpose==="quote";if(H&&!Ft)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");pt.photoEdits=LumaPhoto.readEdits(tt.settings.photoEdits);let Ut=Ft?H?await kn(H):"":tt.photo||"";if(LumaPhoto.clearSession(),y=T.photos,R=0,!Ft&&Array.isArray(tt.photos)&&tt.photos.length){LumaPhoto.checkCount(tt.photos.length);for(let Wt of tt.photos)y.push({src:Wt,img:await Fe(Wt)});st=y[0].img}else Ut&&(st=await Fe(Ut),y.push({src:Ut,img:st}));T.photos=y,T.layout=pt.photoLayout??0,T.layoutAuto=!1,T.edits=y.length?pt.photoEdits.length===y.length?pt.photoEdits.map(LumaPhoto.fromDIY):y.map(()=>LumaPhoto.fromDIY({auto:!0})):[],y.length&&pt.photoEdits.length!==y.length&&(pt.photoEdits=y.map(()=>Object.fromEntries(te.map(Wt=>[Wt,pt[Wt]])))),P=Ft&&!Ut,e=Array.from({length:10},(Wt,$t)=>!Ft&&tt.version>=13&&tt.checks?.[$t]===!0),i=-1,nt=y[0]?.src||Ut,h=pt,h.photoEdits=T.edits.map(LumaPhoto.toDIY),h.photoLayout=T.layout,x(),S=Ft?1:0,k=0,N=!0,A(),oe(!0),ht()}}catch(tt){Nt(tt.message)}}d("photo").onchange=D=>{Mi(Array.from(D.target.files),!0),D.target.value=""},d("project").onchange=D=>{let W=Array.from(D.target.files);D.target.value="";let H=W.filter(tt=>/\.json$/i.test(tt.name)||tt.type==="application/json");if(H.length!==1||W.length>2){Nt("Select one design JSON and optionally its original photo.");return}Mi(H[0],!1,W.find(tt=>tt!==H[0]))};let ye=0;v.addEventListener("input",D=>{let W=D.target,H=W.id;if(W.type==="range")h[H]=+W.value,te.includes(H)&&(h.photoEdits?.[R]&&(h.photoEdits[R].auto=!1),O()),d("o"+H).textContent=W.value,H==="zoom"&&Ds(),H==="dimmer"&&(N=!0,[0,1,7].includes(k)?mt():qt(1));else if(W.type==="color")h.cols[+H[3]]=W.value;else return;cancelAnimationFrame(ye),ye=requestAnimationFrame(()=>ft())}),v.addEventListener("change",D=>{let W=D.target,H=W.id;if(W.type==="range"&&["grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(H)){let tt=W.closest("details")?.open;bt(H,+W.value),tt&&d(H)?.closest("details")&&(d(H).closest("details").open=!0);return}if(W.dataset.check!==void 0){e[+W.dataset.check]=W.checked,oe();return}if(W.type==="checkbox"){bt(H,W.checked);return}if(W.type==="number"){let[tt,pt]=At[H],Ft=W.valueAsNumber;if(!Number.isFinite(Ft)){W.value=h[H];return}if(H==="customCut"&&(Ft<tt||Ft>pt)){W.value=h[H],Nt("Enter a cut interval from 0.01 to 350 mm.");return}let Ut=u(Oe(Ft),tt,pt);H==="customCut"&&Ft!==Ut?Nt("Cut interval rounded to "+Ut+" mm."):Ut!==Ft&&Nt("Allowed range is "+tt+"\u2013"+pt+" mm."),bt(H,Ut)}else if(W.type==="select-one"){if(H==="cut"){h.manualCut=W.value==="custom",bt("cut",h.manualCut?h.customCut:+W.value),h.manualCut&&(d("customCut").focus(),d("customCut").select());return}H==="palette"?+W.value>=0&&(h.cols=zt[+W.value].slice(1),oe(),ft()):bt(H,+W.value)}else W.type==="color"&&oe()}),n.addEventListener("click",D=>{let W=D.target.closest("button");if(!W||W.disabled)return;let H=W.dataset;if(H.photoLayout!==void 0){h.photoLayout=+H.photoLayout,T.layout=h.photoLayout,T.layoutAuto=!1,oe(),ft();return}if(H.photoAction){U(H.photoAction);return}if(H.photoIndex!==void 0){O(),R=+H.photoIndex,T.active=R,st=y[R].img,nt=y[R].src,x(),oe(),ft();return}if(!(H.key==="colour"&&+H.val===h.colour)){if(H.key)return bt(H.key,H.val==="true"?!0:H.val==="false"?!1:+H.val);if(H.tab!==void 0){S=+H.tab,S===6?qt(9):S===4?qt(4):S===3&&s?qt(i<0?6:Ws(h)[i][1]):(S===2||S===1&&k!==7)&&qt(0),oe(!0);return}if(H.step!==void 0){i=i===+H.step?-1:+H.step,qt(i<0?6:Ws(h)[i][1]),oe();return}if(["getParts","getManual"].includes(W.id))return _(W.id);if(H.mode!==void 0){qt(+H.mode===k?0:+H.mode),d("isolate")&&(d("isolate").textContent=k===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(H.slicer){globalThis.LumaSettings.setSlicer(H.slicer),oe(!0);return}if(H.dl)return ct(H.dl);switch(W.id){case"printDownloads":s=!1,oe(!0);break;case"printAssembly":s=!0,oe(!0);break;case"resetColour":Object.assign(h,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),oe(),ft();break;case"explode":qt(6);break;case"recommend":bt("pitch",Ko(h).optimum);break;case"isolate":qt(k===9?0:9),oe();break;case"cutEdit":S=4,qt(4),oe(!0);break;case"standSettings":S=6,qt(9),oe(!0);break;case"standFinish":S=2,qt(9),oe(!0);break;case"reset":LumaPhoto.clearSession(),y=T.photos,R=0,P=!1,e.fill(!1),i=-1,h=M(),nt="",k=0,N=!0,S=0,A(),oe(!0),ht();break;case"fitWholePhoto":case"fillShapePhoto":let tt=LumaPhoto.slots(y.length||1,h.photoLayout)[R]||LumaPhoto.slots(1)[0];h.photoEdits?.[R]&&(h.photoEdits[R].auto=!1),h.zoom=W.id==="fillShapePhoto"?1:LumaPhoto.fit(st,C.lightWidth*tt.w,C.lightHeight*tt.h,h.rotation),h.dx=h.dy=0,O(),oe(),ft();break;case"inspectBtn":ce();break;case"closeImage":ge.close();break;case"fitImage":Ue(0);break;case"actualSize":Ue(1);break;case"twiceSize":Ue(2);break;case"load":d("project").click();break;case"save":ct("save");break;case"sample":LumaPhoto.clearSession(),y=T.photos,R=0,h.photoEdits=[],P=!1,nt&&(nt=""),We(),oe(),ft();break;case"resetCrop":h.photoEdits?.[R]&&(h.photoEdits[R].auto=!1);for(let pt of["zoom","rotation","dx","dy","mirror"])h[pt]=On[pt];O(),oe(),ft();break;case"edit":S=1,oe(!0),qt(0);break;case"review":case"printFiles":case"check":S=3,s=!1,oe(!0),d("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":d("photo").click();break;case"lock":bt("lock",!h.lock);break;case"inside":qt(3);break;case"strips":qt(4);break;case"seeRelief":qt(7);break;case"bed":qt(8);break;case"return":qt(0);break;case"litPhoto":qt(7,!0);break;case"preset":h.shape||(h.w=108,h.h=144),h.band=C.tube?5:2,Object.assign(h,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),h.ink=1,h.blend=.78,h.nozzle=.2,h.x1=!0,h.lo=1,h.hi=h.edge=h.colour?2.5:3.2,h.pitch=h.colour?.22:.12,h.vertical=h.brace=!h.colour,A(),oe(),ht();break;case"light":N=!N,mt(),ft();break;case"guide":case"showGuide":S=3,s=!0,i=-1,qt(6),oe(!0);break;case"close":d("manual").close();break;case"notes":case"notes2":_("notes2");break;case"cancel":gt(),Nt("Cancelled");break}}});for(let D of n.querySelectorAll("header .action"))D.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return A(),oe(),ht(),{load:Mi,syncPhotos:()=>{b(),A(),oe(!0),ft(!0)},photos:()=>y.map(D=>D.src),saved:()=>JSON.stringify({luma:1,version:14,settings:h,photos:y.map(D=>D.src),photo:nt,checks:e}),action:D=>d(D).click(),family:D=>bt("shape",D),state:Ht,photo:()=>{if(!nt)return"";if(y.length<2)return nt;let D=document.createElement("canvas");D.width=1200,D.height=Math.round(1200*C.lightHeight/C.lightWidth);let W=D.getContext("2d");return W.fillStyle="white",W.fillRect(0,0,D.width,D.height),LumaPhoto.compose(W,y.map(H=>H.img),h.photoEdits,D.width,D.height,h.photoLayout),D.toDataURL("image/png")}}}document.getElementById("diy-source")?globalThis.lumaTools={mount:wu,orderUI:Bo,designFile:ks,colourSample:Bc}:wu(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
