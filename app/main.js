"use strict";(()=>{(()=>{let n=(h,x,u)=>Math.max(x,Math.min(h,u));function t(h,x,u,d,{zoom:M=1,x:v=0,y:b=0,rotation:P=0}={}){let S=P%180!==0,E=S?x:h,N=S?h:x,H=Math.max(u/E,d/N)*Math.max(.05,M);return{scale:H,cx:u*(.5+v),cy:d*(.5+b),width:h*H,height:x*H}}function e(h,x,u,d,M={},v=null){let b=v?.w||x.naturalWidth||x.width,P=v?.h||x.naturalHeight||x.height,S=t(b,P,u,d,M);return h.save(),h.translate(S.cx,S.cy),h.rotate((M.rotation||0)*Math.PI/180),h.scale(M.mirror?-S.scale:S.scale,S.scale),v?h.drawImage(x,v.x,v.y,b,P,-b/2,-P/2,b,P):h.drawImage(x,-b/2,-P/2),h.restore(),S}function i(h,x,u,d=0){let M=d%180!==0,v=h.naturalWidth||h.width,b=h.naturalHeight||h.height,P=M?b:v,S=M?v:b;return n(Math.min(x/P,u/S)/Math.max(x/P,u/S),.05,5)}function s(h,x,u){if(h.__lumaCropBound)return;h.__lumaCropBound=!0,h.style.touchAction="none",h.tabIndex=0;let d,M=()=>{let v=h.getBoundingClientRect(),b=Math.min(v.width/h.width,v.height/h.height);return{w:h.width*b,h:h.height*b}};h.onpointerdown=v=>{h.setPointerCapture(v.pointerId),d={x:v.clientX,y:v.clientY,...x()}},h.onpointermove=v=>{if(!d)return;let b=M();u({x:n(d.xOffset+(v.clientX-d.x)/b.w,-1,1),y:n(d.yOffset+(v.clientY-d.y)/b.h,-1,1)})},h.onpointerup=h.onpointercancel=h.onlostpointercapture=()=>d=null,h.onwheel=v=>{v.preventDefault(),u({zoom:n(x().zoom*Math.exp(-v.deltaY*.0015),.05,5)})},h.onkeydown=v=>{let b=x(),P={ArrowLeft:{x:b.xOffset-.02},ArrowRight:{x:b.xOffset+.02},ArrowUp:{y:b.yOffset-.02},ArrowDown:{y:b.yOffset+.02},"+":{zoom:b.zoom+.05},"-":{zoom:b.zoom-.05}}[v.key];P&&(v.preventDefault(),u(P))}}function r(h){if(!Number.isInteger(h)||h<1||h>4)throw Error("Choose up to four photos.");return h}function o(h){return[0,1,2].includes(h)?h:0}function a(h,x=0){return r(h),x=o(x),Array.from({length:h},(u,d)=>x===1?{x:0,y:d/h,w:1,h:1/h}:x===2&&h>2?{x:d===2&&h===3?0:d%2/2,y:Math.floor(d/2)/2,w:d===2&&h===3?1:.5,h:.5}:{x:d/h,y:0,w:1/h,h:1})}function l(h,x,u,d){u=n(u,0,1-Number.EPSILON),d=n(d,0,1-Number.EPSILON);let M=a(h,x);return Math.max(0,M.findIndex(v=>u>=v.x&&u<v.x+v.w&&d>=v.y&&d<v.y+v.h))}function c(h,x,u,d,M,v=0,b=!1,P=0,S=0){let E=a(x.length,v);return E.forEach((N,H)=>{let y=u[H]||{},w=N.x*d-P,g=N.y*M-S,F=N.w*d,D=N.h*M;h.save(),h.beginPath(),h.rect(w,g,F,D),h.clip(),h.translate(w,g),e(h,x[H],F,D,{zoom:y.zoom,x:b?(y.offset||0)/100:y.dx,y:b?(y.vertical||0)/100:y.dy,rotation:y.rotation,mirror:y.mirror}),h.restore()}),E}function p(h,x,u,d="segment"){return h?'<p>Combine up to four different photos on one shape. Select a photo to adjust its own crop.</p><div class="'+d+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:h},(M,v)=>'<button style="min-width:0;white-space:normal" class="'+(v===u?"active":"")+'" data-photo-index="'+v+'" aria-pressed="'+(v===u)+'">Photo '+(v+1)+"</button>").join("")+'</div><div class="'+d+'" style="flex-wrap:wrap"><button style="flex:1 1 100%;white-space:normal" data-photo-action="remove">Remove selected photo</button><button style="flex:1 1 100%;white-space:normal" data-photo-action="earlier" '+(u===0?"disabled":"")+'>Move photo earlier</button><button style="flex:1 1 100%;white-space:normal" data-photo-action="later" '+(u===h-1?"disabled":"")+">Move photo later</button></div>"+(h>1?'<h3>Photo layout</h3><div class="'+d+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((M,v)=>'<button style="min-width:0;white-space:normal" class="'+(v===o(x)?"active":"")+'" data-photo-layout="'+v+'" aria-pressed="'+(v===o(x))+'">'+M+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function m(h,x,u,d,M,v){let b=a(d,M)[v];h.save(),h.strokeStyle="#c78024",h.lineWidth=Math.max(2,x/180),h.strokeRect(b.x*x+1,b.y*u+1,b.w*x-2,b.h*u-2),h.restore()}let f="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function _(h,x=!1){if(h===void 0)return[];if(!Array.isArray(h)||h.length>4)throw Error("Invalid photo crops.");return h.map(u=>{let d={};for(let[M,v,b,P]of x?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let S=u[M]??P;if(!Number.isFinite(S)||S<v||S>b)throw Error("Invalid photo crops.");d[M]=S}return d.rotation=[0,90,180,270].includes(u.rotation)?u.rotation:0,d.mirror=u.mirror===!0,d.invert=u.invert===!0,d})}globalThis.LumaPhoto={placement:t,draw:e,fit:i,bind:s,warning:f,readEdits:_,checkCount:r,readLayout:o,slots:a,slotAt:l,compose:c,layoutControls:p,outlineSelection:m,wrapWidth:h=>globalThis.LumaGallerySurface.wrapWidth(h),outline:h=>globalThis.LumaGallerySurface.outline(h)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=R=>Math.round(R*100)/100,e=(R,C,T)=>{let O=k=>.5*(k*Math.hypot(k,T)+T*T*Math.asinh(k/T));return(O(C)-O(R))/T};function i(R){let{radius:C,core:T,height:O,tape:k,cut:V,bend:q,cy:rt=0,mounts:lt=1,clipStep:X=40,clear:it=5.25,turnCount:pt,sx:St=1,sy:Rt=1}=R,yt=T!=null,Lt=pt,Tt=yt?T:q+k/2+1,Nt=k+(lt?yt?5:it:3),G=yt?(O-k)/Lt:(C-Tt)/Lt,se=ht=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:yt,error:ht});if(!Number.isInteger(Lt)||Lt<1||Lt>30)return se("Choose a whole turn count from 1 to 30.");if(T!=null&&T<q||G<Nt)return se("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let zt=Math.max(256,256*Lt),Wt=ht=>Array.from({length:zt+1},(xt,ct)=>{let ft=ct/zt,Et=-Math.PI/2+n*Lt*(yt?ft:ft-1),_t=yt?Tt:Tt+Lt*ht*ft;return[St*_t*Math.cos(Et),rt+Rt*_t*Math.sin(Et),yt?Lt*ht*ft:0,Et,yt?Et:Et-Math.atan2(ht/n,_t)]}),Ut=ht=>ht.slice(1).reduce((xt,ct,ft)=>xt+Math.hypot(...ct.slice(0,3).map((Et,_t)=>Et-ht[ft][_t])),0),$t=Math.min(1e4,R.length),Ht=Ut(Wt(Nt)),U=Ut(Wt(G)),A=t(Math.floor((Math.min($t,U)+1e-7)/V)*V);if(!Number.isFinite(A)||A<Ht-1e-4)return se("Selected turns need at least "+Math.ceil(Ht/V)*V+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let Z=Nt,st=G;for(let ht=0;ht<38;ht++){let xt=(Z+st)/2;Ut(Wt(xt))<A?Z=xt:st=xt}let et=(Z+st)/2,tt=Wt(et),mt=[],dt=Math.min(13,A/6);if(lt){let ht=Math.max(2,Math.ceil(A/X)),xt=1,ct=0;for(let ft=0;ft<ht;ft++){let Et=dt+ft*(A-2*dt)/(ht-1);for(;xt<tt.length-1&&ct+Math.hypot(...tt[xt].slice(0,3).map((At,z)=>At-tt[xt-1][z]))<Et;)ct+=Math.hypot(...tt[xt].slice(0,3).map((At,z)=>At-tt[xt-1][z])),xt++;let _t=tt[xt-1],bt=tt[xt],Ft=Math.hypot(...bt.slice(0,3).map((At,z)=>At-_t[z])),Ot=(Et-ct)/Ft;mt.push([_t[0]+Ot*(bt[0]-_t[0]),_t[1]+Ot*(bt[1]-_t[1]),_t[4]+Ot*(bt[4]-_t[4]),_t[2]+Ot*(bt[2]-_t[2])])}}return{points:tt,clips:mt,tower:yt,total:A,capacity:Math.floor(U),turns:Lt,pitch:t(et),inner:Tt,outer:yt?Tt:Tt+Lt*et,cy:rt,rise:yt?Lt*et:0,error:"",sparse:et>30,name:yt?"Continuous helix":St!==1||Rt!==1?"Oval":"Centre-out spiral"}}function s(R){if(R.turnCount)return i(R);let{radius:C,core:T,height:O,tape:k,thick:V,length:q=2e3,cut:rt=25,bend:lt=20,cy:X=0,clear:it=5.25,mounts:pt=1,clipStep:St=40}=R,Rt=T!=null,yt=lt+k/2+1,Lt=k+(pt?it:3),Tt=Math.max(0,C||0),Nt=Rt?T:yt,G=Math.max(0,O-k),se=k+(pt?5:3),zt=Math.max(0,Math.floor(Rt?T<lt||!G?0:G*Math.hypot(n*Nt,se)/se:Tt<=yt?0:e(yt,Tt,Lt/n))),Wt=Math.round(100*rt),Ut=Wt>0?Math.floor(Math.min(1e4,q,zt)*100/Wt)*Wt/100:0,$t=Ut===0||Ut>zt?"Space for "+zt+" mm. "+(Ut?"A "+Ut+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!Rt&&Tt<=yt&&($t="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),Rt&&T<lt&&($t="Core radius "+t(T)+" mm is below the selected "+lt+" mm minimum. Increase the diameter or change the light."),!$t&&Rt&&Ut<n*Nt*.94&&($t="Too short for one wrap. Choose at least "+Math.ceil(n*Nt)+" mm."),!$t&&!Rt&&Ut<Math.PI*yt*1.18&&($t="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let Ht=[],U=$t?0:Ut,A=0,Z=0,st=0,et=0;if(U&&Rt)et=Math.min(G,U*.29),Z=Math.sqrt(U*U-et*et)/(n*Nt),A=et/Z,st=Nt;else if(U){let dt=Lt,ht=32;for(let xt=0;xt<28;xt++){let ct=(dt+ht)/2;e(yt,Tt,ct/n)>=U?dt=ct:ht=ct}A=dt,dt=yt,ht=Tt;for(let xt=0;xt<29;xt++){let ct=(dt+ht)/2;e(yt,ct,A/n)<U?dt=ct:ht=ct}st=(dt+ht)/2,Z=(st-yt)/A}if(U){let dt=Math.max(96,Math.ceil(Z*130),Math.ceil(U/3.2));for(let ht=0;ht<=dt;ht++){let xt=ht/dt,ct=-Math.PI/2+n*Z*(Rt?xt:xt-1),ft=Rt?Nt:yt+(st-yt)*xt;Ht.push([ft*Math.cos(ct),X+ft*Math.sin(ct),xt*et,ct,Rt?ct:ct-Math.atan2(A/n,ft)])}}let tt=[];if(pt&&Ht.length){let dt=Math.max(2,Math.ceil(U/St)),ht=Math.min(13,U/6);for(let xt=0;xt<dt;xt++){let ct=ht+xt*(U-2*ht)/(dt-1),ft=A/n;if(Rt){let Ot=ct/U,At=-Math.PI/2+n*Z*Ot;tt.push([T*Math.cos(At),T*Math.sin(At),At,Ot*et]);continue}let Et=yt,_t=st;for(let Ot=0;Ot<30;Ot++){let At=(Et+_t)/2;e(yt,At,ft)<ct?Et=At:_t=At}let bt=(Et+_t)/2,Ft=-Math.PI/2+(bt-st)/ft;tt.push([bt*Math.cos(Ft),X+bt*Math.sin(Ft),Ft-Math.atan2(ft,bt)])}}let mt=!$t&&(Z<1.2||A>30||!Rt&&st<Tt*.78||Rt&&et<G*.78);return{points:Ht,clips:tt,tower:Rt,total:Ut,capacity:zt,turns:t(Z),pitch:t(A),inner:Nt,outer:st,cy:X,rise:et,error:$t,sparse:mt,name:Rt?"Continuous helix":"Centre-out spiral"}}function r(R,C,T){let O=(k,V)=>[k[0]+Math.cos(k[4])*V,k[1]+Math.sin(k[4])*V];return[...R.map(k=>O(k,T)),...R.slice().reverse().map(k=>O(k,C))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},c=["Auto","Spiral","Oval","Serpentine","Cut & Join"],p=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],m=["No wire clips","Press-in clips","Locking covers"],f="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",_=R=>R?.joins?.length?R.runs.map((C,T)=>T+1+" \xB7 "+C.mm+" mm").join("   /   ")+". "+R.joins.length+" two-wire links \xB7 "+R.joins.map(C=>Math.ceil(h(C.path)-(R.join?2*R.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(R.join?2*R.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+m[R.wireHold]+".":"",h=R=>R.slice(1).reduce((C,T,O)=>C+Math.hypot(T[0]-R[O][0],T[1]-R[O][1]),0);function x(R,C){for(let T=1;T<R.length;T++){let O=R[T-1],k=R[T],V=Math.hypot(k[0]-O[0],k[1]-O[1]);if(C<=V&&V>1e-8){let q=Math.atan2(O[0]-k[0],k[1]-O[1]);return[O[0]+(k[0]-O[0])*C/V,O[1]+(k[1]-O[1])*C/V,0,q,q]}C-=V}return R.at(-1)}function u(R,C){let T=[R[0]];for(let O=1;O<R.length;O++){let k=R[O-1],V=R[O],q=Math.hypot(V[0]-k[0],V[1]-k[1]);if(C<q+1e-6){C>1e-4&&T.push(x([k,V],C));break}T.push(V),C-=q}return T}function d(R,C){if(C.error||C.tower)return C;C.runs??=[{points:C.points,mm:C.total}],C.joins??=[],C.plugW=R.plugW,C.plugL=R.plugL,C.join=R.join,C.wireHold=R.wireHold,C.mounts=R.mounts,C.clips=[];for(let T of C.runs){let O=T.mm,k=O<23?1:Math.max(2,Math.ceil(O/R.clipStep)),V=Math.min(13,O/4);if(R.mounts)for(let q=0;q<k;q++){let[rt,lt,,,X]=x(T.points,k===1?O/2:V+(O-2*V)*q/(k-1));C.clips.push([rt,lt,X])}}return C.entry=C.runs[0].points[0].slice(0,2),C.lead??=[C.entry,[0,C.entry[1]-R.tape/2-2]],C}function M(R,C,T){let{w:O,h:k,tape:V,bend:q,cut:rt,spacing:lt,margin:X,length:it,join:pt,plugW:St,plugL:Rt}=R,yt=T?([et,tt])=>[-tt,et]:et=>et,Lt=R.outline?.map(yt),Tt=(T?k:O)/2,Nt=(T?O:k)/2,G=X+Math.max(V/2+(R.mounts===2?4:R.mounts?2.45:.5),C&&pt?St/2+2:0),se=C?(pt?Rt:0)+Math.max(8,R.wireD+5+(R.wireHold===2?1.5:0)):0,zt=2*(Tt-G-1),Wt=Math.max(lt,C?Math.max(16,2*(G-X)+3):2*q);if(zt<Wt)return;let Ut=new Map;function $t(et){if(Ut.has(et))return Ut.get(et);let tt=-Nt,mt=Nt;if(Lt){let ht=[];for(let xt=0;xt<Lt.length;xt++){let ct=Lt[xt],ft=Lt[(xt+1)%Lt.length];(ct[0]<=et&&et<ft[0]||ft[0]<=et&&et<ct[0])&&ht.push(ct[1]+(ft[1]-ct[1])*(et-ct[0])/(ft[0]-ct[0]))}ht.sort((xt,ct)=>xt-ct),tt=mt=0;for(let xt=1;xt<ht.length;xt+=2)ht[xt]-ht[xt-1]>mt-tt&&(tt=ht[xt-1],mt=ht[xt])}let dt=[tt+G+se+(T?0:5),mt-G-se];return Ut.set(et,dt),dt}function Ht(et,tt){let mt=-1/0,dt=1/0;for(let ht=Math.floor(et-G);ht<=Math.ceil(tt+G);ht++){let[xt,ct]=$t(ht);mt=Math.max(mt,xt),dt=Math.min(dt,ct)}return[mt,dt]}let U=(et,tt,mt=0)=>T?[tt,-et,0,mt-Math.PI/2,mt-Math.PI/2]:[et,tt,0,mt,mt],A=Math.min(1e4,it),Z=!C&&R.turnCount?R.turnCount+1:0,st=Math.floor(zt/Wt)+1;if(!(Z>st))for(let et=Z||st;et>=(Z||2);et--){let tt=Math.min(zt/(et-1),Wt*1.17),mt=tt/2,dt=Array.from({length:et},(At,z)=>{let at=(et-1-2*z)*mt,[$,ot]=Ht(at,at);return{x:at,lo:$,hi:ot}}),ht=0,xt=[],ct=[],ft,Et=!1;if(C){if(pt&&R.plugH>R.clearHeight-.5)return;for(let $=0;$<et-1;$++){let ot=dt[$],vt=dt[$+1],Mt=Ht(vt.x,ot.x);$%2?ot.lo=vt.lo=Mt[0]:ot.hi=vt.hi=Mt[1]}let At=Math.floor((A+1e-5)/rt);if(At<et)continue;let z=dt.map($=>Math.floor(($.hi-$.lo+1e-5)/rt));if(z.some($=>$*rt<Math.max(12,pt?16:10))||(ht=z.reduce(($,ot)=>$+ot,0)*rt,ht>A*1.3&&et>2))continue;let at=At;for(let $=0;$<et;$++){let ot=dt[$],vt=Math.min(z[$],Math.floor(at/(et-$)));at-=vt;let Mt=t(vt*rt);if(Mt<12){Et=!0;break}let Qt=(ot.hi+ot.lo-Mt)/2,le=[U(ot.x,Qt),U(ot.x,Qt+Mt)];if($%2){le.reverse();for(let nn of le)nn[4]+=Math.PI}if(xt.push({points:le,mm:Mt}),!$)continue;let ge=xt[$-1].points.at(-1),Kt=le[0],Te=$%2?1:-1,qe=(pt?Rt:0)+5.5,Qn=(nn,ti)=>[nn[0]+(T?ti*Te:0),nn[1]+(T?0:ti*Te)],fn=Qn(ge,qe),te=Qn(Kt,qe),xi=[(fn[0]+te[0])/2,(fn[1]+te[1])/2,Math.atan2(te[1]-fn[1],te[0]-fn[0])-Math.PI/2];ct.push({path:[ge.slice(0,2),fn,te,Kt.slice(0,2)],mid:xi,sockets:pt?[ge,Kt].map(nn=>[...Qn(nn,Rt/2),T?-Math.PI/2:0]):[]})}if(Et)continue}else{let At=[],z=0;for(let $=0;$<et;$++){let ot=dt[$],vt=dt[$+1],Mt=$%2?-1:1,Qt=$?At.at(-1):U(ot.x,ot.lo),le=Mt===1?ot.hi:ot.lo;if(vt){let[ge,Kt]=Ht(vt.x,ot.x);le=Mt===1?Kt-mt:ge+mt}if(Mt*(le-(T?Qt[0]:Qt[1]))<4){Et=!0;break}if($||At.push(Qt),At.push(U(ot.x,le,$%2?Math.PI:0)),vt)for(let ge=1;ge<=96;ge++){let Kt=Math.PI*ge/96;At.push(U(ot.x-mt+mt*Math.cos(Kt),le+Mt*mt*Math.sin(Kt),Mt*Kt+(Mt===1?0:Math.PI)))}vt&&(z=h(At))}if(Et)continue;ht=h(At);let at=t(Math.floor((Math.min(A,ht)+1e-7)/rt)*rt);if(Z?at<z+4:at<Math.max(20,ht*.56)||et>2&&A<ht*.92)continue;xt=[{points:u(At,at),mm:at}]}let _t=t(xt.reduce((At,z)=>At+z.mm,0)),bt=xt[0].points[0];ft=[bt.slice(0,2)];let Ft=Math.max(1,Math.ceil(Math.abs(bt[0])/3));for(let At=0;At<=Ft;At++){let z=bt[0]*(1-At/Ft),at=-R.h/2;if(R.outline){let $=1/0;for(let ot=0;ot<R.outline.length;ot++){let vt=R.outline[ot],Mt=R.outline[(ot+1)%R.outline.length];vt[0]!==Mt[0]&&(z-vt[0])*(z-Mt[0])<=0&&($=Math.min($,vt[1]+(Mt[1]-vt[1])*(z-vt[0])/(Mt[0]-vt[0])))}Number.isFinite($)&&(at=$)}ft.push([z,at+4.4])}R.outline||(ft=[ft[0],ft[1],ft.at(-1)]);let Ot=Math.max(...xt.flatMap(At=>At.points.map(z=>Math.max(Math.abs(z[0]),Math.abs(z[1])))));return{runs:xt,joins:ct,lead:ft,total:_t,points:xt[0].points,clips:[],capacity:t(ht),outer:Ot,inner:0,cy:0,turns:C?0:et-1,pitch:t(tt),horizontal:T,rows:et,error:"",sparse:tt>45||zt-(et-1)*tt>tt||_t<ht*.83,name:C?"Cut & Join":"Serpentine"}}}function v(R){let C={...o,...R},T=C.bend,O=C.cy||0;if(!Number.isInteger(C.turnCount)||C.turnCount<0||C.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(C.core!=null)return s(C);let k=C.margin-4+(C.mounts===2?2:0),V=C.radius-k;function q(X){let it=X?Math.max(1.05,Math.max(C.w,C.h)/Math.min(C.w,C.h)):1,pt=Math.min(it,Math.max(1,(V-3)/(T+1))),St=C.w>=C.h?pt:1,Rt=C.h>C.w?pt:1;if(X&&pt<1.03)return;let yt=X?(T+1)*pt:T,Lt=X?Math.min(V,(C.w/2-C.tape/2-5-k)/St,(C.h/2-C.tape/2-5-k)/Rt):V;if(X&&C.outline){let Nt=5+k+C.tape/2;for(let[G,se]of C.outline)Lt=Math.min(Lt,Math.hypot(G/St,(se-O)/Rt)-Nt)}let Tt=s({...C,bend:yt,radius:Lt,clear:C.mounts===2?9:5.25,...C.turnCount?{sx:St,sy:Rt}:{}});if(!Tt.error){if(X&&!C.turnCount){let Nt=Tt.points.map(([zt,Wt])=>[St*zt,Rt*(Wt-O)+O,0,0,0]),G=h(Nt),se=h(Tt.points);if(Tt.total=t(Math.floor(Math.min(C.length,1e4,G)/C.cut)*C.cut),!Tt.total||Tt.total<G*.5)return;Tt.points=u(Nt.reverse(),Tt.total);for(let zt=0;zt<Tt.points.length;zt++){let Wt=Tt.points[Math.max(0,zt-1)],Ut=Tt.points[Math.min(zt+1,Tt.points.length-1)];Tt.points[zt][4]=Math.atan2(Wt[0]-Ut[0],Ut[1]-Wt[1])}return Tt.capacity=Math.floor(Tt.capacity*G/se),Tt.outer=Math.max(...Tt.points.map(zt=>Math.hypot(zt[0],zt[1]-O))),Tt.name="Oval",Tt.turns=t(Tt.turns*Tt.total/G),Tt}Tt.points.reverse();for(let Nt of Tt.points)Nt[4]+=Math.PI;if(C.turnCount)for(let Nt=0;Nt<Tt.points.length;Nt++){let G=Tt.points[Math.max(0,Nt-1)],se=Tt.points[Math.min(Tt.points.length-1,Nt+1)];Tt.points[Nt][4]=Math.atan2(G[0]-se[0],se[1]-G[1])}return Tt}}let rt=C.kind==="round"?1:C.kind==="oval"?2:3,lt=C.routing?[C.routing]:[...new Set([rt,3,1])];for(let X of lt){let it=C.axis?[C.axis===2]:[C.w>C.h*1.25,C.w<=C.h*1.25];for(let pt of X<3?[!1]:it){let St=X<3?q(X===2):M(C,X===4,pt);if(St)return St.style=X,d(C,St)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:C.turnCount&&C.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":C.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let b=new WeakMap;function P(R,C,T,O){let k=b.get(R);if(!k){k=[];for(let q of R.runs){let rt=Math.ceil(q.mm/3);for(let lt=0;lt<rt;lt++)k.push([...x(q.points,(lt+.5)*q.mm/rt).slice(0,2),q.mm/rt])}b.set(R,k)}let V=0;for(let[q,rt,lt]of k){let X=O+(C-q)**2+(T-rt)**2;V+=lt/(X*Math.sqrt(X))}return V}function S(R){return R.error||R.puck?R.error||R.name:R.name+" \xB7 "+R.total+" mm"+(R.joins?.length?" \xB7 "+R.runs.length+" sections":" in one piece")+(R.rows?" \xB7 "+R.rows+(R.horizontal?" rows":" columns"):" \xB7 "+R.turns+" turns")+" \xB7 "+R.pitch+" mm pitch"+(R.clips.length?" \xB7 "+R.clips.length+" mounts":" \xB7 adhesive only")}function E(R,C){return(C?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+_(C)+" "+f+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(R.mounts?p[R.mounts]+". Test a sample first. "+(R.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+R.clipLift+" mm headroom and "+R.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function N(R,C,T=1){if(!R.runs?.length)return"";let O=(V,q,rt)=>'<polyline points="'+V.map(([lt,X])=>t(lt)+","+t(-X)).join(" ")+'" fill="none" stroke="'+q+'" stroke-width="'+rt+'" stroke-linejoin="round"/>',k=O(R.lead,"#1ea7a4",2.7);for(let V of R.joins){k+=O(V.path,"#1ea7a4",2.8);for(let[q,rt,lt]of V.sockets)k+='<rect x="'+-R.plugW/2+'" y="'+-R.plugL/2+'" width="'+R.plugW+'" height="'+R.plugL+'" fill="#758ca8" transform="translate('+q+" "+-rt+") rotate("+-lt*180/Math.PI+')"/>';R.wireHold&&(k+='<circle cx="'+V.mid[0]+'" cy="'+-V.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let V of R.runs)k+=O(V.points,"#efaf50",C)+O(V.points,"#ffde95",C*.55);for(let[V,[q,rt,lt]]of R.clips.entries())for(let X of R.mounts===3?[V%2?-1:1]:[-1,1]){let it=[R.mounts===2?0:C/2-.45,C/2+1.6].map(pt=>[q+X*pt*Math.cos(lt),rt+X*pt*Math.sin(lt)]);k+=O(it,"#7893aa",2.1)}return R.joins.length&&R.runs.forEach((V,q)=>{let rt=V.points[0],lt=V.points.at(-1),X=Math.min(8,Math.max(4,6/T));k+='<g transform="translate('+(rt[0]+lt[0])/2+" "+-(rt[1]+lt[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(q+1)+"</text></g>"}),k}let H="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",y={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function w(R){return R?[[y.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[y.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[y.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[y.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let g="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",F="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function D(R,C,T=.32,O=.38){let k=R/2+.38,V=.1+C+T;return[[k,0],[k,V],[k-.38-O,V+.38+O],[k-.38-O,V+.63+O],[k+.08,V+1.8]].map(([q,rt])=>[q,k+1.35,rt])}return{flux:P,options:o,limits:a,stripLimits:l,layouts:c,mountNames:p,wireNames:m,details:_,diagram:N,alt:f,flat:v,plan:s,stripPoly:r,label:S,note:H,hardware:y,supplies:w,guide:g,caution:F,tab:D,fitting:E}})();var Cn={photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12},Ke=["Halo","Orbit","Luna"],mn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],on=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],gn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],cr=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],Rs=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function Je(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?Rs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var an=Math.PI,ic=n=>n*an/180,Po=(n,t)=>[n*Math.cos(ic(t)),n*Math.sin(ic(t))],Fe=n=>+n.toFixed(2),Rn="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function gu(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(r,n.teaCount||o)),l=a>1?Math.max(s,Math.min(100,t/a,(e-12-s)/(a-1))):0;return{r:i,pitch:s,max:r,count:a,clipped:n.teaCount>r,centres:Array.from({length:a},(c,p)=>(2*p+1-a)*l/2)}}function sc(n){return n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}function ve(n){let t=n.shape===2,e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=t?n.tall:e?s:n.h,o=s/2,a=o+9,l=i?Math.max(58,o+(t?9:13)):Math.max(55,o+13),c=i?l:Math.max(56,r/2+13),p=l,m=-12.5,f=i?[53,115,180,245,307].map(w=>Po(l-(t?5.8:6.45),w)):[[-l+16,c-6.5],[l-16,c-6.5],[-l+16,-c+6.5],[l-16,-c+6.5],[-l+6.5,0]],_=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(w=>[...Po(l-5.8,w),w]):[[l-5.8,c-20,0],[l-5.8,-c+20,0],[-l+5.8,c-20,180],[-l+5.8,-c+20,180],[-l*.5,c-5.8,90],[l*.59,-c+5.8,270]];n.fastener||(f=[]);let h=t?n.tape:n.flatW,x=t?n.ledH:n.flatH,u=2.1+(n.kit||t?8:Math.max(8,x))+n.gap,d=u+1,M=d+n.edge+.23,v=M+3.45,b=26+m,P=b+r,S=o-n.edge,E=S-1.6,N=E-1-n.gap-n.ledH,H=n.kit===2?gu(n,t?2*S:s,t?2*(S-5):s):null,y=H?{puck:!0,tea:!0,name:H.count+" \xD7 LED tea light"+(H.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:H.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&E-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:r,kind:e?"round":"rect",outline:e?Array.from({length:180},(w,g)=>Po(o,2*g)):null,clearHeight:u-2,radius:Math.min(s,r)/2-5-h/2,core:t?N+.21:null,height:r-24,tape:h,thick:x,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{tea:H,latches:_,tape:h,thick:x,lift:m,route:y,w:s,h:r,A:l,B:c,X:p,R:o,capA:a,tube:t,circle:e,round:i,posts:f,dz:u,D:d,C:M,F:v,zi:b,zt:P,ri:S,rd:E,rt:N,total:y.total,cutError:y.error,lightWidth:t?2*an*S:s,lightHeight:r}}function Mi(n,t=!1){let e=ve(n),{tube:i,circle:s,A:r,B:o,w:a,h:l,zt:c}=e,p=!i&&n.vertical,m=i?a:p?Math.max(a,l+(s&&n.brace?3:0)):Math.max(a,l),f=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*o),_=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,h=Math.ceil(Math.max(m,t?0:Math.max(f,_))),x=h>256,u=h>244||n.colour&&l>144&&!s;return{large:x,near:u,span:h}}var Ps=["Classic","Balanced","Rich"];function rc(n){return Ps[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function hr(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(p,m,f,_){let h=Math.max(p,m,f),x=n.ink,u=Math.pow(Math.max(0,1-h/207),1.48),d=r*Math.log((h+l)/(p+l)),M=o*Math.log((h+l)/(m+l)),v=a*Math.log((h+l)/(f+l));if(!t)d=Math.min(5,(u*4+d)*x*e),M=(u*2+M)*x*i,v=(u+v)*x*s;else{d=Math.min(5,d*x*e),M=Math.min(7,M*x*i),v=Math.min(7,v*x*s);let N=Math.max(0,7-d-M-v),H=Math.min(u*x,N/(4*e+2*i+s));d=Math.min(5,d+4*H*e),M+=2*H*i,v+=H*s}let b=7/Math.max(7,d+M+v),P=Math.min(5,Math.floor(d*b+_)),S=Math.max(P,Math.floor((d+M)*b+_)),E=Math.min(7,Math.floor((d+M+v)*b+_));return P+8*(S-P)+64*(E-S)}}var Fn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,Yi=n=>Math.round(n*100),ni=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function oc(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function Io(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:o=""}=n;if(i!==null&&!Fn(i)||!Array.isArray(e)||!e.length||!e.every((h,x)=>h&&Number.isInteger(h.upToMm)&&h.upToMm>(x?e[x-1].upToMm:79)&&h.upToMm<=350&&Fn(h.printAndAssembly)&&Fn(h.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let h of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[h]=n[h]??null,a[h]!==null&&!Fn(a[h]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!Fn(l)||!Fn(c)||l+c>100)return null;Object.assign(a,{framePercent:l,standPercent:c});let{discountPercent:p=0,minimumPrice:m=0,roundTo90:f=!1,maxOrderMm:_=230}=n;if(!Fn(_)||!_||!Fn(p)||p>100||!Fn(m)||typeof f!="boolean")return null;if(Object.assign(a,{discountPercent:p,minimumPrice:m,roundTo90:f,maxOrderMm:_}),typeof r=="string"&&(a.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!oc(s))return null;if(a.contactEmail=s,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let h=new URL(n.orderEndpoint);(h.protocol==="https:"||h.protocol==="http:"&&h.hostname==="localhost")&&!h.username&&!h.password&&(a.orderEndpoint=h.href)}catch{}}else try{let h=new URL(o);if(h.protocol!=="https:"||h.username||h.password)return null;a.shopUrl=h.href}catch{return null}return a}function Lo(n,t){let{w:e,h:i,stand:s,frame:r,shade:o,colour:a,power:l,holder:c,teaCount:p,total:m,problem:f}=t,_=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>_+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+_/10+" cm in any direction. This design is "+t.size.map(H=>+(H/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let h=n.tiers.find(H=>Math.max(e,i)<=H.upToMm);if(f||!h)return{reason:f||"This size needs an individual quote.",total:null,items:[]};let x=[];function u(H,y,w=""){x.push({label:H,value:y,note:w})}let d=Yi(h.printAndAssembly),M=Math.round(d*n.standPercent/100),v=o?0:Math.round(d*n.framePercent/100);u(o?"Shade & assembly":"Lithophane & assembly",d-M-v,"Up to "+h.upToMm+" mm"),r&&!o&&u("Printed frame",v,r),s&&u(s+" stand",M),a&&u("Full-colour lithophane",Yi(h.colourExtra));let b=x.reduce((H,y)=>H+y.value,0),P=(H,y,w=1,g="")=>u(H,y===null?null:w*Yi(y),g);if(l===0){let H=Math.max(1,Math.ceil(m/2e3));P(H+" \xD7 USB strip kit",n.stripAtCost,H,"2 m per kit with dimmer \xB7 "+Math.round(m)+" mm used");let y=t.route?.joins?.length||0;y&&(P(y+" \xD7 two-wire link",n.wireLinkAtCost??null,y,"Cut & Join"),t.route.join&&P(2*y+" \xD7 connector end",n.connectorAtCost??null,y*2,"Check compatibility"))}else if(l===1)P("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)P("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)P(p+" \xD7 LED tea light"+(p===1?"":"s"),n.teaAtCost,p,n.teaAtCost===null?"":ni(Yi(n.teaAtCost))+" each \xB7 flameless");else if(l===3)u("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let S=x.some(H=>H.value===null),E=Math.round(b*(n.discountPercent??0)/100);E&&u("Discount",-E,n.discountPercent+"% off printing and assembly");let N=()=>x.reduce((H,y)=>H+(y.value??0),0);if(!S){let H=Yi(n.minimumPrice??0)-N();H>0&&u("Minimum price adjustment",H);let y=n.roundTo90?(90-N()%100+100)%100:0;y&&u("Rounding",y)}return{printing:b,items:x,incomplete:S,total:N(),reason:""}}function ac(n,t,e,i=!1,s){return Lo(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?gn:mn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function ur(n,t,e){let i=t.tube?"\xD8 "+t.w+" \xD7 "+t.h:t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=Ke[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+Ps[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?gn:mn)[n.stand],a=t.tea?[...new Set([...n.frame?[Je(n)[0]]:[],Je(n)[n.matchBase?0:n.standInk]])]:Je(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[on[n.style]];n.style>=3&&(l.push(cr[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(Rs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+Je(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+Je(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),{title:s,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:c}}function Do(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":ni(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+ni(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+ni(Yi(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function lc(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!oc(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Is(n){let t=Object.fromEntries(Object.keys(Cn).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var cc={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var gt=n=>document.getElementById(n),dr=new URL(document.baseURI).protocol==="file:",xu="2026-12-28",yu=25*1024*1024,vu=dr?"https://mehregan59.github.io/Luma_Studio/":"../";async function bu(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=Io(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var Mu=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>'];function wu(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${Mu[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function Uo(n,t){let e=gt("quote"),i=dr?Io(cc):null,s=!1,r=({p:b,d:P,problem:S,spec:E,size:N})=>E?Lo(i,E):ac(i,b,P,S,N);function o({p:b,d:P,housing:S,design:E=ur(b,P,S),print:N},H){gt("backPrint").hidden=!N&&!gt("printFiles");let y=Do(E,H,gt("offer").value),w=globalThis.I18n?globalThis.I18n.mail(y):y;gt("quoteText").textContent=w,gt("lampIcon").hidden=!b,b&&(gt("lampIcon").innerHTML=wu(b.shape)),gt("lampIcon").style.color=E.colours[0],gt("orderTitle").textContent=E.title,gt("orderPicture").textContent=E.picture+(E.stand?" \xB7 "+E.stand+" stand":""),gt("orderFinish").textContent=E.finish,gt("inkChips").replaceChildren(...E.colours.map(k=>{let V=document.createElement("i");return V.style.backgroundColor=k,V.title=k,V})),gt("breakdown").hidden=!!H.reason,gt("byRequest").hidden=!H.reason,gt("quoteWhy").textContent=H.reason,gt("byRequest").querySelector("h3").textContent=H.blocked||"Individual quote";for(let k of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))k.hidden=!!H.blocked;if(!H.reason){let k=H.items.map(({label:V,value:q,note:rt})=>{let lt=document.createElement("div"),X=document.createElement("div"),it=document.createElement("b");if(lt.className="costRow",X.textContent=V,rt){let pt=document.createElement("small");pt.textContent=rt,X.append(pt)}return it.textContent=q===null?"On request":ni(q),lt.append(X,it),lt});gt("breakdown").replaceChildren(...k,gt("grandTotal").parentElement),gt("estimateTitle").textContent=H.incomplete?"Known subtotal":"Rough estimate",gt("grandTotal").textContent=ni(H.total)}gt("quoteTime").hidden=!i.leadTime,gt("quoteTime").textContent=i.leadTime;let g=gt("makeContact"),F=i.mode==="shop",D=!dr&&!F&&!!i.orderEndpoint&&!H.blocked;gt("orderForm").hidden=!D||a,gt("orderDone").hidden=!D||!a,e.querySelector(".attachments").hidden=D||!!H.blocked,g.classList.toggle("quiet",D),D&&x();let R=F?i.shopUrl:lc(i,E,w);g.hidden=!R;let C=!F&&!H.blocked&&(D||!!R),T=!C||f(),O=gt("consentBox");if(O.hidden=!C,C){let k=D?gt("orderSend"):g;O.nextElementSibling!==k&&k.before(O)}gt("consentHint").hidden=T,gt("orderSend").disabled=l||!T,g.setAttribute("aria-disabled",String(!T)),R&&T?g.href=R:g.removeAttribute("href"),F?g.target="_blank":g.removeAttribute("target"),gt("attachmentTitle").textContent=F||!R?"Two files for your custom lamp":"Please attach two files to your email",g.textContent=F?"Visit external shop \u2197":D?"Or use an email draft \u2197":"Request a quote by email \u2197",gt("howTo").textContent=F?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":D?"The email draft opens in your mail program. Add your files yourself.":R?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,c=null,p=!1,m=null,f=()=>gt("agreePrivacy").checked&&gt("agreeTerms").checked;for(let b of e.querySelectorAll("[data-legal]"))b.href=vu+b.dataset.legal;function _(){gt("orderProjectMark").textContent=m?"\u2713":"+",gt("orderProjectNote").hidden=!!m,gt("orderProjectName").hidden=!m,gt("orderProjectName").textContent=m?m.name+" \xB7 "+(m.size/1048576).toFixed(1)+" MB":"",gt("orderProjectAdd").hidden=!!m,gt("orderProjectRemove").hidden=!m}gt("orderProject").addEventListener("change",b=>{let P=b.target.files[0];if(b.target.value="",!P)return;let S=gt("orderStatus");if(!/\.3mf$/i.test(P.name)){S.textContent="Please choose a .3mf project file.";return}if(P.size>yu){S.textContent="This file is larger than 25 MB. Please send it by email instead.";return}S.textContent="",m=P,_(),gt("orderProjectRemove").focus()}),gt("orderProjectRemove").addEventListener("click",()=>{m=null,_(),gt("orderProject").focus()});let h=8*1024*1024;async function x(){let b=null;try{b=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}c=b&&b.size<=h?b:null,gt("orderPhotoRow").hidden=!c,c?p||(gt("orderPhoto").checked=!0,p=!0):(gt("orderPhoto").checked=!1,p=!1)}async function u(b){if(b.preventDefault(),l||!i?.orderEndpoint||!f())return;let P=gt("orderStatus"),S=gt("orderName").value.trim(),E=gt("orderEmail").value.trim();if(!S){P.textContent="Please enter your name.",gt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(E)){P.textContent="Please enter a valid email address.",gt("orderEmail").focus();return}let N=n(),H=r(N),y=N.design||ur(N.p,N.d,N.housing),w=new FormData;w.set("name",S),w.set("email",E),w.set("message",gt("orderMessage").value.trim()),w.set("offer",gt("offer").value.trim()),w.set("language",globalThis.I18n?.lang||"en"),w.set("designTitle",y.title),w.set("summary",Do(y,H,gt("offer").value)),w.set("estimateTotal",H.reason?"":(H.total/100).toFixed(2)),w.set("design",N.spec?N.json():Is(N.p)),w.set("sourceUrl",location.origin+location.pathname),w.set("trap",gt("orderTrap").value),w.set("privacy","yes"),w.set("terms","yes"),w.set("policyVersion",xu),gt("orderPhoto").checked&&c&&w.set("photo",c,"photo"),m&&w.set("project",m,m.name);let g=new AbortController,F=setTimeout(()=>g.abort(),m?18e4:45e3),D=gt("orderSend");l=!0,D.disabled=!0,D.setAttribute("aria-busy","true"),P.textContent="";try{let R=await fetch(i.orderEndpoint,{method:"POST",body:w,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:g.signal}),C=await R.json().catch(()=>null);if(!R.ok||!C?.ok||typeof C.reference!="string")throw Error("failed");a=!0,gt("orderRef").textContent=C.reference,gt("orderForm").hidden=!0,gt("orderDone").hidden=!1,gt("orderDone").focus()}catch{P.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(F),l=!1,D.disabled=!f(),D.removeAttribute("aria-busy")}}gt("orderForm").addEventListener("submit",u);for(let b of["agreePrivacy","agreeTerms"])gt(b).addEventListener("change",()=>d());function d(){if(gt("maker")&&(gt("maker").hidden=!i||s),gt("miniMaker")&&(gt("miniMaker").hidden=!i||!s),gt("priceButton")&&(gt("priceButton").hidden=!i),gt("printChoice")&&(gt("printChoice").hidden=!i),!i)return;let b=n(),P=r(b),S=P.blocked?P.blocked:P.reason?"Quote":(P.incomplete?"From ":"")+ni(P.total);for(let E of document.querySelectorAll("[data-price]"))E.textContent!==S&&(E.textContent=S);gt("priceButton")?.removeAttribute("aria-label");for(let E of document.querySelectorAll("[data-action-text]"))E.textContent=P.blocked?"See size limit":P.reason?"Individual quote":"View estimate";for(let E of document.querySelectorAll("[data-estimate],#freeFiles"))E.disabled=b.busy;e.open&&o(b,P)}function M(){if(!i||n().busy)return;a=!1,p=!1,gt("orderStatus").textContent="",_();let b=n();o(b,r(b)),gt("fileStatus").textContent="",gt("requestDetails").open=!1,gt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function v(){e.open&&e.close(),n().print?n().print():gt("printFiles").click()}return gt("foldMaker")&&(gt("foldMaker").onclick=()=>{s=!0,d(),gt("miniMaker").focus()}),gt("freeFiles")&&(gt("freeFiles").onclick=v),gt("backPrint").onclick=v,gt("offer").oninput=d,gt("backEdit").onclick=gt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",b=>{b.target.closest("[data-estimate]")&&M()}),gt("exportSettings").onclick=()=>{let{p:b,d:P,housing:S,spec:E,json:N}=n(),H=E?"Luma_Design.json":"Luma_"+ur(b,P,S).title.split(" ")[0]+"_"+P.w+"x"+P.h+"_Settings.json";t(H,new Blob([E?N():Is(b)],{type:"application/json"})),gt("fileStatus").textContent="Downloaded "+H+". The photo is separate."},gt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(gt("quoteText").textContent),gt("quoteStatus").textContent="Request copied."}catch{gt("requestDetails").open=!0;let b=gt("quoteText"),P=window.getSelection();b.focus(),P.selectAllChildren(b),gt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},gt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([gt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},dr||bu().then(b=>{i=b,!i&&b===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),d()}),d}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=u=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[u]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=u=>Number.isInteger(u.i)&&u.i>=0&&u.i<=17,o=u=>u.i===5||u.i>=8&&u.i<=14&&u.i!==9;function a(u,d){for(let[M,[v,b,P]]of Object.entries(s)){let S=Object.hasOwn(u,M)?u[M]:i[M];if(!Number.isFinite(S)||S<v||S>b||M==="look"&&!Number.isInteger(S)||M==="nozzle"&&![.2,.4].includes(S))throw Error("Invalid colour settings.");d[M]=S}for(let M of["strongDots","cluster"]){if(Object.hasOwn(u,M)&&typeof u[M]!="boolean")throw Error("Invalid colour settings.");d[M]=u[M]??!1}d.colour=r(d)&&u.colour===!0}function l(u,{heading:d,segments:M,range:v,checkbox:b,note:P,proof:S,spacing:E}){return d("Backlit colour")+M("look",[["Classic",0],["Balanced",1],["Rich",2]])+P(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][u.look])+v("ink","Colour dose")+"<details><summary>Filament balance</summary>"+v("cyan","Cyan")+v("magenta","Magenta")+v("yellow","Yellow")+P("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+b("strongDots","Use wider colour patches")+"</details>"+v("blend","Colour dither")+M("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(E||v("pitch","Image spacing"))+(S||"")+P("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let c=(u,d)=>u.map(M=>Math.round(Math.max(0,Math.min(1,(M/255-.5)*d+.5))*255));function p(u,d){let M=u.findIndex(([b])=>b===d);if(M<0)return"";let v=(b,P,S)=>u[b]?'<button class="'+S+'" data-tab="'+u[b][0]+'">'+P+": "+u[b][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+v(M-1,"Previous","stepBack")+"<small>Step "+(M+1)+" of "+u.length+"</small>"+v(M+1,"Next","stepNext")+"</nav>"}let m=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],f="bambu";try{let u=localStorage.getItem("lumaSlicer");m.some(([d])=>d===u)&&(f=u)}catch{}let _={project:{bambu:["Download the 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project.","Select your installed printer and filament. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the complete STL kit and import the parts at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};function h(u){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+m.map(([d,M])=>'<button data-slicer="'+d+'" aria-pressed="'+(d===f)+'">'+M+"</button>").join("")+'</div><ol class="slicerSteps">'+_[u][f].map(d=>"<li>"+d+"</li>").join("")+"</ol>"+(f==="orca"&&u==="project"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let x=u=>'<ul class="readyList" aria-label="Before you download">'+u.map(([d,M])=>'<li class="'+(d?"ok":"todo")+'"><span aria-hidden="true">'+(d?"\u2713":"!")+"</span>"+M+"</li>").join("")+"</ul>";globalThis.LumaSettings={exportCentre:h,checklist:x,get slicer(){return f},setSlicer(u){if(m.some(([d])=>d===u)){f=u;try{localStorage.setItem("lumaSlicer",u)}catch{}}},stepNav:p,adjustedRgb:c,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,flatColour:o,readColour:a,colourControls:l}})();var fr=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function No(n,t){return(n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((i,s)=>i?[[s,i]]:[])}function Fo(n,t,e){return No(t,e).some(([i])=>i===n)?n:0}var ln=Math.PI*2,si=(n,t,e)=>Math.max(t,Math.min(n,e)),Ve=(n,t,e)=>n+(t-n)*e,pc=n=>n-Math.floor(n),Su=(n,t)=>(n%t+t)%t,hc=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],Tu=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."]],Eu=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9]];var mc=n=>n>=15&&n<=17,Au=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1],Le=n=>n.i>=8&&n.i<=14,_n=n=>Le(n)||n.i===2||n.i===5,mr=n=>Le({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Cu(n){let[,,,t,e,i,s,r,o,a]=Tu[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:s,ribs:r,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(mc(n)?Eu[n-15]:hc[n]||hc[3]).slice(),low:1,high:2.8,photoLayout:0,picture:Au[n],zoom:1,offset:0,vertical:0,contrast:1,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:_n({i:n})?6:8,tapeH:_n({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:80,brightness:100,origin:n,frame:1,fastener:1,bezel:n===11?22:n===12?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:Pu[0][1].slice()}}var Ls=n=>Math.round(n*100)/100;function ii(n){return Le(n)&&n.frame===2}function Ru(n){ii(n)&&(n.w=Ls(n.recessW-2*n.gap),n.h=Ls(n.recessH-2*n.gap))}var Pu=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function gr(n){let t=n.teaD+7.8,e=ii(n)?n.sightW:n.w-2*n.lip,i=ii(n)?n.sightH:n.h-2*n.lip,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),r=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(s,n.teaCount||r)),a=n.teaCount>s,l=i>105,c=e/o>100,p=(ii(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,m=l||c||p,f=[];a&&f.push("Reduced to "+o+" to fit this width."),c&&(f.push("The edges may look dark."),s>=r&&f.push("Try "+r+" LED tea lights.")),l&&f.push("The top may look dark even with more lights along the base."),p&&!c&&!l&&f.push("The image may look dark at this distance."),m?f.push(ii(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):f.push("Allow for a soft glow. Test brightness with your actual LED and print.");let _=f.join(" "),h=o>1?(e-12-t)/(o-1):100,x=Math.max(t,Math.min(100,e/o,h));return{pitch:t,spacing:x,maxCount:s,suggested:r,count:o,tall:l,wide:c,deep:p,clipped:a,dim:m,tip:_}}function Iu(n,t){let e=n.teaD/2+.4,i=e+3.5,s=t.slot/2,r=s+5,o=-r-n.setback-i,a=r+13,l=o-i-12,c=[a,r,-r,o+i,o,o-i,l],p=gr(n),m=p.count,f=p.spacing*(m-1)/2,_=Array.from({length:m},(b,P)=>(2*P+1-m)*p.spacing/2),h=Math.max(f+i+6+(n.spread-38)*.24,t.W*n.spread/200),x=[10,20,20,i+3+f,i+3+f,i+3+f,10],u=(b,P)=>{let S=(b+P)/6,E=n.teaStyle===1?Ve(n.plan[b],n.plan[b+1],P):_r({i:14,r:n.plan},S),N=x;return Ve(Ve(N[b],N[b+1],P),h,E)},d=[],M=[12,10,12,16,16,12],v=0;for(let b=0;b<6;b++)for(let P=0;P<=M[b];P++){if(P===0&&b)continue;let S=P/M[b],E=Ve(c[b],c[b+1],S),N=u(b,S);d.push({x:N,d:E,stage:b+S}),v=Math.max(v,2*N)}for(let b of[1,-1]){let P=b*s,S=d.findIndex(y=>y.d<P);if(Math.abs(d[S-1].d-P)<1e-5||Math.abs(d[S].d-P)<1e-5)continue;let{x:E,stage:N}=d[S-1],H=(P-d[S-1].d)/(d[S].d-d[S-1].d);d.splice(S,0,{x:Ve(E,d[S].x,H),stage:Ve(N,d[S].stage,H),d:P})}return{r:e,A:i,slot:s,lip:r,center:o,front:a,back:l,z:c,max:h,rows:d,maxWidth:v,depth:a-l,half:u,guide:p,count:m,extra:f,limits:x,centres:_}}function pr(n){let t=ii(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),s=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),r=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:r+n.high+2.35+4*Math.max(...n.mould),l=o+a,c=!!n.stand,p=n.i===9&&n.power>=2?r:0,m=l-(e?0:p),f=n.arc*Math.PI/360,_=p&&!e?Math.min(8,n.bezel**2*Math.sin(f)/(4*n.w*Math.cos(f)**3)):0,h=(a-(e?0:p)-o-_)/2,x=c&&n.stand===7,u=x?i*(n.i===13||n.i===11?.69:.98):i*n.spread/100,d=m+(e&&n.stand!==3?.5:.8)+_,M=e&&n.stand!==3?9:5,v=x?Math.max(d+(e?26:10),s*.28):d+n.reach,b=c?n.lift:0,P={W:i,H:s,curve:r,depth:o,front:a,seat:l,width:u,reach:v,slot:d,foot:b,stand:c,lip:M,bare:e,bow:p,mid:h};if(c&&n.stand===3){let S=Iu(n,P);Object.assign(P,{tea:S,reach:S.depth,width:S.maxWidth,foot:n.teaBase})}return P}function Ds(n,t=n.power){return t===0?2+Math.max(8,n.tapeH)+6+1.5:t===1?16+1.5:5}function Oo(n){if(!Le(n))return"";if(ii(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function ko(n){if(n.power===4){let i=gr(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:Ls(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=Us(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var uc=new WeakMap;function Bo(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let s=Math.min(n.w/2,n.h/2);return[s,s-n.h/2]}if(!Le(n))return[t/2,0];let e=0,i=0;for(let s=-10;s<=10;s++){let r=n.h*s/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[c,p]of[[l,0],[l,1],[0,l],[1,l]]){let m=Ns(n,c,p);o=Math.min(o,Math.hypot(m[0],(m[1]-.5)*n.h-r))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(r)<Math.abs(i))&&(e=o,i=r)}return[e,i]}function Lu(n){if(Le(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let s=i/120,r=(s-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin(ln*s);t.push([r,-n.h/2+o]),e.unshift([r,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*s-1)**2)):0)])}return t.concat(e)}function Us(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(c=>n[c])].join("/"),e=uc.get(n);if(e&&e.key===t)return e.value;let[i,s]=_n(n)?Bo(n):[0,0],r=_n(n)?null:Math.max(n.bend,si(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=_n(n)?Lu(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(Le(n)?pr(n).depth:Ds(n))-2,radius:i-5-n.tape/2,cy:s,core:r,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return uc.set(n,{key:t,value:l}),l}var Du="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function gc(n){let t=ko(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,s=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,r=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,s),c=_r(n,l);if(c<o&&(o=c,r=l),l===s)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(r*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function zo(n){if(!mr(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(Oo(n))return Oo(n);if(Le(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(gr(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=pr(n);return n.teaH-4<(e.H-(ii(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(Le(n)){if(!n.frame)return _c;let e=pr(n).depth;if(e+1e-6<Ds(n))return"This light needs "+Ls(Ds(n))+" mm behind the insert. Only "+Ls(e)+" mm is available."}if(_n(n)&&n.power===1&&Bo(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return Du;let t=ko(n);if(n.power===0&&Us(n).error)return Us(n).error;if(!_n(n)){let e=gc(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var _c="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function xc(n,t){let e={...n,power:t};return Le(n)&&t<2&&(e.fastener=1),Le(n)&&t===4?(e.stand=3,e):(Le(n)&&e.stand===3&&(e.stand=7),Le(n)&&t!==3&&n.frame===1&&(e.depth=Math.max(n.depth,Math.ceil(Ds(n,t)))),e)}function Uu(n,t){if(!mr(n.i).includes(t))return"Unavailable for this shape.";if(t===3||t===2)return"";if(Le(n)&&!n.frame&&t<2)return _c;let e=xc(n,t),i=zo(e);return t===0&&_n(e)&&i&&i===Us(e).error?"":i}function yc(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,s=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return si((i-(e?3:10))/s,0,1)}function vc(n,t,e){return Ve(4,Ve(n.high,n.low,e),yc(n,t))}function Ns(n,t,e){let i=2*t-1,s=Math.abs(i),r=Math.min(.99999,s);if(n.i===14)return[(t-.5)*n.w*_r(n,e),e,0];let o=0,a=1,l=0;if(n.i===9){let p=n.arc*Math.PI/360,m=n.w/(2*Math.sin(p));l=Math.sqrt(m*m-(i*n.w*.5)**2)-m*Math.cos(p)}else n.i===10?a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i)):n.i===11?(o=.66*r**1.25,a=.66+.34*Math.sqrt(1-(2*r-1)**2)):n.i===12?(o=Math.max(0,r-.5),a=1-o):n.i===13&&(o=.5-.5*Math.sqrt(1-r*r),a=1-o);let c=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,Ve(o-c,a+c,e),l]}function _r(n,t){let e=si(6*t,0,6),i=Math.min(5,Math.floor(e)),s=e-i,r=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3)return Ve(r,o,s);let a=(p,m)=>p*m>0?2*p*m/(p+m):0,l=i===0?o-r:a(r-n.r[i-1],o-r),c=i===5?o-r:a(o-r,n.r[i+2]-o);return r+s*(l+s*(3*(o-r)-2*l-c+s*(l+c-2*(o-r))))}function Nu(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,si(n.w*.166,21,35))+2*n.tapeH+12)}function wi(n,t,e){let i=n.sides,s=t-n.twist/360*ln*(e-.5),r=n.w/2*_r(n,e);if(i>=3){let o=Su(s+Math.PI/i,ln/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=Ve(1,a,.72)),r*=a}return n.ribs&&(r*=1-.045*(1-Math.cos(n.ribs*s))),n.i!==3&&(n.power===0||n.power===1||n.power===2)&&(r=Ve(Nu(n)/2+4,r,yc(n,e))),r}function Fu(n){let t=0,e=0,i=1/0;for(let s=0;s<=96;s++){let r=wi(n,ln*s/96,0);for(let o=1;o<=90;o++){let a=wi(n,ln*s/96,o/90);t=Math.max(t,Math.abs(a-r)*90/n.h),e=Math.max(e,2*a,2*r),i=Math.min(i,a,r),r=a}}return{slope:Math.round(Math.atan(t)*360/ln),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function dc(n,t,e,i){let s=n.picture===7&&n.photos?.length>1,r=_n(n)?e:pc(.5+(wc(n,e,i)-.5)*(s?1:n.repeats)),o=Math.floor(r*(t.w-1)),a=Math.floor((1-i)*(t.h-1)),l=(o+a*t.w)*4,c=s?1:n.contrast,p=t.rgba,m=si(((p[l]*.2126+p[l+1]*.7152+p[l+2]*.0722)/255-.5)*c+.5,0,1);return Ve(.52,m,Math.min(1,Math.min(r,1-r)*60,Math.min(i,1-i)*n.h/2.5))}function bc(n){if(Le(n)){let s=4*Math.ceil(n.w/.5/4),r=Math.ceil(n.h/.5);return{cols:s,rows:r,triangles:4*(s*r+s+r)}}let t=n.sides||6,e=Math.ceil(si(Math.PI*n.w/.95,260,650)/t)*t,i=Math.ceil(si(n.h/.72,130,340));return{cols:e,rows:i,triangles:4*e*(i+1)}}function Ou(n,t){if(!Le(n)&&n.i!==6&&!mc(n.i))throw Error("Use Create shape to make a test shell.");if(!mr(n.i).includes(n.power)||![14,27].includes(n.holder)||zo(n))throw Error("Review the lighting fit.");let{cols:e,rows:i,triangles:s}=bc(n),r=new ArrayBuffer(84+50*s),o=new DataView(r);o.setUint32(80,s,!0);let a=84;function l(h){o.setFloat32(a,h,!0),a+=4}function c(h,x,u){let d=x[0]-h[0],M=x[1]-h[1],v=x[2]-h[2],b=u[0]-h[0],P=u[1]-h[1],S=u[2]-h[2],E=M*S-v*P,N=v*b-d*S,H=d*P-M*b,y=Math.hypot(E,N,H);if(!(y>1e-10))throw Error("Degenerate face. Change the outline.");l(E/y),l(N/y),l(H/y);for(let w of[h,x,u])l(w[0]),l(w[1]),l(w[2]);a+=2}if(Le(n)){let h=(u,d,M,v)=>{c(u,d,M),c(u,M,v)},x;for(let u=0;u<=i;u++){let d=[];for(let M=0;M<=e;M++){let v=M/e,[b,P,S]=Ns(n,v,u/i),E=P*n.h,N=Ve(n.high,n.low,dc(n,t,si(b/n.w+.5,0,1),P)),H=[b,E,S],y=[b,E,S+N];if(d.push([H,y]),M){let[w,g]=d[M-1];if(u===0&&h(w,H,y,g),u===i&&h(w,g,y,H),u){let[F,D]=x[M-1],[R,C]=x[M];h(D,C,y,g),h(F,w,H,R)}}if(u&&(!M||M===e)){let[w,g]=x[M];M?h(w,H,y,g):h(w,g,y,H)}}x=d}if(a!==r.byteLength)throw Error("Incomplete file.");return r}function p(h){let x=[],u=[],d=h/i,M=d*n.h;for(let v=0;v<e;v++){let b=v/e,P=ln*(b-.5),S=wi(n,P,d),E=Math.sin(P),N=-Math.cos(P),H=S-vc(n,d,dc(n,t,b,d));if(!(H>1))throw Error("Increase the neck diameter.");x.push([E*S,N*S,M]),u.push([E*H,N*H,M])}return[x,u]}function m(h,x){for(let u=0;u<e;u++){let d=(u+1)%e;c(h[u],h[d],x[d]),c(h[u],x[d],x[u])}}let[f,_]=p(0);m(_,f);for(let h=1;h<=i;h++){let[x,u]=p(h);m(f,x),m(u,_),f=x,_=u}if(m(f,_),a!==r.byteLength)throw Error("Incomplete file.");return r}typeof module<"u"&&(module.exports={routeFor:Us,lightCircle:Bo,teaSizing:gr,artSize:pr,frameIssue:Oo,withLight:xc,choiceIssue:Uu,minTray:Ds,syncInsert:Ru,throat:gc,start:Cu,analyse:Fu,testSTL:Ou,dimensions:bc,hardware:ko,fitIssue:zo,allowed:mr,tilePoint:Ns,radius:wi,wall:vc});function ku(n){if(_n(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let s=(i/720-.5)*ln,r=wi(n,s,.5),o=[r*Math.sin(s),-r*Math.cos(s)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function Bu(n){let t=[],e=(i,s)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,s*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(s-.5)*n.h+.061*n.h*Math.sin(ln*i)];let[r,o]=Ns(n,i,s);return[r,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let s=0;s<128;s++){let r=s/128;t.push(e(i===0?r:i===1?1:i===2?1-r:0,i===0?0:i===1?r:i===2?1:1-r))}return t}globalThis.LumaGallerySurface={wrapWidth:ku,outline:Bu,radius:wi,panel:_n,tilePoint:Ns,isArt:Le};var fc=new WeakMap;function Mc(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=fc.get(n);if(e?.key===t)return e;let i=[0],s=720,r;for(let l=0;l<=s;l++){let c=(l/s-.5)*ln,p=wi(n,c,.5),m=[p*Math.sin(c),-p*Math.cos(c)];r&&i.push(i.at(-1)+Math.hypot(m[0]-r[0],m[1]-r[1])),r=m}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return fc.set(n,a),a}function wc(n,t,e){let i=pc(t-n.twist/360*(e-.5))*720,s=Math.floor(i),r=Mc(n).lengths;return Ve(r[s],r[s+1],i-s)}function zu(n,t,e){let i=Mc(n).lengths,s=0,r=720;for(;r-s>1;){let a=s+r>>1;i[a]>t?r=a:s=a}return((s+(t-i[s])/(i[r]-i[s]))/720-.5)*ln+n.twist/360*ln*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:wc,photoAngle:zu});function Ho(n,t,{span:e=4,seamWidth:i=0}={}){let s=Array.from(n.v,f=>Math.round(f*1e4)/1e4),r=[];for(let f=0;f<n.t.length;f+=3){let _=n.t[f],h=n.t[f+1],x=n.t[f+2];r.push(_,h,x)}for(let f=0;f<12;f++){let _=new Map,h=(d,M)=>d<M?d+":"+M:M+":"+d,x=(d,M)=>{let v=h(d,M);if(_.has(v))return;let b=s[3*d]-s[3*M],P=s[3*d+1]-s[3*M+1];if(Math.hypot(b,P)>e){let S=s.length/3;s.push((s[3*d]+s[3*M])/2,(s[3*d+1]+s[3*M+1])/2,(s[3*d+2]+s[3*M+2])/2),_.set(v,S)}};for(let d=0;d<r.length;d+=3)x(r[d],r[d+1]),x(r[d+1],r[d+2]),x(r[d+2],r[d]);if(!_.size)break;if(s.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let u=[];for(let d=0;d<r.length;d+=3){let M=r[d],v=r[d+1],b=r[d+2],P=_.get(h(M,v)),S=_.get(h(v,b)),E=_.get(h(b,M)),N=P!==void 0,H=S!==void 0,y=E!==void 0;N&&H&&y?u.push(M,P,E,P,v,S,E,S,b,P,S,E):N&&H?u.push(M,P,b,P,S,b,P,v,S):H&&y?u.push(v,S,M,S,E,M,S,b,E):y&&N?u.push(b,E,v,E,P,v,E,M,P):N?u.push(M,P,b,P,v,b):H?u.push(v,S,M,S,b,M):y?u.push(b,E,v,E,M,v):u.push(M,v,b)}r=u}let o=[],a=new Uint32Array(s.length/3),l=new Map;for(let f=0;f<s.length;f+=3){let _=t(s[f]*(i?1-.02/i:1),s[f+1],s[f+2]),h=_.map(u=>Math.round(u*1e5)).join("/");if(!_.every(Number.isFinite))throw Error("Invalid colour surface.");let x=l.get(h);x===void 0&&(x=o.length/3,l.set(h,x),o.push(..._)),a[f/3]=x}let c=[],p=new Map;for(let f=0;f<r.length;f+=3){let _=a[r[f]],h=a[r[f+1]],x=a[r[f+2]];if(_===h||h===x||_===x)continue;let u=[_,h,x].sort((d,M)=>d-M).join("/");if(p.has(u)){c[p.get(u)]=-1;continue}p.set(u,c.length),c.push(_,h,x)}let m=[];for(let f=0;f<c.length;f+=3)c[f]!==-1&&m.push(c[f],c[f+1],c[f+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(m)}}function Vo(n){let t=new Float32Array(n.reduce((r,o)=>r+o.v.length,0)),e=new Uint32Array(n.reduce((r,o)=>r+o.t.length,0)),i=0,s=0;for(let r of n){t.set(r.v,i);for(let o of r.t)e[s++]=o+i/3;i+=r.v.length}return{v:t,t:e}}function xr(n,t,e,i,s,r,o){let a=e,l=1;for(o[t+a]=1;a<i;){let c=Math.min(i,a+r),p=n[t+a],m=a+1,f=-1/0,_=1/0;for(let h=m;h<=c;h++){let x=h-a,u=n[t+h]-p,d=u/x;if(d>=f&&d<=_&&(m=h),f=Math.max(f,(u-s)/x),_=Math.min(_,(u+s)/x),f>_)break}o[t+m]=1,l++,a=m}return l}function Sc(n,t,e,i){let{m:s,n:r,doses:o}=n,a=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),c=new Uint8Array(a*l);for(let m=0;m<l;m++)for(let f=0;f<a;f++){let _=3*(m*i*s+f*e),h=o[_+t];h&&(c[m*a+f]=8*((t?o[_]:0)+(t>1?o[_+1]:0))+h)}let p=null;for(let m=0;m<5;m++){let f=c.slice(),_=[];for(let h=0;h<l;h++)for(let x=0;x<a;x++){let u=h*a+x,d=f[u];if(d===0)continue;let M=1;for(;x+M<a&&f[u+M]===d;)M++;let v=M,b=1,P=M;for(let S=1;h+S<l&&f[u+S*a]===d;S++){let E=1;for(;E<M&&f[u+S*a+E]===d;)E++;if(m===0&&E<M)break;M=E;let N=(S+1)*M;(m===1||N>P||N===P&&m===3)&&(v=M,b=S+1,P=N)}if(m===4){for(v=1;x+v<a&&f[u+v]===d;)v++;for(b=1;h+b<l;){let S=u+b*a;if(x&&f[S-1]===d||x+v<a&&f[S+v]===d)break;let E=0;for(;E<v&&f[S+E]===d;)E++;if(E<v)break;b++}}for(let S=0;S<b;S++)f.fill(0,u+S*a,u+S*a+v);_.push(x*e,x+v===a?s:(x+v)*e,h*i,h+b===l?r:(h+b)*i,d)}(p===null||_.length<p.length)&&(p=_)}return p}function yr(n,t,e,i){let{m:s,n:r,u:o,v:a,z:l}=t,c=n.shape===1,p=s+1,m=o/s,f=Math.max(2,Math.floor(.62/m)),_=.006,h=new Uint8Array(l.length),x=new Int32Array(r+1),u=new Int32Array(r+1),d=g=>c?o*.5*Math.sqrt(Math.max(0,1-(2*g/r-1)**2)):o*.5,M=0;for(let g=0;g<=r;g++){let F=d(g),D=g*p;if(x[g]=M,F<1e-5){u[g]=M++;continue}let R=c?Math.floor((.5-F/o)*s+1e-4):0,C=s-R;if(n.compact){let q=c&&C-R>2?1:0;q&&(h[D+R]=h[D+C]=1,M+=2),M+=xr(l,D,R+q,C-q,.01,Math.max(1,Math.floor(1.6/m)),h),u[g]=M-1;continue}let T=R,O=0,k=-1/0,V=1/0;h[D+R]=1,M++;for(let q=R+1;q<=C;q++){let rt=q-T,lt=l[D+q]-l[D+T],X=lt/rt;rt>1&&(X<k||X>V||rt>f||c&&(q===R+2||q===C))&&(T=q-1,h[D+T]=1,M++,k=-1/0,V=1/0),O=l[D+q]-l[D+T],k=Math.max(k,(O-_)/(q-T)),V=Math.min(V,(O+_)/(q-T))}h[D+C]=1,u[g]=M++}let v=[];for(let g=x[0];g<=u[0];g++)v.push(g);for(let g=1;g<r;g++)v.push(u[g]);for(let g=u[r];g>=x[r];g--)v.push(g);for(let g=r-1;g>0;g--)v.push(x[g]);let b=v.length,P=new Float32Array(3*(M+(i?3:1)*b+1)),S=new Uint32Array(3*(2*M+(i?6:2)*b-2)),E=0,N=0;function H(g,F,D){P[E++]=g,P[E++]=F,P[E++]=e+D}function y(g,F,D){S[N++]=g,S[N++]=F,S[N++]=D}for(let g=0;g<=r;g++){let F=d(g),D=a*(g/r-.5),R=g*p;if(F<1e-5)H(0,D,l[R+(s>>1)]);else for(let V=0;V<=s;V++){if(!h[R+V])continue;let q=Math.max(-F,Math.min(F,(V/s-.5)*o));H(q,D,l[R+V])}if(g===0)continue;let C=x[g-1],T=x[g],O=u[g-1],k=u[g];for(;C<O||T<k;)T===k||C<O&&P[3*(C+1)]-P[3*T]<=P[3*(T+1)]-P[3*C]?(y(C,C+1,T),C++):(y(C,T+1,T),T++)}if(i){let g=0;for(let F of[Math.min(.11,n.band*.25),n.band]){let D=E/3;for(let R=0;R<b;R++){let C=3*v[R];H(P[C]*((o+2*F)/(o+2*g)),P[C+1]*((a+2*F)/(a+2*g)),n.edge)}for(let R=0;R<b;R++){let C=(R+1)%b;y(v[R],D+R,D+C),y(v[R],D+C,v[C])}for(let R=0;R<b;R++)v[R]=D+R;g=F}}let w=E/3;for(let g of v)H(P[3*g],P[3*g+1],0);H(0,0,0);for(let g=0;g<b;g++){let F=(g+1)%b;y(v[g],w+g,w+F),y(v[g],w+F,v[F]),y(w+b,w+F,w+g)}if(E!==P.length||N!==S.length)throw Error("Relief triangulation failed.");return{v:P,t:S}}function Tc(n,t,e,i,s){if(t.tube)return Hu(n,t,e,i,s);let{w:r,h:o,R:a,circle:l,D:c}=t,p=new Float32Array((e+1)*(i+1));for(let m=0;m<=i;m++){let f=m/i;for(let _=0;_<=e;_++){let h=_/e,x=l?a-Math.hypot((h-.5)*r,(f-.5)*o):Math.min(r*Math.min(h,1-h),o*Math.min(f,1-f));p[m*(e+1)+_]=s(h,f,x)}}return yr(n,{m:e,n:i,u:r,v:o,z:p},c,!1)}function Hu(n,t,e,i,s){let{ri:r,zi:o,h:a}=t,l=i+1,c=new Float32Array(e*l),p=new Uint8Array(c.length),m=new Uint32Array(e+1),f=Math.max(2,Math.floor(.82*i/a)),_=.006,h=0;for(let b=0;b<e;b++){let P=b*l;m[b]=h;let S=0,E=-1/0,N=1/0;p[P]=1,h++,c[P]=n.edge;for(let H=1;H<=i;H++){let y=H/i,w=s(b/e,y,a*Math.min(y,1-y)),g=Math.max(0,a*(1-y)-n.band);if(c[P+H]=H===i?n.edge:Math.min(c[P+H-1]+.92*a/i,Math.max(w,n.edge-.92*g)),n.compact)continue;let F=H-S,D=(c[P+H]-c[P+S])/F;F>1&&(D<E||D>N||F>f)&&(S=H-1,p[P+S]=1,h++,E=-1/0,N=1/0);let R=c[P+H]-c[P+S];E=Math.max(E,(R-_)/(H-S)),N=Math.min(N,(R+_)/(H-S))}n.compact?h+=xr(c,P,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),p)-1:(p[P+i]=1,h++)}m[e]=h;let x=new Float32Array(3*(h+2*e)),u=new Uint32Array(3*(2*h+4*e)),d=0,M=0,v=(b,P,S)=>{u[M++]=b,u[M++]=P,u[M++]=S};for(let b=0;b<e;b++){let P=2*Math.PI*(b/e-.5),S=Math.sin(P),E=-Math.cos(P);for(let N=0;N<=i;N++)if(p[b*l+N]){let H=r+c[b*l+N];x[d++]=H*S,x[d++]=H*E,x[d++]=o+a*N/i}for(let N=0;N<2;N++){let H=3*(h+b+e*N);x[H]=r*S,x[H+1]=r*E,x[H+2]=o+N*a}}for(let b=0;b<e;b++){let P=(b+1)%e,S=m[b+1]-1,E=m[P+1]-1,N=h+b,H=h+P,y=m[b],w=m[P];for(v(y,N,H),v(y,H,w),v(E,H+e,N+e),v(E,N+e,S),v(N,N+e,H),v(H,N+e,H+e);y<S||w<E;)w===E||y<S&&x[3*(y+1)+2]-x[3*w+2]<=x[3*(w+1)+2]-x[3*y+2]?(v(y,w,y+1),y++):(v(y,w,w+1),w++)}if(M!==u.length)throw Error("Sleeve triangulation failed.");return{v:x,t:u}}function On(n,t=!1){let e=ve(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,s=e.h-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function vr(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function Vu(n,t,e,i,s){let r=(m,f)=>{let _=!1;for(let h=0,x=n.length-1;h<n.length;x=h++){let[u,d]=n[h],[M,v]=n[x];d>f!=v>f&&m<(M-u)*(f-d)/(v-d)+u&&(_=!_)}return _};if(![[t,e],[i,e],[i,s],[t,s]].every(([m,f])=>r(m,f)))return!1;let o=1e-8,a=t+o,l=i-o,c=e+o,p=s-o;for(let m=0,f=n.length-1;m<n.length;f=m++){let[_,h]=n[f],[x,u]=n[m];if(Math.max(_,x)<=a||Math.min(_,x)>=l||Math.max(h,u)<=c||Math.min(h,u)>=p)continue;let d=0,M=1;for(let[v,b,P,S]of[[_,x,a,l],[h,u,c,p]]){let E=b-v;if(E===0){if(v<=P||v>=S){M=-1;break}}else{let N=(P-v)/E,H=(S-v)/E;d=Math.max(d,Math.min(N,H)),M=Math.min(M,Math.max(N,H))}}if(d<M)return!1}return!0}function Go(n,t,e=!1,i=null){let s=i||On(n,e),{m:r,n:o,u:a,v:l}=s,[c,p]=vr(n,s),m=new Uint8Array(r*o*3),f=t.rgb,_=new Float32Array((r+1)*(o+1));if(!f)throw Error("Choose a colour picture.");let h=hr(n),{ox:x=0,oy:u=0,full:d=s}=s,M=(t.w-1)/d.m,v=(t.h-1)/d.n,b=Int32Array.from({length:r+1},(N,H)=>3*Math.round((H+x)*M)),P=Int32Array.from({length:o+1},(N,H)=>3*t.w*Math.round((d.n-H-u)*v));for(let N=0;N<=o;N++)for(let H=0;H<=r;H++){let y=P[N]+b[H],w=f[y],g=f[y+1],F=f[y+2],D=(.72*Math.max(w,g,F)+.28*(.2126*w+.7152*g+.0722*F))/255;_[N*(r+1)+H]=n.lo+(n.hi-n.lo)*(1-D)}let S=n.blend??.78;function E(N,H){N+=x,H+=u;let y=n.cluster?2:1,w=Math.imul(Math.floor(N/(c*y))+4099*Math.floor(H/(p*y))+57,73244475);return w=Math.imul(w^w>>>16,73244475),.5+((w>>>0)/4294967296-.5)*S}for(let N=0,H;N<o;N=H){H=N+2*p>o?o:N+p;let y=n.shape===1?(Math.max(Math.abs(N-o/2),Math.abs(H-o/2))*2/o)**2:0;for(let w=0,g;w<r;w=g){if(g=w+2*c>r?r:w+c,n.colourOutline&&!Vu(n.colourOutline,a*(w/r-.5),l*(N/o-.5),a*(g/r-.5),l*(H/o-.5))||n.shape===1&&(Math.max(Math.abs(w-r/2),Math.abs(g-r/2))*2/r)**2+y>1)continue;let F=0,D=0,R=0;for(let q=N;q<=H;q++){let rt=q===N||q===H?.5:1;for(let lt=w;lt<=g;lt++){let X=lt===w||lt===g?rt*.5:rt,it=P[q]+b[lt];F+=f[it]*X,D+=f[it+1]*X,R+=f[it+2]*X}}let C=1/((g-w)*(H-N));F*=C,D*=C,R*=C;let T=h(F,D,R,E(w,N)),O=T&7,k=T>>3&7,V=T>>6;for(let q=N;q<H;q++)for(let rt=w;rt<g;rt++){let lt=(q*r+rt)*3;m[lt]=O,m[lt+1]=k,m[lt+2]=V}}}return{m:r,n:o,u:a,v:l,z:_,doses:m}}function Ac(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(o)),c=(l*n.m+a)*3;i[s]=n.doses[c],i[s+1]=n.doses[c+1],i[s+2]=n.doses[c+2];let p=l*(n.m+1)+a,m=r-a,f=o-l,_=n.m+1,h=n.z;return(h[p]*(1-m)+h[p+1]*m)*(1-f)+(h[p+_]*(1-m)+h[p+_+1]*m)*f}function Gu(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],o=[];for(let l of[t,t+n.edge])for(let c of[0,s])r.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function a(l,c,p,m){o.push(l,c,p,p,m,l)}for(let l=0;l<4;l++){let c=(l+1)%4;a(l,c,c+8,l+8),a(l+4,l+12,c+12,c+4),a(l,l+4,c+4,c),a(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(o)}}function Ec(n,t,e,i){let{m:s,n:r,u:o,v:a,doses:l}=n,c=t.compact?Sc(n,e,...vr(t,n)):[],p=t.shape===1;if(!t.compact){let x=new Map;for(let u=0;u<r;u++){let d=new Map,M=-1,v=-1;for(let b=0;b<=s;b++){let P=(b+u*s)*3,S=0;if(b<s&&l[P+e]&&(!p||((Math.abs(b+.5-s/2)+.5)*2/s)**2+((Math.abs(u+.5-r/2)+.5)*2/r)**2<=1)&&(S=8*((e?l[P]:0)+(e>1?l[P+1]:0))+l[P+e]),v!==S){if(M>=0&&v>0){let E=(M*(s+1)+b)*64+v,N=x.get(E);N!==void 0?c[N+3]=u+1:(N=c.length,c.push(M,b,u,u+1,v)),d.set(E,N)}v=S,M=b}}x=d}}let m=c.length/5;if(!m)return null;let f=new Float32Array(m*24),_=new Uint32Array(m*36),h=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let x=0;x<m;x++){let u=x*5,d=o*(c[u]/s-.5),M=o*(c[u+1]/s-.5),v=a*(c[u+2]/r-.5),b=a*(c[u+3]/r-.5),P=c[u+4],S=i+.2+(P>>3)*.1,E=S+P%8*.1;f.set([d,v,S,M,v,S,M,b,S,d,b,S,d,v,E,M,v,E,M,b,E,d,b,E],24*x);for(let N=0;N<36;N++)_[x*36+N]=8*x+h[N]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:f,t:_}}function Cc(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(Gu(n,i));for(let r=0;r<3;r++)if(n.lazy){let o=r;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&s.push({idx:r+1,make:()=>Ec(t,n,r,i)})}else{let o=Ec(t,n,r,i);o&&s.push(o)}return s}function Pn(n,t=!1){if(n.colour&&!t){let p=On(n);return{m:p.m,n:p.n,step:p.u/p.m,limited:!1}}let e=ve(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/a)),c=Math.max(16,Math.floor(s/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:a>o+5e-6}}function br(n,t,e=!1,i=!0){let{h:s,w:r,R:o,ri:a,D:l,zi:c,circle:p,tube:m}=ve(n),{m:f,n:_}=Pn(n,e),h,x,u=0,d=0,M=!!n.colour;if(M&&!e){if(m){let C=ve(n),T={...n,shape:0,w:C.lightWidth,h:C.h,vertical:!1,lazy:!1},O=br(T,t,!1,i),k=ve(T).D,V=(rt,lt,X)=>{let it=2*an*rt/C.lightWidth,pt=C.ri+X-k;return[pt*Math.sin(it),-pt*Math.cos(it),C.zi+lt+C.h/2]},q=O.pieces.map(rt=>Ho(rt,V,{seamWidth:C.lightWidth}));return{...O,orient:"z",pieces:q,mono:Vo(q)}}let F=Go(n,t),D=yr(n,F,l,p||!i),R=i?Cc(n,F,D,l):[{idx:3,...D}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:D,pieces:R}}let v=M?new Uint8Array((f+1)*(_+1)*3):null,b=(F,D)=>Math.max(0,Math.min(t.w-1,Math.round(F*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-D)*(t.h-1)))),P=M?Go(n,t,!0):null;function S(F,D,R){if(R<=n.band+1e-4)return n.edge;if(M)return Ac(P,(F-.5)*(m?ve(n).lightWidth:r)/P.u+.5,(D-.5)*s/P.v+.5,v,u);let C=t.p[b(F,D)]/255,T=n.lo+(1-C)*(n.hi-n.lo);return n.edge+(T-n.edge)*Math.min(1,(R-n.band)/(m?.85:Math.max(.115,n.pitch)))}if(!M&&!e&&(n.compact||f*_>36e5)){let F=Tc(n,ve(n),f,_,S);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:F,pieces:[{idx:3,...F}]}}let E=(F,D,R)=>(h[u++]=F,h[u++]=D,h[u++]=R,u/3-1),N=(F,D,R)=>{x[d++]=F,x[d++]=D,x[d++]=R},H=(F,D,R,C)=>{N(F,R,C),N(F,C,D)},y=[];if(p){let F=Math.ceil(f/2),D=Array.from({length:F},(k,V)=>4*Math.ceil(an*(V+1)*.5)),R=D.reduce((k,V)=>k+V,0),C=D[F-1];h=new Float32Array(3*(2+R+C)),x=new Uint32Array(3*(2*R+2*C)),E(0,0,l+S(.5,.5,o));let T=0,O=0;for(let k=0;k<F;k++){let V=u/3,q=o*(k+1)/F,rt=D[k];for(let lt=0;lt<rt;lt++){let X=2*an*lt/rt,it=q*Math.cos(X),pt=q*Math.sin(X);E(it,pt,l+S(it/r+.5,pt/r+.5,o-q))}if(k){let lt=0,X=0;for(;lt<O||X<rt;)(X+1)*O<=(lt+1)*rt?(N(T+lt%O,V+X%rt,V+(X+1)%rt),X++):(N(T+lt%O,V+X%rt,T+(lt+1)%O),lt++)}else for(let lt=0;lt<rt;lt++)N(0,V+lt,V+(lt+1)%rt);O=rt,T=V}for(let k=0;k<C;k++)y.push(T+k)}else{let F=m?new Float64Array(f):null,D=m?f:f+1,R=2*(f+_),C=D*(_+1)+(m?2*f:R+1);h=new Float32Array(C*3),x=new Uint32Array(3*(2*f*_+(m?6*f:3*R)));for(let T=0;T<=_;T++)for(let O=0;O<D;O++){let k=O/f,V=T/_;if(m){let q=S(k,V,s*Math.min(V,1-V)),rt=Math.max(0,s*(1-V)-n.band),lt=T?Math.min(F[O]+.92*s/_,Math.max(q,n.edge-.92*rt)):n.edge;F[O]=lt;let X=2*an*(k-.5),it=a+lt;E(it*Math.sin(X),-it*Math.cos(X),c+V*s)}else E((k-.5)*r,(V-.5)*s,l+S(k,V,Math.min(r*Math.min(k,1-k),s*Math.min(V,1-V))));if(T<_&&O<f){let q=T*D+O,rt=T*D+(O+1)%D;N(q,rt,q+D),N(rt,rt+D,q+D)}}if(m){let T=u/3;for(let O=0;O<2;O++)for(let k=0;k<f;k++){let V=2*an*(k/f-.5);E(a*Math.sin(V),-a*Math.cos(V),c+O*s)}for(let O=0;O<f;O++){let k=(O+1)%f,V=T+O,q=T+k;H(O,k,V,q),H(_*f+k,_*f+O,q+f,V+f),N(V,V+f,q),N(q,V+f,q+f)}}else{for(let T=0;T<f;T++)y.push(T);for(let T=0;T<_;T++)y.push(T*D+f);for(let T=f;T>0;T--)y.push(_*D+T);for(let T=_;T>0;T--)y.push(T*D)}}if(!m){let F=u/3;for(let R of y)E(h[3*R],h[3*R+1],l);let D=E(0,0,l);for(let R=0;R<y.length;R++){let C=(R+1)%y.length;H(y[R],y[C],F+R,F+C),N(D,F+C,F+R)}}if(u!==h.length||d!==x.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:h,t:x,ink:v},pieces:[{idx:3,v:h,t:x}]}}function Wo(n){let t=Pn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=Pn({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,o=e/(s.m*s.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function Mr(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...Fs(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Zi="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",Si=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function Fs(n){let t=ve(n);return t.tea?[["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",on[n.style]],["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?gn:mn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,Si(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Xo(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape===2&&n.style===5&&n.grain>0?"normal(auto)":""}function qo(n){return n.shape===2&&!n.kit&&!!n.mounts&&!n.calibration}function Os(n){let t=ve(n),e=Pn(n),i=new Map;if(n.colour){let s=On(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${Ke[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Rn}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${Ke[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+rc(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+Fe(t.A*2)+" \xD7 "+Fe(t.zt+3.75):Fe(t.A*2)+" \xD7 "+Fe(t.B*2)+" \xD7 "+Fe(t.F)} without stand
Pattern   ${on[n.style]} | ${(t.tube?gn:mn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+Fe(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${Mi(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape===2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Xo(n)?"The Simple stand requests "+(n.shape===2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${qo(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":Si(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${Zi}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function Rc(n,t,e,i,s){let r=hr(n)(t,e,i,.5),o=r&7,a=r>>3&7,l=r>>6;return[280*s*Math.exp(-.3*o-.052*a-.028*l),269*s*Math.exp(-.045*o-.55*a-.045*l),252*s*Math.exp(-.035*o-.053*a-1.045*l)]}function Bs(n){let t=ve(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,Rn],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var ks=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Yo(n,t,e){let i=ve(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${Ke[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${Ke[n.shape]}</h1>${i.tea?"<p>"+Rn+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:Si(i.tube)} \u2197</a><p>${Zi}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${Bs(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${ks(o)}</b> \xB7 ${ks(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${Fs(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${ks(a)}</td><td>${ks(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${ks(t)}</pre></html>`}var Gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wu=0,Pc=1,Xu=2;var Ph=1,qu=2,Gn=3,pi=0,ze=1,Wn=2,di=0,us=1,Ic=2,Lc=3,Dc=4,Yu=5,Li=100,Zu=101,ju=102,$u=103,Ku=104,Ju=200,Qu=201,td=202,ed=203,Ta=204,Ea=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,ld=212,cd=213,hd=214,Aa=0,Ca=1,Ra=2,ms=3,Pa=4,Ia=5,La=6,Da=7,Ih=0,ud=1,dd=2,fi=0,fd=1,pd=2,md=3,gd=4,_d=5,xd=6,yd=7;var Lh=300,gs=301,_s=302,Ua=303,Na=304,yo=306,Fa=1e3,Ni=1001,Oa=1002,un=1003,vd=1004;var wr=1005;var Mn=1006,Zo=1007;var Fi=1008;var Zn=1009,Dh=1010,Uh=1011,$s=1012,Bl=1013,Oi=1014,Xn=1015,ir=1016,zl=1017,Hl=1018,xs=1020,Nh=35902,Fh=1021,Oh=1022,wn=1023,kh=1024,Bh=1025,ds=1026,ys=1027,zh=1028,Vl=1029,Hh=1030,Gl=1031;var Wl=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,ka=35840,Ba=35841,za=35842,Ha=35843,Va=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,ja=37812,$a=37813,Ka=37814,Ja=37815,Qa=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,jr=36492,rl=36494,ol=36495,Vh=36283,al=36284,ll=36285,cl=36286;var Kr=2300,hl=2301,jo=2302,Uc=2400,Nc=2401,Fc=2402;var bd=3200,Md=3201;var Gh=0,wd=1,Ln="",hn="srgb",_i="srgb-linear",Xl="display-p3",vo="display-p3-linear",Jr="linear",_e="srgb",Qr="rec709",to="p3";var ji=7680;var Oc=519,Sd=512,Td=513,Ed=514,Wh=515,Ad=516,Cd=517,Rd=518,Pd=519,kc=35044;var Bc="300 es",qn=2e3,eo=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=1234567,Ys=Math.PI/180,Ks=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function ql(n,t){return(n%t+t)%t}function Id(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ld(n,t,e){return n!==t?(e-n)/(t-n):0}function Zs(n,t,e){return(1-e)*n+e*t}function Dd(n,t,e,i){return Zs(n,t,1-Math.exp(-e*i))}function Ud(n,t=1){return t-Math.abs(ql(n,t*2)-t)}function Nd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Od(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kd(n,t){return n+Math.random()*(t-n)}function Bd(n){return n*(.5-Math.random())}function zd(n){n!==void 0&&(zc=n);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hd(n){return n*Ys}function Vd(n){return n*Ks}function Gd(n){return(n&n-1)===0&&n!==0}function Wd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qd(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),p=o((t+i)/2),m=r((t-i)/2),f=o((t-i)/2),_=r((i-t)/2),h=o((i-t)/2);switch(s){case"XYX":n.set(a*p,l*m,l*f,a*c);break;case"YZY":n.set(l*f,a*p,l*m,a*c);break;case"ZXZ":n.set(l*m,l*f,a*p,a*c);break;case"XZX":n.set(a*p,l*h,l*_,a*c);break;case"YXY":n.set(l*_,a*p,l*h,a*c);break;case"ZYZ":n.set(l*h,l*_,a*p,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xh={DEG2RAD:Ys,RAD2DEG:Ks,generateUUID:Es,clamp:Be,euclideanModulo:ql,mapLinear:Id,inverseLerp:Ld,lerp:Zs,damp:Dd,pingpong:Ud,smoothstep:Nd,smootherstep:Fd,randInt:Od,randFloat:kd,randFloatSpread:Bd,seededRandom:zd,degToRad:Hd,radToDeg:Vd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:Ge,denormalize:cs},Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=l,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],p=i[4],m=i[7],f=i[2],_=i[5],h=i[8],x=s[0],u=s[3],d=s[6],M=s[1],v=s[4],b=s[7],P=s[2],S=s[5],E=s[8];return r[0]=o*x+a*M+l*P,r[3]=o*u+a*v+l*S,r[6]=o*d+a*b+l*E,r[1]=c*x+p*M+m*P,r[4]=c*u+p*v+m*S,r[7]=c*d+p*b+m*E,r[2]=f*x+_*M+h*P,r[5]=f*u+_*v+h*S,r[8]=f*d+_*b+h*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],m=p*o-a*c,f=a*l-p*r,_=c*r-o*l,h=e*m+i*f+s*_;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/h;return t[0]=m*x,t[1]=(s*c-p*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(p*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=_*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new ne;function qh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=no("canvas");return n.style.display="block",n}var Hc={};function $r(n){n in Hc||(Hc[n]=!0,console.warn(n))}function Zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function jd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Vc=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zs={[_i]:{transfer:Jr,primaries:Qr,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[hn]:{transfer:_e,primaries:Qr,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vo]:{transfer:Jr,primaries:to,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc)},[Xl]:{transfer:_e,primaries:to,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc).convertLinearToSRGB()}},Kd=new Set([_i,vo]),ce={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Kd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=zs[t].toReference,s=zs[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return zs[n].primaries},getTransfer:function(n){return n===Ln?Jr:zs[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(zs[t].luminanceCoefficients)}};function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $i,ul=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=no("canvas")),$i.width=t.width,$i.height=t.height;let i=$i.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,en=class n extends jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=Mn,o=Fi,a=wn,l=Zn,c=n.DEFAULT_ANISOTROPY,p=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Es(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Lh;en.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],p=l[4],m=l[8],f=l[1],_=l[5],h=l[9],x=l[2],u=l[6],d=l[10];if(Math.abs(p-f)<.01&&Math.abs(m-x)<.01&&Math.abs(h-u)<.01){if(Math.abs(p+f)<.1&&Math.abs(m+x)<.1&&Math.abs(h+u)<.1&&Math.abs(c+_+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,b=(_+1)/2,P=(d+1)/2,S=(p+f)/4,E=(m+x)/4,N=(h+u)/4;return v>b&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=E/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=N/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=E/r,s=N/r),this.set(i,s,r,e),this}let M=Math.sqrt((u-h)*(u-h)+(m-x)*(m-x)+(f-p)*(f-p));return Math.abs(M)<.001&&(M=1),this.x=(u-h)/M,this.y=(m-x)/M,this.z=(f-p)/M,this.w=Math.acos((c+_+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends jn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends dl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},so=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],p=i[s+2],m=i[s+3],f=r[o+0],_=r[o+1],h=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=p,t[e+3]=m;return}if(a===1){t[e+0]=f,t[e+1]=_,t[e+2]=h,t[e+3]=x;return}if(m!==x||l!==f||c!==_||p!==h){let u=1-a,d=l*f+c*_+p*h+m*x,M=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let P=Math.sqrt(v),S=Math.atan2(P,d*M);u=Math.sin(u*S)/P,a=Math.sin(a*S)/P}let b=a*M;if(l=l*u+f*b,c=c*u+_*b,p=p*u+h*b,m=m*u+x*b,u===1-a){let P=1/Math.sqrt(l*l+c*c+p*p+m*m);l*=P,c*=P,p*=P,m*=P}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],p=i[s+3],m=r[o],f=r[o+1],_=r[o+2],h=r[o+3];return t[e]=a*h+p*m+l*_-c*f,t[e+1]=l*h+p*f+c*m-a*_,t[e+2]=c*h+p*_+a*f-l*m,t[e+3]=p*h-a*m-l*f-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),p=a(s/2),m=a(r/2),f=l(i/2),_=l(s/2),h=l(r/2);switch(o){case"XYZ":this._x=f*p*m+c*_*h,this._y=c*_*m-f*p*h,this._z=c*p*h+f*_*m,this._w=c*p*m-f*_*h;break;case"YXZ":this._x=f*p*m+c*_*h,this._y=c*_*m-f*p*h,this._z=c*p*h-f*_*m,this._w=c*p*m+f*_*h;break;case"ZXY":this._x=f*p*m-c*_*h,this._y=c*_*m+f*p*h,this._z=c*p*h+f*_*m,this._w=c*p*m-f*_*h;break;case"ZYX":this._x=f*p*m-c*_*h,this._y=c*_*m+f*p*h,this._z=c*p*h-f*_*m,this._w=c*p*m+f*_*h;break;case"YZX":this._x=f*p*m+c*_*h,this._y=c*_*m+f*p*h,this._z=c*p*h-f*_*m,this._w=c*p*m-f*_*h;break;case"XZY":this._x=f*p*m-c*_*h,this._y=c*_*m-f*p*h,this._z=c*p*h+f*_*m,this._w=c*p*m+f*_*h;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],m=e[10],f=i+a+m;if(f>0){let _=.5/Math.sqrt(f+1);this._w=.25/_,this._x=(p-l)*_,this._y=(r-c)*_,this._z=(o-s)*_}else if(i>a&&i>m){let _=2*Math.sqrt(1+i-a-m);this._w=(p-l)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+c)/_}else if(a>m){let _=2*Math.sqrt(1+a-i-m);this._w=(r-c)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(l+p)/_}else{let _=2*Math.sqrt(1+m-i-a);this._w=(o-s)/_,this._x=(r+c)/_,this._y=(l+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-i*c,this._z=r*p+o*c+i*l-s*a,this._w=o*p-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*i+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),p=Math.atan2(c,a),m=Math.sin((1-e)*p)/c,f=Math.sin(e*p)/c;return this._w=o*m+this._w*f,this._x=i*m+this._x*f,this._y=s*m+this._y*f,this._z=r*m+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+l*c+o*m-a*p,this.y=i+l*p+a*c-r*m,this.z=s+l*m+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new K,Wc=new Sn,Kn=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Tr.subVectors(this.max,Hs),Ki.subVectors(t.a,Hs),Ji.subVectors(t.b,Hs),Qi.subVectors(t.c,Hs),ri.subVectors(Ji,Ki),oi.subVectors(Qi,Ji),Ti.subVectors(Ki,Qi);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return!ta(e,Ki,Ji,Qi,Tr)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,Ki,Ji,Qi,Tr))?!1:(Er.crossVectors(ri,oi),e=[Er.x,Er.y,Er.z],ta(e,Ki,Ji,Qi,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new K,new K,new K,new K,new K,new K,new K,new K],xn=new K,Sr=new Kn,Ki=new K,Ji=new K,Qi=new K,ri=new K,oi=new K,Ti=new K,Hs=new K,Tr=new K,Er=new K,Ei=new K;function ta(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ei.fromArray(n,r);let a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),p=i.dot(Ei);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var tf=new Kn,Vs=new K,ea=new K,Js=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(ea)),this.expandByPoint(Vs.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new K,na=new K,Ar=new K,ai=new K,ia=new K,Cr=new K,sa=new K,Qs=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){na.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(na);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=ai.dot(this.direction),l=-ai.dot(Ar),c=ai.lengthSq(),p=Math.abs(1-o*o),m,f,_,h;if(p>0)if(m=o*l-a,f=o*a-l,h=r*p,m>=0)if(f>=-h)if(f<=h){let x=1/p;m*=x,f*=x,_=m*(m+o*f+2*a)+f*(o*m+f+2*l)+c}else f=r,m=Math.max(0,-(o*f+a)),_=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(o*f+a)),_=-m*m+f*(f+2*l)+c;else f<=-h?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-l),r),_=-m*m+f*(f+2*l)+c):f<=h?(m=0,f=Math.min(Math.max(-r,-l),r),_=f*(f+2*l)+c):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-l),r),_=-m*m+f*(f+2*l)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),_=-m*m+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(na).addScaledVector(Ar,f),_}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),p>=0?(r=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(r=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){ia.subVectors(e,t),Cr.subVectors(i,t),sa.crossVectors(ia,Cr);let o=this.direction.dot(sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);let l=a*this.direction.dot(Cr.crossVectors(ai,Cr));if(l<0)return null;let c=a*this.direction.dot(ia.cross(ai));if(c<0||l+c>o)return null;let p=-a*ai.dot(sa);return p<0?null:this.at(p/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,s,r,o,a,l,c,p,m,f,_,h,x,u){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,p,m,f,_,h,x,u)}set(t,e,i,s,r,o,a,l,c,p,m,f,_,h,x,u){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=p,d[10]=m,d[14]=f,d[3]=_,d[7]=h,d[11]=x,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),o=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*p,_=o*m,h=a*p,x=a*m;e[0]=l*p,e[4]=-l*m,e[8]=c,e[1]=_+h*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=h+_*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*p,_=l*m,h=c*p,x=c*m;e[0]=f+x*a,e[4]=h*a-_,e[8]=o*c,e[1]=o*m,e[5]=o*p,e[9]=-a,e[2]=_*a-h,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*p,_=l*m,h=c*p,x=c*m;e[0]=f-x*a,e[4]=-o*m,e[8]=h+_*a,e[1]=_+h*a,e[5]=o*p,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*p,_=o*m,h=a*p,x=a*m;e[0]=l*p,e[4]=h*c-_,e[8]=f*c+x,e[1]=l*m,e[5]=x*c+f,e[9]=_*c-h,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,_=o*c,h=a*l,x=a*c;e[0]=l*p,e[4]=x-f*m,e[8]=h*m+_,e[1]=m,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=_*m+h,e[10]=f-x*m}else if(t.order==="XZY"){let f=o*l,_=o*c,h=a*l,x=a*c;e[0]=l*p,e[4]=-m,e[8]=c*p,e[1]=f*m+x,e[5]=o*p,e[9]=_*m-h,e[2]=h*m-_,e[6]=a*p,e[10]=x*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,i){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),li.crossVectors(i,Qe),li.lengthSq()===0&&(Math.abs(i.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),li.crossVectors(i,Qe)),li.normalize(),Rr.crossVectors(Qe,li),s[0]=li.x,s[4]=Rr.x,s[8]=Qe.x,s[1]=li.y,s[5]=Rr.y,s[9]=Qe.y,s[2]=li.z,s[6]=Rr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],p=i[1],m=i[5],f=i[9],_=i[13],h=i[2],x=i[6],u=i[10],d=i[14],M=i[3],v=i[7],b=i[11],P=i[15],S=s[0],E=s[4],N=s[8],H=s[12],y=s[1],w=s[5],g=s[9],F=s[13],D=s[2],R=s[6],C=s[10],T=s[14],O=s[3],k=s[7],V=s[11],q=s[15];return r[0]=o*S+a*y+l*D+c*O,r[4]=o*E+a*w+l*R+c*k,r[8]=o*N+a*g+l*C+c*V,r[12]=o*H+a*F+l*T+c*q,r[1]=p*S+m*y+f*D+_*O,r[5]=p*E+m*w+f*R+_*k,r[9]=p*N+m*g+f*C+_*V,r[13]=p*H+m*F+f*T+_*q,r[2]=h*S+x*y+u*D+d*O,r[6]=h*E+x*w+u*R+d*k,r[10]=h*N+x*g+u*C+d*V,r[14]=h*H+x*F+u*T+d*q,r[3]=M*S+v*y+b*D+P*O,r[7]=M*E+v*w+b*R+P*k,r[11]=M*N+v*g+b*C+P*V,r[15]=M*H+v*F+b*T+P*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],m=t[6],f=t[10],_=t[14],h=t[3],x=t[7],u=t[11],d=t[15];return h*(+r*l*m-s*c*m-r*a*f+i*c*f+s*a*_-i*l*_)+x*(+e*l*_-e*c*f+r*o*f-s*o*_+s*c*p-r*l*p)+u*(+e*c*m-e*a*_-r*o*m+i*o*_+r*a*p-i*c*p)+d*(-s*a*p-e*l*m+e*a*f+s*o*m-i*o*f+i*l*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],m=t[9],f=t[10],_=t[11],h=t[12],x=t[13],u=t[14],d=t[15],M=m*u*c-x*f*c+x*l*_-a*u*_-m*l*d+a*f*d,v=h*f*c-p*u*c-h*l*_+o*u*_+p*l*d-o*f*d,b=p*x*c-h*m*c+h*a*_-o*x*_-p*a*d+o*m*d,P=h*m*l-p*x*l-h*a*f+o*x*f+p*a*u-o*m*u,S=e*M+i*v+s*b+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=M*E,t[1]=(x*f*r-m*u*r-x*s*_+i*u*_+m*s*d-i*f*d)*E,t[2]=(a*u*r-x*l*r+x*s*c-i*u*c-a*s*d+i*l*d)*E,t[3]=(m*l*r-a*f*r-m*s*c+i*f*c+a*s*_-i*l*_)*E,t[4]=v*E,t[5]=(p*u*r-h*f*r+h*s*_-e*u*_-p*s*d+e*f*d)*E,t[6]=(h*l*r-o*u*r-h*s*c+e*u*c+o*s*d-e*l*d)*E,t[7]=(o*f*r-p*l*r+p*s*c-e*f*c-o*s*_+e*l*_)*E,t[8]=b*E,t[9]=(h*m*r-p*x*r-h*i*_+e*x*_+p*i*d-e*m*d)*E,t[10]=(o*x*r-h*a*r+h*i*c-e*x*c-o*i*d+e*a*d)*E,t[11]=(p*a*r-o*m*r-p*i*c+e*m*c+o*i*_-e*a*_)*E,t[12]=P*E,t[13]=(p*x*s-h*m*s+h*i*f-e*x*f-p*i*u+e*m*u)*E,t[14]=(h*a*s-o*x*s-h*i*l+e*x*l+o*i*u-e*a*u)*E,t[15]=(o*m*s-p*a*s+p*i*l-e*m*l-o*i*f+e*a*f)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+i,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,p=o+o,m=a+a,f=r*c,_=r*p,h=r*m,x=o*p,u=o*m,d=a*m,M=l*c,v=l*p,b=l*m,P=i.x,S=i.y,E=i.z;return s[0]=(1-(x+d))*P,s[1]=(_+b)*P,s[2]=(h-v)*P,s[3]=0,s[4]=(_-b)*S,s[5]=(1-(f+d))*S,s[6]=(u+M)*S,s[7]=0,s[8]=(h+v)*E,s[9]=(u-M)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),o=ts.set(s[4],s[5],s[6]).length(),a=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let c=1/r,p=1/o,m=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=p,yn.elements[5]*=p,yn.elements[6]*=p,yn.elements[8]*=m,yn.elements[9]*=m,yn.elements[10]*=m,e.setFromRotationMatrix(yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn){let l=this.elements,c=2*r/(e-t),p=2*r/(i-s),m=(e+t)/(e-t),f=(i+s)/(i-s),_,h;if(a===qn)_=-(o+r)/(o-r),h=-2*o*r/(o-r);else if(a===eo)_=-o/(o-r),h=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn){let l=this.elements,c=1/(e-t),p=1/(i-s),m=1/(o-r),f=(e+t)*c,_=(i+s)*p,h,x;if(a===qn)h=(o+r)*m,x=-2*m;else if(a===eo)h=r*m,x=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*p,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=x,l[14]=-h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ts=new K,yn=new xe,ef=new K(0,0,0),nf=new K(1,1,1),li=new K,Rr=new K,Qe=new K,Xc=new xe,qc=new Sn,Dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],m=s[2],f=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sf=0,Yc=new K,es=new Sn,zn=new xe,Pr=new K,Gs=new K,rf=new K,of=new Sn,Zc=new K(1,0,0),jc=new K(0,1,0),$c=new K(0,0,1),Kc={type:"added"},af={type:"removed"},ns={type:"childadded",child:null},ra={type:"childremoved",child:null},Xe=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Dn,i=new Sn,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ne}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pr.copy(t):Pr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Gs,Pr,this.up):zn.lookAt(Pr,Gs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(zn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),m=o(t.shapes),f=o(t.skeletons),_=o(t.animations),h=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),m.length>0&&(i.shapes=m),f.length>0&&(i.skeletons=f),_.length>0&&(i.animations=_),h.length>0&&(i.nodes=h)}return i.object=s,i;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new K(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new K,Hn=new K,oa=new K,Vn=new K,is=new K,ss=new K,Jc=new K,aa=new K,la=new K,ca=new K,ha=new de,ua=new de,da=new de,Di=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vn.subVectors(s,e),Hn.subVectors(i,e),oa.subVectors(t,e);let o=vn.dot(vn),a=vn.dot(Hn),l=vn.dot(oa),c=Hn.dot(Hn),p=Hn.dot(oa),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,_=(c*l-a*p)*f,h=(o*p-a*l)*f;return r.set(1-_-h,h,_)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ha.setScalar(0),ua.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,i),da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ha,r.x),o.addScaledVector(ua,r.y),o.addScaledVector(da,r.z),o}static isFrontFacing(t,e,i,s){return vn.subVectors(i,e),Hn.subVectors(t,e),vn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),vn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;is.subVectors(s,i),ss.subVectors(r,i),aa.subVectors(t,i);let l=is.dot(aa),c=ss.dot(aa);if(l<=0&&c<=0)return e.copy(i);la.subVectors(t,s);let p=is.dot(la),m=ss.dot(la);if(p>=0&&m<=p)return e.copy(s);let f=l*m-p*c;if(f<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(is,o);ca.subVectors(t,r);let _=is.dot(ca),h=ss.dot(ca);if(h>=0&&_<=h)return e.copy(r);let x=_*c-l*h;if(x<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(ss,a);let u=p*h-_*m;if(u<=0&&m-p>=0&&_-h>=0)return Jc.subVectors(r,s),a=(m-p)/(m-p+(_-h)),e.copy(s).addScaledVector(Jc,a);let d=1/(u+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(is,o).addScaledVector(ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function fa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=ql(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fa(o,r,t+1/3),this.g=fa(o,r,t),this.b=fa(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=Yh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ce.fromWorkingColorSpace(ke.copy(this),t),Math.round(Be(ke.r*255,0,255))*65536+Math.round(Be(ke.g*255,0,255))*256+Math.round(Be(ke.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(ke.copy(this),e);let i=ke.r,s=ke.g,r=ke.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=p<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=hn){ce.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,i=ke.g,s=ke.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ir);let i=Zs(ci.h,Ir.h,e),s=Zs(ci.s,Ir.s,e),r=Zs(ci.l,Ir.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new ie;ie.NAMES=Yh;var lf=0,ki=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=us,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ea,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ta&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==Li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new K,Lr=new Jt,Ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=cs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var oo=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ao=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yn=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},cf=0,cn=new xe,pa=new Xe,rs=new K,tn=new Kn,Ws=new Kn,De=new K,Jn=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?ao:oo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Yn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(tn.min,Ws.min),tn.expandByPoint(De),De.addVectors(tn.max,Ws.max),tn.expandByPoint(De)):(tn.expandByPoint(Ws.min),tn.expandByPoint(Ws.max))}tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)De.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),De.add(rs)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<i.count;N++)a[N]=new K,l[N]=new K;let c=new K,p=new K,m=new K,f=new Jt,_=new Jt,h=new Jt,x=new K,u=new K;function d(N,H,y){c.fromBufferAttribute(i,N),p.fromBufferAttribute(i,H),m.fromBufferAttribute(i,y),f.fromBufferAttribute(r,N),_.fromBufferAttribute(r,H),h.fromBufferAttribute(r,y),p.sub(c),m.sub(c),_.sub(f),h.sub(f);let w=1/(_.x*h.y-h.x*_.y);isFinite(w)&&(x.copy(p).multiplyScalar(h.y).addScaledVector(m,-_.y).multiplyScalar(w),u.copy(m).multiplyScalar(_.x).addScaledVector(p,-h.x).multiplyScalar(w),a[N].add(x),a[H].add(x),a[y].add(x),l[N].add(u),l[H].add(u),l[y].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,H=M.length;N<H;++N){let y=M[N],w=y.start,g=y.count;for(let F=w,D=w+g;F<D;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new K,b=new K,P=new K,S=new K;function E(N){P.fromBufferAttribute(s,N),S.copy(P);let H=a[N];v.copy(H),v.sub(P.multiplyScalar(P.dot(H))).normalize(),b.crossVectors(S,H);let w=b.dot(l[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,w)}for(let N=0,H=M.length;N<H;++N){let y=M[N],w=y.start,g=y.count;for(let F=w,D=w+g;F<D;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,_=i.count;f<_;f++)i.setXYZ(f,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,p=new K,m=new K;if(t)for(let f=0,_=t.count;f<_;f+=3){let h=t.getX(f+0),x=t.getX(f+1),u=t.getX(f+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,u),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),a.fromBufferAttribute(i,h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,u),a.add(p),l.add(p),c.add(p),i.setXYZ(h,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,_=e.count;f<_;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,r),m.subVectors(s,r),p.cross(m),i.setXYZ(f+0,p.x,p.y,p.z),i.setXYZ(f+1,p.x,p.y,p.z),i.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){let c=a.array,p=a.itemSize,m=a.normalized,f=new c.constructor(l.length*p),_=0,h=0;for(let x=0,u=l.length;x<u;x++){a.isInterleavedBufferAttribute?_=l[x]*a.data.stride+a.offset:_=l[x]*p;for(let d=0;d<p;d++)f[h++]=c[_++]}return new Ue(f,p,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let p=0,m=c.length;p<m;p++){let f=c[p],_=t(f,i);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let m=0,f=c.length;m<f;m++){let _=c[m];p.push(_.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],m=r[c];for(let f=0,_=m.length;f<_;f++)p.push(m[f].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new xe,Ai=new Qs,Dr=new Js,th=new K,Ur=new K,Nr=new K,Fr=new K,ma=new K,Or=new K,eh=new K,kr=new K,fe=class extends Xe{constructor(t=new Jn,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let p=a[l],m=r[l];p!==0&&(ma.fromBufferAttribute(m,t),o?Or.addScaledVector(ma,p):Or.addScaledVector(ma.sub(e),p))}e.add(Or)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Dr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Dr,th)===null||Ai.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Ai.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,f=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,x=f.length;h<x;h++){let u=f[h],d=o[u.materialIndex],M=Math.max(u.start,_.start),v=Math.min(a.count,Math.min(u.start+u.count,_.start+_.count));for(let b=M,P=v;b<P;b+=3){let S=a.getX(b),E=a.getX(b+1),N=a.getX(b+2);s=Br(this,d,t,i,c,p,m,S,E,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let h=Math.max(0,_.start),x=Math.min(a.count,_.start+_.count);for(let u=h,d=x;u<d;u+=3){let M=a.getX(u),v=a.getX(u+1),b=a.getX(u+2);s=Br(this,o,t,i,c,p,m,M,v,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,x=f.length;h<x;h++){let u=f[h],d=o[u.materialIndex],M=Math.max(u.start,_.start),v=Math.min(l.count,Math.min(u.start+u.count,_.start+_.count));for(let b=M,P=v;b<P;b+=3){let S=b,E=b+1,N=b+2;s=Br(this,d,t,i,c,p,m,S,E,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let h=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let u=h,d=x;u<d;u+=3){let M=u,v=u+1,b=u+2;s=Br(this,o,t,i,c,p,m,M,v,b),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function hf(n,t,e,i,s,r,o,a){let l;if(t.side===ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===pi,a),l===null)return null;kr.copy(a),kr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:n}}function Br(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ur),n.getVertexPosition(l,Nr),n.getVertexPosition(c,Fr);let p=hf(n,t,e,i,Ur,Nr,Fr,eh);if(p){let m=new K;Di.getBarycoord(eh,Ur,Nr,Fr,m),s&&(p.uv=Di.getInterpolatedAttribute(s,a,l,c,m,new Jt)),r&&(p.uv1=Di.getInterpolatedAttribute(r,a,l,c,m,new Jt)),o&&(p.normal=Di.getInterpolatedAttribute(o,a,l,c,m,new K),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new K,materialIndex:0};Di.getNormal(Ur,Nr,Fr,f.normal),p.face=f,p.barycoord=m}return p}var Bi=class n extends Jn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],p=[],m=[],f=0,_=0;h("z","y","x",-1,-1,i,e,t,o,r,0),h("z","y","x",1,-1,i,e,-t,o,r,1),h("x","z","y",1,1,t,i,e,s,o,2),h("x","z","y",1,-1,t,i,-e,s,o,3),h("x","y","z",1,-1,t,e,i,s,r,4),h("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yn(c,3)),this.setAttribute("normal",new Yn(p,3)),this.setAttribute("uv",new Yn(m,2));function h(x,u,d,M,v,b,P,S,E,N,H){let y=b/E,w=P/N,g=b/2,F=P/2,D=S/2,R=E+1,C=N+1,T=0,O=0,k=new K;for(let V=0;V<C;V++){let q=V*w-F;for(let rt=0;rt<R;rt++){let lt=rt*y-g;k[x]=lt*M,k[u]=q*v,k[d]=D,c.push(k.x,k.y,k.z),k[x]=0,k[u]=0,k[d]=S>0?1:-1,p.push(k.x,k.y,k.z),m.push(rt/E),m.push(1-V/N),T+=1}}for(let V=0;V<N;V++)for(let q=0;q<E;q++){let rt=f+q+R*V,lt=f+q+R*(V+1),X=f+(q+1)+R*(V+1),it=f+(q+1)+R*V;l.push(rt,lt,it),l.push(lt,X,it),O+=6}a.addGroup(_,O,H),_+=O,f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function We(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function uf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var df={clone:vs,merge:We},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},lo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new K,nh=new Jt,ih=new Jt,Ze=class extends lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ys*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,pl=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(os,as,t,e);s.layers=this.layers,this.add(s);let r=new Ze(os,as,t,e);r.layers=this.layers,this.add(r);let o=new Ze(os,as,t,e);o.layers=this.layers,this.add(o);let a=new Ze(os,as,t,e);a.layers=this.layers,this.add(a);let l=new Ze(os,as,t,e);l.layers=this.layers,this.add(l);let c=new Ze(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,p]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,p),t.setRenderTarget(m,f,_),t.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},co=class extends en{constructor(t,e,i,s,r,o,a,l,c,p){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,i,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ml=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new co(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:di});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Mn),new pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ga=new K,mf=new K,gf=new ne,bn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ga.subVectors(i,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ga),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gf.getNormalMatrix(t),s=this.coplanarPoint(ga).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new Js,zr=new K,tr=class{constructor(t=new bn,e=new bn,i=new bn,s=new bn,r=new bn,o=new bn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],p=s[5],m=s[6],f=s[7],_=s[8],h=s[9],x=s[10],u=s[11],d=s[12],M=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,u-_,b-d).normalize(),i[1].setComponents(l+r,f+c,u+_,b+d).normalize(),i[2].setComponents(l+o,f+p,u+h,b+M).normalize(),i[3].setComponents(l-o,f-p,u-h,b-M).normalize(),i[4].setComponents(l-a,f-m,u-x,b-v).normalize(),e===qn)i[5].setComponents(l+a,f+m,u+x,b+v).normalize();else if(e===eo)i[5].setComponents(a,m,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(zr.x=s.normal.x>0?t.max.x:t.min.x,zr.y=s.normal.y>0?t.max.y:t.min.y,zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _f(n){let t=new WeakMap;function e(a,l){let c=a.array,p=a.usage,m=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,p),a.onUploadCallback();let _;if(c instanceof Float32Array)_=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=n.SHORT;else if(c instanceof Uint32Array)_=n.UNSIGNED_INT;else if(c instanceof Int32Array)_=n.INT;else if(c instanceof Int8Array)_=n.BYTE;else if(c instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){let p=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,p);else{m.sort((_,h)=>_.start-h.start);let f=0;for(let _=1;_<m.length;_++){let h=m[f],x=m[_];x.start<=h.start+h.count+1?h.count=Math.max(h.count,x.start+x.count-h.start):(++f,m[f]=x)}m.length=f+1;for(let _=0,h=m.length;_<h;_++){let x=m[_];n.bufferSubData(c,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bs=class n extends Jn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,p=l+1,m=t/a,f=e/l,_=[],h=[],x=[],u=[];for(let d=0;d<p;d++){let M=d*f-o;for(let v=0;v<c;v++){let b=v*m-r;h.push(b,-M,0),x.push(0,0,1),u.push(v/a),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let v=M+c*d,b=M+c*(d+1),P=M+1+c*(d+1),S=M+1+c*d;_.push(v,b,S),_.push(b,P,S)}this.setIndex(_),this.setAttribute("position",new Yn(h,3)),this.setAttribute("normal",new Yn(x,3)),this.setAttribute("uv",new Yn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`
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
}`,$f=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Sm=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,$m=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:xf,alphahash_pars_fragment:yf,alphamap_fragment:vf,alphamap_pars_fragment:bf,alphatest_fragment:Mf,alphatest_pars_fragment:wf,aomap_fragment:Sf,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:Af,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:kf,color_pars_vertex:Bf,color_vertex:zf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Zf,colorspace_pars_fragment:jf,envmap_fragment:$f,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hp,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:yp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:wp,map_fragment:Sp,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:Ap,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Pp,morphcolor_vertex:Ip,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Up,normal_fragment_begin:Np,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:kp,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:jp,dithering_pars_fragment:$p,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:xm,backgroundCube_vert:ym,backgroundCube_frag:vm,cube_vert:bm,cube_frag:Mm,depth_vert:wm,depth_frag:Sm,distanceRGBA_vert:Tm,distanceRGBA_frag:Em,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:km,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:jm,sprite_frag:$m},It={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},In={basic:{uniforms:We([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:We([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ie(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:We([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:We([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:We([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ie(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:We([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:We([It.points,It.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:We([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:We([It.common,It.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:We([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:We([It.sprite,It.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:We([It.common,It.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:We([It.lights,It.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};In.physical={uniforms:We([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Hr={r:0,b:0,g:0},Ri=new Dn,Km=new xe;function Jm(n,t,e,i,s,r,o){let a=new ie(0),l=r===!0?0:1,c,p,m=null,f=0,_=null;function h(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,b=h(M);b===null?d(a,l):b&&b.isColor&&(d(b,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function u(M,v){let b=h(v);b&&(b.isCubeTexture||b.mapping===yo)?(p===void 0&&(p=new fe(new Bi(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:vs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(P,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),p.material.uniforms.envMap.value=b,p.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ri)),p.material.toneMapped=ce.getTransfer(b.colorSpace)!==_e,(m!==b||f!==b.version||_!==n.toneMapping)&&(p.material.needsUpdate=!0,m=b,f=b.version,_=n.toneMapping),p.layers.enableAll(),M.unshift(p,p.geometry,p.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new fe(new bs(2,2),new Un({name:"BackgroundMaterial",uniforms:vs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(m!==b||f!==b.version||_!==n.toneMapping)&&(c.material.needsUpdate=!0,m=b,f=b.version,_=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(Hr,Zh(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:x,addToRenderList:u}}function Qm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(y,w,g,F,D){let R=!1,C=m(F,g,w);r!==C&&(r=C,c(r.object)),R=_(y,F,g,D),R&&h(y,F,g,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,b(y,w,g,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function p(y){return n.deleteVertexArray(y)}function m(y,w,g){let F=g.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let R=D[w.id];R===void 0&&(R={},D[w.id]=R);let C=R[F];return C===void 0&&(C=f(l()),R[F]=C),C}function f(y){let w=[],g=[],F=[];for(let D=0;D<e;D++)w[D]=0,g[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:g,attributeDivisors:F,object:y,attributes:{},index:null}}function _(y,w,g,F){let D=r.attributes,R=w.attributes,C=0,T=g.getAttributes();for(let O in T)if(T[O].location>=0){let V=D[O],q=R[O];if(q===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;C++}return r.attributesNum!==C||r.index!==F}function h(y,w,g,F){let D={},R=w.attributes,C=0,T=g.getAttributes();for(let O in T)if(T[O].location>=0){let V=R[O];V===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));let q={};q.attribute=V,V&&V.data&&(q.data=V.data),D[O]=q,C++}r.attributes=D,r.attributesNum=C,r.index=F}function x(){let y=r.newAttributes;for(let w=0,g=y.length;w<g;w++)y[w]=0}function u(y){d(y,0)}function d(y,w){let g=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;g[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),D[y]!==w&&(n.vertexAttribDivisor(y,w),D[y]=w)}function M(){let y=r.newAttributes,w=r.enabledAttributes;for(let g=0,F=w.length;g<F;g++)w[g]!==y[g]&&(n.disableVertexAttribArray(g),w[g]=0)}function v(y,w,g,F,D,R,C){C===!0?n.vertexAttribIPointer(y,w,g,D,R):n.vertexAttribPointer(y,w,g,F,D,R)}function b(y,w,g,F){x();let D=F.attributes,R=g.getAttributes(),C=w.defaultAttributeValues;for(let T in R){let O=R[T];if(O.location>=0){let k=D[T];if(k===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let V=k.normalized,q=k.itemSize,rt=t.get(k);if(rt===void 0)continue;let lt=rt.buffer,X=rt.type,it=rt.bytesPerElement,pt=X===n.INT||X===n.UNSIGNED_INT||k.gpuType===Bl;if(k.isInterleavedBufferAttribute){let St=k.data,Rt=St.stride,yt=k.offset;if(St.isInstancedInterleavedBuffer){for(let Lt=0;Lt<O.locationSize;Lt++)d(O.location+Lt,St.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Lt=0;Lt<O.locationSize;Lt++)u(O.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Lt=0;Lt<O.locationSize;Lt++)v(O.location+Lt,q/O.locationSize,X,V,Rt*it,(yt+q/O.locationSize*Lt)*it,pt)}else{if(k.isInstancedBufferAttribute){for(let St=0;St<O.locationSize;St++)d(O.location+St,k.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let St=0;St<O.locationSize;St++)u(O.location+St);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let St=0;St<O.locationSize;St++)v(O.location+St,q/O.locationSize,X,V,q*it,q/O.locationSize*St*it,pt)}}else if(C!==void 0){let V=C[T];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(O.location,V);break;case 3:n.vertexAttrib3fv(O.location,V);break;case 4:n.vertexAttrib4fv(O.location,V);break;default:n.vertexAttrib1fv(O.location,V)}}}}M()}function P(){N();for(let y in i){let w=i[y];for(let g in w){let F=w[g];for(let D in F)p(F[D].object),delete F[D];delete w[g]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;let w=i[y.id];for(let g in w){let F=w[g];for(let D in F)p(F[D].object),delete F[D];delete w[g]}delete i[y.id]}function E(y){for(let w in i){let g=i[w];if(g[y.id]===void 0)continue;let F=g[y.id];for(let D in F)p(F[D].object),delete F[D];delete g[y.id]}}function N(){H(),o=!0,r!==s&&(r=s,c(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:H,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:u,disableUnusedAttributes:M}}function tg(n,t,e){let i;function s(c){i=c}function r(c,p){n.drawArrays(i,c,p),e.update(p,i,1)}function o(c,p,m){m!==0&&(n.drawArraysInstanced(i,c,p,m),e.update(p,i,m))}function a(c,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,m);let _=0;for(let h=0;h<m;h++)_+=p[h];e.update(_,i,1)}function l(c,p,m,f){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let h=0;h<c.length;h++)o(c[h],p[h],f[h]);else{_.multiDrawArraysInstancedWEBGL(i,c,0,p,0,f,0,m);let h=0;for(let x=0;x<m;x++)h+=p[x];for(let x=0;x<f.length;x++)e.update(h,i,f[x])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function eg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==wn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let N=E===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Zn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Xn&&!N)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let m=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=h>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reverseDepthBuffer:f,maxTextures:_,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:P,maxSamples:S}}function ng(n){let t=this,e=null,i=0,s=!1,r=!1,o=new bn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let _=m.length!==0||f||i!==0||s;return s=f,i=m.length,_},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=p(m,f,0)},this.setState=function(m,f,_){let h=m.clippingPlanes,x=m.clipIntersection,u=m.clipShadows,d=n.get(m);if(!s||h===null||h.length===0||r&&!u)r?p(null):c();else{let M=r?0:i,v=M*4,b=d.clippingState||null;l.value=b,b=p(h,f,v,_);for(let P=0;P!==v;++P)b[P]=e[P];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(m,f,_,h){let x=m!==null?m.length:0,u=null;if(x!==0){if(u=l.value,h!==!0||u===null){let d=_+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(u===null||u.length<d)&&(u=new Float32Array(d));for(let v=0,b=_;v!==x;++v,b+=4)o.copy(m[v]).applyMatrix4(M,a),o.normal.toArray(u,b),u[b+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,u}}function ig(n){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=gs:a===Na&&(o.mapping=_s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ms=class extends lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,sh=[.125,.215,.35,.446,.526,.582],Ui=20,_a=new Ms,rh=new ie,xa=null,ya=0,va=0,ba=!1,Ii=(1+Math.sqrt(5))/2,ls=1/Ii,oh=[new K(-Ii,ls,0),new K(Ii,ls,0),new K(-ls,0,Ii),new K(ls,0,Ii),new K(0,Ii,-ls),new K(0,Ii,ls),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,ya,va),this._renderer.xr.enabled=ba,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:ir,format:wn,colorSpace:_i,depthBuffer:!1},s=ah(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,i,s){let a=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,m=p.autoClear,f=p.toneMapping;p.getClearColor(rh),p.toneMapping=fi,p.autoClear=!1;let _=new mi({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),h=new fe(new Bi,_),x=!1,u=t.background;u?u.isColor&&(_.color.copy(u),t.background=null,x=!0):(_.color.copy(rh),x=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let v=this._cubeSize;Vr(s,M*v,d>2?v:0,v,v),p.setRenderTarget(s),x&&p.render(h,a),p.render(t,a)}h.geometry.dispose(),h.material.dispose(),p.toneMapping=f,p.autoClear=m,t.background=u}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Vr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,_a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=oh[(s-r-1)%oh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,m=new fe(this._lodPlanes[s],c),f=c.uniforms,_=this._sizeLods[i]-1,h=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Ui-1),x=r/h,u=isFinite(r)?1+Math.floor(p*x):Ui;u>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Ui}`);let d=[],M=0;for(let E=0;E<Ui;++E){let N=E/x,H=Math.exp(-N*N/2);d.push(H),E===0?M+=H:E<u&&(M+=2*H)}for(let E=0;E<d.length;E++)d[E]=d[E]/M;f.envMap.value=t.texture,f.samples.value=u,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=h,f.mipInt.value=v-i;let b=this._sizeLods[s],P=3*b*(s>v-hs?s-v+hs:0),S=4*(this._cubeSize-b);Vr(e,P,S,3*b,2*b),l.setRenderTarget(e),l.render(m,_a)}};function sg(n){let t=[],e=[],i=[],s=n,r=n-hs+1+sh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-hs?l=sh[o-n+hs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),p=-c,m=1+c,f=[p,p,m,p,m,m,p,p,m,m,p,m],_=6,h=6,x=3,u=2,d=1,M=new Float32Array(x*h*_),v=new Float32Array(u*h*_),b=new Float32Array(d*h*_);for(let S=0;S<_;S++){let E=S%3*2/3-1,N=S>2?0:-1,H=[E,N,0,E+2/3,N,0,E+2/3,N+1,0,E,N,0,E+2/3,N+1,0,E,N+1,0];M.set(H,x*h*S),v.set(f,u*h*S);let y=[S,S,S,S,S,S];b.set(y,d*h*S)}let P=new Jn;P.setAttribute("position",new Ue(M,x)),P.setAttribute("uv",new Ue(v,u)),P.setAttribute("faceIndex",new Ue(b,d)),t.push(P),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ah(n,t,e){let i=new $n(n,t,e);return i.texture.mapping=yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rg(n,t,e){let i=new Float32Array(Ui),s=new K(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function lh(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ch(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Yl(){return`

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
	`}function og(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ua||l===Na,p=l===gs||l===_s;if(c||p){let m=t.get(a),f=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ws(n)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let _=a.image;return c&&_&&_.height>0||p&&_&&s(_)?(e===null&&(e=new ws(n)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0,c=6;for(let p=0;p<c;p++)a[p]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ag(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$r("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,t,e,i){let s={},r=new WeakMap;function o(m){let f=m.target;f.index!==null&&t.remove(f.index);for(let h in f.attributes)t.remove(f.attributes[h]);for(let h in f.morphAttributes){let x=f.morphAttributes[h];for(let u=0,d=x.length;u<d;u++)t.remove(x[u])}f.removeEventListener("dispose",o),delete s[f.id];let _=r.get(f);_&&(t.remove(_),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(m,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(m){let f=m.attributes;for(let h in f)t.update(f[h],n.ARRAY_BUFFER);let _=m.morphAttributes;for(let h in _){let x=_[h];for(let u=0,d=x.length;u<d;u++)t.update(x[u],n.ARRAY_BUFFER)}}function c(m){let f=[],_=m.index,h=m.attributes.position,x=0;if(_!==null){let M=_.array;x=_.version;for(let v=0,b=M.length;v<b;v+=3){let P=M[v+0],S=M[v+1],E=M[v+2];f.push(P,S,S,E,E,P)}}else if(h!==void 0){let M=h.array;x=h.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let P=v+0,S=v+1,E=v+2;f.push(P,S,S,E,E,P)}}else return;let u=new(qh(f)?ao:oo)(f,1);u.version=x;let d=r.get(m);d&&t.remove(d),r.set(m,u)}function p(m){let f=r.get(m);if(f){let _=m.index;_!==null&&f.version<_.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:p}}function cg(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,_){n.drawElements(i,_,r,f*o),e.update(_,i,1)}function c(f,_,h){h!==0&&(n.drawElementsInstanced(i,_,r,f*o,h),e.update(_,i,h))}function p(f,_,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,f,0,h);let u=0;for(let d=0;d<h;d++)u+=_[d];e.update(u,i,1)}function m(f,_,h,x){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<f.length;d++)c(f[d]/o,_[d],x[d]);else{u.multiDrawElementsInstancedWEBGL(i,_,0,r,f,0,x,0,h);let d=0;for(let M=0;M<h;M++)d+=_[M];for(let M=0;M<x.length;M++)e.update(d,i,x[M])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=m}function hg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ug(n,t,e){let i=new WeakMap,s=new de;function r(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=p!==void 0?p.length:0,f=i.get(a);if(f===void 0||f.count!==m){let H=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let _=a.morphAttributes.position!==void 0,h=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;_===!0&&(v=1),h===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*P*4*m),E=new so(S,b,P,m);E.type=Xn,E.needsUpdate=!0;let N=v*4;for(let y=0;y<m;y++){let w=u[y],g=d[y],F=M[y],D=b*P*4*y;for(let R=0;R<w.count;R++){let C=R*N;_===!0&&(s.fromBufferAttribute(w,R),S[D+C+0]=s.x,S[D+C+1]=s.y,S[D+C+2]=s.z,S[D+C+3]=0),h===!0&&(s.fromBufferAttribute(g,R),S[D+C+4]=s.x,S[D+C+5]=s.y,S[D+C+6]=s.z,S[D+C+7]=0),x===!0&&(s.fromBufferAttribute(F,R),S[D+C+8]=s.x,S[D+C+9]=s.y,S[D+C+10]=s.z,S[D+C+11]=F.itemSize===4?s.w:1)}}f={count:m,texture:E,size:new Jt(b,P)},i.set(a,f),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let h=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,p=l.geometry,m=t.get(l,p);if(s.get(m)!==c&&(t.update(m),s.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return m}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ho=class extends en{constructor(t,e,i,s,r,o,a,l,c,p=ds){if(p!==ds&&p!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===ds&&(i=Oi),i===void 0&&p===ys&&(i=xs),super(null,s,r,o,a,l,p,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$h=new en,hh=new ho(1,1),Kh=new so,Jh=new fl,Qh=new co,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function As(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bo(n,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function _g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;mh.set(i),n.uniformMatrix2fv(this.addr,!1,mh),Pe(e,i)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;ph.set(i),n.uniformMatrix3fv(this.addr,!1,ph),Pe(e,i)}}function yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Pe(e,i)}}function vg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function Sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hh.compareFunction=Wh,r=hh):r=$h,e.setTexture2D(t||r,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jh,s)}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qh,s)}function Ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kh,s)}function Lg(n){switch(n){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return bg;case 35668:case 35672:return Mg;case 35669:case 35673:return wg;case 5125:return Sg;case 36294:return Tg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(n,t){n.uniform1fv(this.addr,t)}function Ug(n,t){let e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function Ng(n,t){let e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function Fg(n,t){let e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function Og(n,t){let e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kg(n,t){let e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bg(n,t){let e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zg(n,t){n.uniform1iv(this.addr,t)}function Hg(n,t){n.uniform2iv(this.addr,t)}function Vg(n,t){n.uniform3iv(this.addr,t)}function Gg(n,t){n.uniform4iv(this.addr,t)}function Wg(n,t){n.uniform1uiv(this.addr,t)}function Xg(n,t){n.uniform2uiv(this.addr,t)}function qg(n,t){n.uniform3uiv(this.addr,t)}function Yg(n,t){n.uniform4uiv(this.addr,t)}function Zg(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$h,r[o])}function jg(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jh,r[o])}function $g(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qh,r[o])}function Kg(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Kh,r[o])}function Jg(n){switch(n){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}var gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},_l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ma=/(\w+)(\])?(\[|\.)?/g;function gh(n,t){n.seq.push(t),n.map[t.id]=t}function Qg(n,t,e){let i=n.name,s=i.length;for(Ma.lastIndex=0;;){let r=Ma.exec(i),o=Ma.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gh(e,c===void 0?new gl(a,n,t):new _l(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new xl(a),gh(e,m)),e=m}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function _h(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var t0=37297,e0=0;function n0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function i0(n){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(n),i;switch(t===e?i="":t===to&&e===Qr?i="LinearDisplayP3ToLinearSRGB":t===Qr&&e===to&&(i="LinearSRGBToLinearDisplayP3"),n){case _i:case vo:return[i,"LinearTransferOETF"];case hn:case Xl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n0(n.getShaderSource(t),o)}else return s}function s0(n,t){let e=i0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function r0(n,t){let e;switch(t){case fd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case gd:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gr=new K;function o0(){ce.getLuminanceCoefficients(Gr);let n=Gr.x.toFixed(4),t=Gr.y.toFixed(4),e=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function l0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qs(n){return n!==""}function yh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(h0,d0)}var u0=new Map;function d0(n,t){let e=ee[t];if(e===void 0){let i=u0.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(f0,p0)}function p0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function m0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function g0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function x0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function y0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function v0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m0(e),c=g0(e),p=_0(e),m=x0(e),f=y0(e),_=a0(e),h=l0(r),x=s.createProgram(),u,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(qs).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(qs).join(`
`),d.length>0&&(d+=`
`)):(u=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),d=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?ee.tonemapping_pars_fragment:"",e.toneMapping!==fi?r0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,s0("linearToOutputTexel",e.outputColorSpace),o0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=yl(o),o=yh(o,e),o=vh(o,e),a=yl(a),a=yh(a,e),a=vh(a,e),o=bh(o),a=bh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,u=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=M+u+o,b=M+d+a,P=_h(s,s.VERTEX_SHADER,v),S=_h(s,s.FRAGMENT_SHADER,b);s.attachShader(x,P),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(w){if(n.debug.checkShaderErrors){let g=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(P).trim(),D=s.getShaderInfoLog(S).trim(),R=!0,C=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,S);else{let T=xh(s,P,"vertex"),O=xh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+g+`
`+T+`
`+O)}else g!==""?console.warn("THREE.WebGLProgram: Program Info Log:",g):(F===""||D==="")&&(C=!1);C&&(w.diagnostics={runnable:R,programLog:g,vertexShader:{log:F,prefix:u},fragmentShader:{log:D,prefix:d}})}s.deleteShader(P),s.deleteShader(S),N=new ps(s,x),H=c0(s,x)}let N;this.getUniforms=function(){return N===void 0&&E(this),N};let H;this.getAttributes=function(){return H===void 0&&E(this),H};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,t0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=S,this}var b0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bl(t),e.set(t,i)),i}},bl=class{constructor(t){this.id=b0++,this.code=t,this.usedTimes=0}};function M0(n,t,e,i,s,r,o){let a=new ro,l=new vl,c=new Set,p=[],m=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,_=s.vertexTextures,h=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,w,g,F,D){let R=F.fog,C=D.geometry,T=y.isMeshStandardMaterial?F.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||T),k=O&&O.mapping===yo?O.image.height:null,V=x[y.type];y.precision!==null&&(h=s.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));let q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,rt=q!==void 0?q.length:0,lt=0;C.morphAttributes.position!==void 0&&(lt=1),C.morphAttributes.normal!==void 0&&(lt=2),C.morphAttributes.color!==void 0&&(lt=3);let X,it,pt,St;if(V){let Te=In[V];X=Te.vertexShader,it=Te.fragmentShader}else X=y.vertexShader,it=y.fragmentShader,l.update(y),pt=l.getVertexShaderID(y),St=l.getFragmentShaderID(y);let Rt=n.getRenderTarget(),yt=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,Tt=!!y.map,Nt=!!y.matcap,G=!!O,se=!!y.aoMap,zt=!!y.lightMap,Wt=!!y.bumpMap,Ut=!!y.normalMap,$t=!!y.displacementMap,Ht=!!y.emissiveMap,U=!!y.metalnessMap,A=!!y.roughnessMap,Z=y.anisotropy>0,st=y.clearcoat>0,et=y.dispersion>0,tt=y.iridescence>0,mt=y.sheen>0,dt=y.transmission>0,ht=Z&&!!y.anisotropyMap,xt=st&&!!y.clearcoatMap,ct=st&&!!y.clearcoatNormalMap,ft=st&&!!y.clearcoatRoughnessMap,Et=tt&&!!y.iridescenceMap,_t=tt&&!!y.iridescenceThicknessMap,bt=mt&&!!y.sheenColorMap,Ft=mt&&!!y.sheenRoughnessMap,Ot=!!y.specularMap,At=!!y.specularColorMap,z=!!y.specularIntensityMap,at=dt&&!!y.transmissionMap,$=dt&&!!y.thicknessMap,ot=!!y.gradientMap,vt=!!y.alphaMap,Mt=y.alphaTest>0,Qt=!!y.alphaHash,le=!!y.extensions,ge=fi;y.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(ge=n.toneMapping);let Kt={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:it,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:yt,instancingColor:yt&&D.instanceColor!==null,instancingMorph:yt&&D.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:_i,alphaToCoverage:!!y.alphaToCoverage,map:Tt,matcap:Nt,envMap:G,envMapMode:G&&O.mapping,envMapCubeUVHeight:k,aoMap:se,lightMap:zt,bumpMap:Wt,normalMap:Ut,displacementMap:_&&$t,emissiveMap:Ht,normalMapObjectSpace:Ut&&y.normalMapType===wd,normalMapTangentSpace:Ut&&y.normalMapType===Gh,metalnessMap:U,roughnessMap:A,anisotropy:Z,anisotropyMap:ht,clearcoat:st,clearcoatMap:xt,clearcoatNormalMap:ct,clearcoatRoughnessMap:ft,dispersion:et,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:_t,sheen:mt,sheenColorMap:bt,sheenRoughnessMap:Ft,specularMap:Ot,specularColorMap:At,specularIntensityMap:z,transmission:dt,transmissionMap:at,thicknessMap:$,gradientMap:ot,opaque:y.transparent===!1&&y.blending===us&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:Mt,alphaHash:Qt,combine:y.combine,mapUv:Tt&&u(y.map.channel),aoMapUv:se&&u(y.aoMap.channel),lightMapUv:zt&&u(y.lightMap.channel),bumpMapUv:Wt&&u(y.bumpMap.channel),normalMapUv:Ut&&u(y.normalMap.channel),displacementMapUv:$t&&u(y.displacementMap.channel),emissiveMapUv:Ht&&u(y.emissiveMap.channel),metalnessMapUv:U&&u(y.metalnessMap.channel),roughnessMapUv:A&&u(y.roughnessMap.channel),anisotropyMapUv:ht&&u(y.anisotropyMap.channel),clearcoatMapUv:xt&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:ct&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&u(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&u(y.sheenRoughnessMap.channel),specularMapUv:Ot&&u(y.specularMap.channel),specularColorMapUv:At&&u(y.specularColorMap.channel),specularIntensityMapUv:z&&u(y.specularIntensityMap.channel),transmissionMapUv:at&&u(y.transmissionMap.channel),thicknessMapUv:$&&u(y.thicknessMap.channel),alphaMapUv:vt&&u(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ut||Z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Tt||vt),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:f,skinning:D.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Tt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wn,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&y.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function M(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let g in y.defines)w.push(g),w.push(y.defines[g]);return y.isRawShaderMaterial===!1&&(v(w,y),b(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function b(y,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),y.push(a.mask)}function P(y){let w=x[y.type],g;if(w){let F=In[w];g=df.clone(F.uniforms)}else g=y.uniforms;return g}function S(y,w){let g;for(let F=0,D=p.length;F<D;F++){let R=p[F];if(R.cacheKey===w){g=R,++g.usedTimes;break}}return g===void 0&&(g=new v0(n,w,y,r),p.push(g)),g}function E(y){if(--y.usedTimes===0){let w=p.indexOf(y);p[w]=p[p.length-1],p.pop(),y.destroy()}}function N(y){l.remove(y)}function H(){l.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:P,acquireProgram:S,releaseProgram:E,releaseShaderCache:N,programs:p,dispose:H}}function w0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(m,f,_,h,x,u){let d=n[t];return d===void 0?(d={id:m.id,object:m,geometry:f,material:_,groupOrder:h,renderOrder:m.renderOrder,z:x,group:u},n[t]=d):(d.id=m.id,d.object=m,d.geometry=f,d.material=_,d.groupOrder=h,d.renderOrder=m.renderOrder,d.z=x,d.group=u),t++,d}function a(m,f,_,h,x,u){let d=o(m,f,_,h,x,u);_.transmission>0?i.push(d):_.transparent===!0?s.push(d):e.push(d)}function l(m,f,_,h,x,u){let d=o(m,f,_,h,x,u);_.transmission>0?i.unshift(d):_.transparent===!0?s.unshift(d):e.unshift(d)}function c(m,f){e.length>1&&e.sort(m||S0),i.length>1&&i.sort(f||wh),s.length>1&&s.sort(f||wh)}function p(){for(let m=t,f=n.length;m<f;m++){let _=n[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:p,sort:c}}function T0(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Sh,n.set(i,[o])):s>=r.length?(o=new Sh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function E0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new ie};break;case"SpotLight":e={position:new K,direction:new K,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function A0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C0=0;function R0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P0(n){let t=new E0,e=A0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);let s=new K,r=new xe,o=new xe;function a(c){let p=0,m=0,f=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let _=0,h=0,x=0,u=0,d=0,M=0,v=0,b=0,P=0,S=0,E=0;c.sort(R0);for(let H=0,y=c.length;H<y;H++){let w=c[H],g=w.color,F=w.intensity,D=w.distance,R=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)p+=g.r*F,m+=g.g*F,f+=g.b*F;else if(w.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(w.sh.coefficients[C],F);E++}else if(w.isDirectionalLight){let C=t.get(w);if(C.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let T=w.shadow,O=e.get(w);O.shadowIntensity=T.intensity,O.shadowBias=T.bias,O.shadowNormalBias=T.normalBias,O.shadowRadius=T.radius,O.shadowMapSize=T.mapSize,i.directionalShadow[_]=O,i.directionalShadowMap[_]=R,i.directionalShadowMatrix[_]=w.shadow.matrix,M++}i.directional[_]=C,_++}else if(w.isSpotLight){let C=t.get(w);C.position.setFromMatrixPosition(w.matrixWorld),C.color.copy(g).multiplyScalar(F),C.distance=D,C.coneCos=Math.cos(w.angle),C.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),C.decay=w.decay,i.spot[x]=C;let T=w.shadow;if(w.map&&(i.spotLightMap[P]=w.map,P++,T.updateMatrices(w),w.castShadow&&S++),i.spotLightMatrix[x]=T.matrix,w.castShadow){let O=e.get(w);O.shadowIntensity=T.intensity,O.shadowBias=T.bias,O.shadowNormalBias=T.normalBias,O.shadowRadius=T.radius,O.shadowMapSize=T.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=R,b++}x++}else if(w.isRectAreaLight){let C=t.get(w);C.color.copy(g).multiplyScalar(F),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),i.rectArea[u]=C,u++}else if(w.isPointLight){let C=t.get(w);if(C.color.copy(w.color).multiplyScalar(w.intensity),C.distance=w.distance,C.decay=w.decay,w.castShadow){let T=w.shadow,O=e.get(w);O.shadowIntensity=T.intensity,O.shadowBias=T.bias,O.shadowNormalBias=T.normalBias,O.shadowRadius=T.radius,O.shadowMapSize=T.mapSize,O.shadowCameraNear=T.camera.near,O.shadowCameraFar=T.camera.far,i.pointShadow[h]=O,i.pointShadowMap[h]=R,i.pointShadowMatrix[h]=w.shadow.matrix,v++}i.point[h]=C,h++}else if(w.isHemisphereLight){let C=t.get(w);C.skyColor.copy(w.color).multiplyScalar(F),C.groundColor.copy(w.groundColor).multiplyScalar(F),i.hemi[d]=C,d++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=f;let N=i.hash;(N.directionalLength!==_||N.pointLength!==h||N.spotLength!==x||N.rectAreaLength!==u||N.hemiLength!==d||N.numDirectionalShadows!==M||N.numPointShadows!==v||N.numSpotShadows!==b||N.numSpotMaps!==P||N.numLightProbes!==E)&&(i.directional.length=_,i.spot.length=x,i.rectArea.length=u,i.point.length=h,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+P-S,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,N.directionalLength=_,N.pointLength=h,N.spotLength=x,N.rectAreaLength=u,N.hemiLength=d,N.numDirectionalShadows=M,N.numPointShadows=v,N.numSpotShadows=b,N.numSpotMaps=P,N.numLightProbes=E,i.version=C0++)}function l(c,p){let m=0,f=0,_=0,h=0,x=0,u=p.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let v=c[d];if(v.isDirectionalLight){let b=i.directional[m];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),m++}else if(v.isSpotLight){let b=i.spot[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(u),_++}else if(v.isRectAreaLight){let b=i.rectArea[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(u),o.identity(),r.copy(v.matrixWorld),r.premultiply(u),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),h++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(u),f++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(u),x++}}}return{setup:a,setupView:l,state:i}}function Th(n){let t=new P0(n),e=[],i=[];function s(p){c.camera=p,e.length=0,i.length=0}function r(p){e.push(p)}function o(p){i.push(p)}function a(){t.setup(e)}function l(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function I0(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Th(n),t.set(s,[a])):r>=o.length?(a=new Th(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ml=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`;function U0(n,t,e){let i=new tr,s=new Jt,r=new Jt,o=new de,a=new Ml({depthPacking:Md}),l=new wl,c={},p=e.maxTextureSize,m={[pi]:ze,[ze]:pi,[Wn]:Wn},f=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:L0,fragmentShader:D0}),_=f.clone();_.defines.HORIZONTAL_PASS=1;let h=new Jn;h.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(h,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let d=this.type;this.render=function(S,E,N){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||S.length===0)return;let H=n.getRenderTarget(),y=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),g=n.state;g.setBlending(di),g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let F=d!==Gn&&this.type===Gn,D=d===Gn&&this.type!==Gn;for(let R=0,C=S.length;R<C;R++){let T=S[R],O=T.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let k=O.getFrameExtents();if(s.multiply(k),r.copy(O.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/k.x),s.x=r.x*k.x,O.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/k.y),s.y=r.y*k.y,O.mapSize.y=r.y)),O.map===null||F===!0||D===!0){let q=this.type!==Gn?{minFilter:un,magFilter:un}:{};O.map!==null&&O.map.dispose(),O.map=new $n(s.x,s.y,q),O.map.texture.name=T.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let V=O.getViewportCount();for(let q=0;q<V;q++){let rt=O.getViewport(q);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),g.viewport(o),O.updateMatrices(T,q),i=O.getFrustum(),b(E,N,O.camera,T,this.type)}O.isPointLightShadow!==!0&&this.type===Gn&&M(O,N),O.needsUpdate=!1}d=this.type,u.needsUpdate=!1,n.setRenderTarget(H,y,w)};function M(S,E){let N=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $n(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,N,f,x,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value=S.mapSize,_.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,N,_,x,null)}function v(S,E,N,H){let y=null,w=N.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)y=w;else if(y=N.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let g=y.uuid,F=E.uuid,D=c[g];D===void 0&&(D={},c[g]=D);let R=D[F];R===void 0&&(R=y.clone(),D[F]=R,E.addEventListener("dispose",P)),y=R}if(y.visible=E.visible,y.wireframe=E.wireframe,H===Gn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:m[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let g=n.properties.get(y);g.light=N}return y}function b(S,E,N,H,y){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Gn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld);let F=t.update(S),D=S.material;if(Array.isArray(D)){let R=F.groups;for(let C=0,T=R.length;C<T;C++){let O=R[C],k=D[O.materialIndex];if(k&&k.visible){let V=v(S,k,H,y);S.onBeforeShadow(n,S,E,N,F,V,O),n.renderBufferDirect(N,null,F,V,S,O),S.onAfterShadow(n,S,E,N,F,V,O)}}}else if(D.visible){let R=v(S,D,H,y);S.onBeforeShadow(n,S,E,N,F,R,null),n.renderBufferDirect(N,null,F,R,S,null),S.onAfterShadow(n,S,E,N,F,R,null)}}let g=S.children;for(let F=0,D=g.length;F<D;F++)b(g[F],E,N,H,y)}function P(S){S.target.removeEventListener("dispose",P);for(let N in c){let H=c[N],y=S.target.uuid;y in H&&(H[y].dispose(),delete H[y])}}}var N0={[Aa]:Ca,[Ra]:La,[Pa]:Da,[ms]:Ia,[Ca]:Aa,[La]:Ra,[Da]:Pa,[Ia]:ms};function F0(n){function t(){let z=!1,at=new de,$=null,ot=new de(0,0,0,0);return{setMask:function(vt){$!==vt&&!z&&(n.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){z=vt},setClear:function(vt,Mt,Qt,le,ge){ge===!0&&(vt*=le,Mt*=le,Qt*=le),at.set(vt,Mt,Qt,le),ot.equals(at)===!1&&(n.clearColor(vt,Mt,Qt,le),ot.copy(at))},reset:function(){z=!1,$=null,ot.set(-1,0,0,0)}}}function e(){let z=!1,at=!1,$=null,ot=null,vt=null;return{setReversed:function(Mt){at=Mt},setTest:function(Mt){Mt?pt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Mt){$!==Mt&&!z&&(n.depthMask(Mt),$=Mt)},setFunc:function(Mt){if(at&&(Mt=N0[Mt]),ot!==Mt){switch(Mt){case Aa:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=Mt}},setLocked:function(Mt){z=Mt},setClear:function(Mt){vt!==Mt&&(n.clearDepth(Mt),vt=Mt)},reset:function(){z=!1,$=null,ot=null,vt=null}}}function i(){let z=!1,at=null,$=null,ot=null,vt=null,Mt=null,Qt=null,le=null,ge=null;return{setTest:function(Kt){z||(Kt?pt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Kt){at!==Kt&&!z&&(n.stencilMask(Kt),at=Kt)},setFunc:function(Kt,Te,qe){($!==Kt||ot!==Te||vt!==qe)&&(n.stencilFunc(Kt,Te,qe),$=Kt,ot=Te,vt=qe)},setOp:function(Kt,Te,qe){(Mt!==Kt||Qt!==Te||le!==qe)&&(n.stencilOp(Kt,Te,qe),Mt=Kt,Qt=Te,le=qe)},setLocked:function(Kt){z=Kt},setClear:function(Kt){ge!==Kt&&(n.clearStencil(Kt),ge=Kt)},reset:function(){z=!1,at=null,$=null,ot=null,vt=null,Mt=null,Qt=null,le=null,ge=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},p={},m=new WeakMap,f=[],_=null,h=!1,x=null,u=null,d=null,M=null,v=null,b=null,P=null,S=new ie(0,0,0),E=0,N=!1,H=null,y=null,w=null,g=null,F=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,C=0,T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(T)[1]),R=C>=1):T.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),R=C>=2);let O=null,k={},V=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),rt=new de().fromArray(V),lt=new de().fromArray(q);function X(z,at,$,ot){let vt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(z,Mt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<$;Qt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(at+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return Mt}let it={};it[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),it[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),it[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pt(n.DEPTH_TEST),r.setFunc(ms),zt(!1),Wt(Pc),pt(n.CULL_FACE),G(di);function pt(z){c[z]!==!0&&(n.enable(z),c[z]=!0)}function St(z){c[z]!==!1&&(n.disable(z),c[z]=!1)}function Rt(z,at){return p[z]!==at?(n.bindFramebuffer(z,at),p[z]=at,z===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=at),z===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=at),!0):!1}function yt(z,at){let $=f,ot=!1;if(z){$=m.get(at),$===void 0&&($=[],m.set(at,$));let vt=z.textures;if($.length!==vt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Qt=vt.length;Mt<Qt;Mt++)$[Mt]=n.COLOR_ATTACHMENT0+Mt;$.length=vt.length,ot=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ot=!0);ot&&n.drawBuffers($)}function Lt(z){return _!==z?(n.useProgram(z),_=z,!0):!1}let Tt={[Li]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};Tt[$u]=n.MIN,Tt[Ku]=n.MAX;let Nt={[Ju]:n.ZERO,[Qu]:n.ONE,[td]:n.SRC_COLOR,[Ta]:n.SRC_ALPHA,[od]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[nd]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[id]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[ld]:n.ONE_MINUS_CONSTANT_COLOR,[cd]:n.CONSTANT_ALPHA,[hd]:n.ONE_MINUS_CONSTANT_ALPHA};function G(z,at,$,ot,vt,Mt,Qt,le,ge,Kt){if(z===di){h===!0&&(St(n.BLEND),h=!1);return}if(h===!1&&(pt(n.BLEND),h=!0),z!==Yu){if(z!==x||Kt!==N){if((u!==Li||v!==Li)&&(n.blendEquation(n.FUNC_ADD),u=Li,v=Li),Kt)switch(z){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.ONE,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}d=null,M=null,b=null,P=null,S.set(0,0,0),E=0,x=z,N=Kt}return}vt=vt||at,Mt=Mt||$,Qt=Qt||ot,(at!==u||vt!==v)&&(n.blendEquationSeparate(Tt[at],Tt[vt]),u=at,v=vt),($!==d||ot!==M||Mt!==b||Qt!==P)&&(n.blendFuncSeparate(Nt[$],Nt[ot],Nt[Mt],Nt[Qt]),d=$,M=ot,b=Mt,P=Qt),(le.equals(S)===!1||ge!==E)&&(n.blendColor(le.r,le.g,le.b,ge),S.copy(le),E=ge),x=z,N=!1}function se(z,at){z.side===Wn?St(n.CULL_FACE):pt(n.CULL_FACE);let $=z.side===ze;at&&($=!$),zt($),z.blending===us&&z.transparent===!1?G(di):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);let ot=z.stencilWrite;o.setTest(ot),ot&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),$t(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(z){H!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),H=z)}function Wt(z){z!==Wu?(pt(n.CULL_FACE),z!==y&&(z===Pc?n.cullFace(n.BACK):z===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),y=z}function Ut(z){z!==w&&(R&&n.lineWidth(z),w=z)}function $t(z,at,$){z?(pt(n.POLYGON_OFFSET_FILL),(g!==at||F!==$)&&(n.polygonOffset(at,$),g=at,F=$)):St(n.POLYGON_OFFSET_FILL)}function Ht(z){z?pt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function U(z){z===void 0&&(z=n.TEXTURE0+D-1),O!==z&&(n.activeTexture(z),O=z)}function A(z,at,$){$===void 0&&(O===null?$=n.TEXTURE0+D-1:$=O);let ot=k[$];ot===void 0&&(ot={type:void 0,texture:void 0},k[$]=ot),(ot.type!==z||ot.texture!==at)&&(O!==$&&(n.activeTexture($),O=$),n.bindTexture(z,at||it[z]),ot.type=z,ot.texture=at)}function Z(){let z=k[O];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(z){rt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),rt.copy(z))}function bt(z){lt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function Ft(z,at){let $=l.get(at);$===void 0&&($=new WeakMap,l.set(at,$));let ot=$.get(z);ot===void 0&&(ot=n.getUniformBlockIndex(at,z.name),$.set(z,ot))}function Ot(z,at){let ot=l.get(at).get(z);a.get(at)!==ot&&(n.uniformBlockBinding(at,ot,z.__bindingPointIndex),a.set(at,ot))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},O=null,k={},p={},m=new WeakMap,f=[],_=null,h=!1,x=null,u=null,d=null,M=null,v=null,b=null,P=null,S=new ie(0,0,0),E=0,N=!1,H=null,y=null,w=null,g=null,F=null,rt.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:pt,disable:St,bindFramebuffer:Rt,drawBuffers:yt,useProgram:Lt,setBlending:G,setMaterial:se,setFlipSided:zt,setCullFace:Wt,setLineWidth:Ut,setPolygonOffset:$t,setScissorTest:Ht,activeTexture:U,bindTexture:A,unbindTexture:Z,compressedTexImage2D:st,compressedTexImage3D:et,texImage2D:ft,texImage3D:Et,updateUBOMapping:Ft,uniformBlockBinding:Ot,texStorage2D:xt,texStorage3D:ct,texSubImage2D:tt,texSubImage3D:mt,compressedTexSubImage2D:dt,compressedTexSubImage3D:ht,scissor:_t,viewport:bt,reset:At}}function Eh(n,t,e,i){let s=O0(i);switch(e){case Fh:return n*t;case kh:return n*t;case Bh:return n*t*2;case zh:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case Hh:return n*t*2/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case Oh:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case Wl:return n*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ha:return Math.max(n,16)*Math.max(t,8)/4;case ka:case za:return Math.max(n,8)*Math.max(t,8)/2;case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case jr:case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vh:case al:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ll:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(n){switch(n){case Zn:case Dh:return{byteLength:1,components:1};case $s:case Uh:case ir:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case Oi:case Bl:case Xn:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function k0(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,p=new WeakMap,m,f=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(U,A){return _?new OffscreenCanvas(U,A):no("canvas")}function x(U,A,Z){let st=1,et=Ht(U);if((et.width>Z||et.height>Z)&&(st=Z/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let tt=Math.floor(st*et.width),mt=Math.floor(st*et.height);m===void 0&&(m=h(tt,mt));let dt=A?h(tt,mt):m;return dt.width=tt,dt.height=mt,dt.getContext("2d").drawImage(U,0,0,tt,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+tt+"x"+mt+")."),dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),U;return U}function u(U){return U.generateMipmaps&&U.minFilter!==un&&U.minFilter!==Mn}function d(U){n.generateMipmap(U)}function M(U,A,Z,st,et=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let tt=A;if(A===n.RED&&(Z===n.FLOAT&&(tt=n.R32F),Z===n.HALF_FLOAT&&(tt=n.R16F),Z===n.UNSIGNED_BYTE&&(tt=n.R8)),A===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.R8UI),Z===n.UNSIGNED_SHORT&&(tt=n.R16UI),Z===n.UNSIGNED_INT&&(tt=n.R32UI),Z===n.BYTE&&(tt=n.R8I),Z===n.SHORT&&(tt=n.R16I),Z===n.INT&&(tt=n.R32I)),A===n.RG&&(Z===n.FLOAT&&(tt=n.RG32F),Z===n.HALF_FLOAT&&(tt=n.RG16F),Z===n.UNSIGNED_BYTE&&(tt=n.RG8)),A===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(tt=n.RG16UI),Z===n.UNSIGNED_INT&&(tt=n.RG32UI),Z===n.BYTE&&(tt=n.RG8I),Z===n.SHORT&&(tt=n.RG16I),Z===n.INT&&(tt=n.RG32I)),A===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),Z===n.UNSIGNED_INT&&(tt=n.RGB32UI),Z===n.BYTE&&(tt=n.RGB8I),Z===n.SHORT&&(tt=n.RGB16I),Z===n.INT&&(tt=n.RGB32I)),A===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(tt=n.RGBA32UI),Z===n.BYTE&&(tt=n.RGBA8I),Z===n.SHORT&&(tt=n.RGBA16I),Z===n.INT&&(tt=n.RGBA32I)),A===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),A===n.RGBA){let mt=et?Jr:ce.getTransfer(st);Z===n.FLOAT&&(tt=n.RGBA32F),Z===n.HALF_FLOAT&&(tt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(tt=mt===_e?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(U,A){let Z;return U?A===null||A===Oi||A===xs?Z=n.DEPTH24_STENCIL8:A===Xn?Z=n.DEPTH32F_STENCIL8:A===$s&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===xs?Z=n.DEPTH_COMPONENT24:A===Xn?Z=n.DEPTH_COMPONENT32F:A===$s&&(Z=n.DEPTH_COMPONENT16),Z}function b(U,A){return u(U)===!0||U.isFramebufferTexture&&U.minFilter!==un&&U.minFilter!==Mn?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function P(U){let A=U.target;A.removeEventListener("dispose",P),E(A),A.isVideoTexture&&p.delete(A)}function S(U){let A=U.target;A.removeEventListener("dispose",S),H(A)}function E(U){let A=i.get(U);if(A.__webglInit===void 0)return;let Z=U.source,st=f.get(Z);if(st){let et=st[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&N(U),Object.keys(st).length===0&&f.delete(Z)}i.remove(U)}function N(U){let A=i.get(U);n.deleteTexture(A.__webglTexture);let Z=U.source,st=f.get(Z);delete st[A.__cacheKey],o.memory.textures--}function H(U){let A=i.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let et=0;et<A.__webglFramebuffer[st].length;et++)n.deleteFramebuffer(A.__webglFramebuffer[st][et]);else n.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)n.deleteFramebuffer(A.__webglFramebuffer[st]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=U.textures;for(let st=0,et=Z.length;st<et;st++){let tt=i.get(Z[st]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(Z[st])}i.remove(U)}let y=0;function w(){y=0}function g(){let U=y;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),y+=1,U}function F(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function D(U,A){let Z=i.get(U);if(U.isVideoTexture&&Ut(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){let st=U.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(Z,U,A);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+A)}function R(U,A){let Z=i.get(U);if(U.version>0&&Z.__version!==U.version){lt(Z,U,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+A)}function C(U,A){let Z=i.get(U);if(U.version>0&&Z.__version!==U.version){lt(Z,U,A);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+A)}function T(U,A){let Z=i.get(U);if(U.version>0&&Z.__version!==U.version){X(Z,U,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+A)}let O={[Fa]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},k={[un]:n.NEAREST,[vd]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},V={[Sd]:n.NEVER,[Pd]:n.ALWAYS,[Td]:n.LESS,[Wh]:n.LEQUAL,[Ed]:n.EQUAL,[Rd]:n.GEQUAL,[Ad]:n.GREATER,[Cd]:n.NOTEQUAL};function q(U,A){if(A.type===Xn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Mn||A.magFilter===Zo||A.magFilter===wr||A.magFilter===Fi||A.minFilter===Mn||A.minFilter===Zo||A.minFilter===wr||A.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,O[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,O[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,O[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,k[A.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,k[A.minFilter]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===un||A.minFilter!==wr&&A.minFilter!==Fi||A.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function rt(U,A){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",P));let st=A.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let tt=F(A);if(tt!==U.__cacheKey){et[tt]===void 0&&(et[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),et[tt].usedTimes++;let mt=et[U.__cacheKey];mt!==void 0&&(et[U.__cacheKey].usedTimes--,mt.usedTimes===0&&N(A)),U.__cacheKey=tt,U.__webglTexture=et[tt].texture}return Z}function lt(U,A,Z){let st=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=n.TEXTURE_3D);let et=rt(U,A),tt=A.source;e.bindTexture(st,U.__webglTexture,n.TEXTURE0+Z);let mt=i.get(tt);if(tt.version!==mt.__version||et===!0){e.activeTexture(n.TEXTURE0+Z);let dt=ce.getPrimaries(ce.workingColorSpace),ht=A.colorSpace===Ln?null:ce.getPrimaries(A.colorSpace),xt=A.colorSpace===Ln||dt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ct=x(A.image,!1,s.maxTextureSize);ct=$t(A,ct);let ft=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),_t=M(A.internalFormat,ft,Et,A.colorSpace,A.isVideoTexture);q(st,A);let bt,Ft=A.mipmaps,Ot=A.isVideoTexture!==!0,At=mt.__version===void 0||et===!0,z=tt.dataReady,at=b(A,ct);if(A.isDepthTexture)_t=v(A.format===ys,A.type),At&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,_t,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,_t,ct.width,ct.height,0,ft,Et,null));else if(A.isDataTexture)if(Ft.length>0){Ot&&At&&e.texStorage2D(n.TEXTURE_2D,at,_t,Ft[0].width,Ft[0].height);for(let $=0,ot=Ft.length;$<ot;$++)bt=Ft[$],Ot?z&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,bt.width,bt.height,ft,Et,bt.data):e.texImage2D(n.TEXTURE_2D,$,_t,bt.width,bt.height,0,ft,Et,bt.data);A.generateMipmaps=!1}else Ot?(At&&e.texStorage2D(n.TEXTURE_2D,at,_t,ct.width,ct.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,ft,Et,ct.data)):e.texImage2D(n.TEXTURE_2D,0,_t,ct.width,ct.height,0,ft,Et,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ot&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,_t,Ft[0].width,Ft[0].height,ct.depth);for(let $=0,ot=Ft.length;$<ot;$++)if(bt=Ft[$],A.format!==wn)if(ft!==null)if(Ot){if(z)if(A.layerUpdates.size>0){let vt=Eh(bt.width,bt.height,A.format,A.type);for(let Mt of A.layerUpdates){let Qt=bt.data.subarray(Mt*vt/bt.data.BYTES_PER_ELEMENT,(Mt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Mt,bt.width,bt.height,1,ft,Qt,0,0)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,ct.depth,ft,bt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,_t,bt.width,bt.height,ct.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,ct.depth,ft,Et,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,_t,bt.width,bt.height,ct.depth,0,ft,Et,bt.data)}else{Ot&&At&&e.texStorage2D(n.TEXTURE_2D,at,_t,Ft[0].width,Ft[0].height);for(let $=0,ot=Ft.length;$<ot;$++)bt=Ft[$],A.format!==wn?ft!==null?Ot?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,bt.width,bt.height,ft,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,_t,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?z&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,bt.width,bt.height,ft,Et,bt.data):e.texImage2D(n.TEXTURE_2D,$,_t,bt.width,bt.height,0,ft,Et,bt.data)}else if(A.isDataArrayTexture)if(Ot){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,_t,ct.width,ct.height,ct.depth),z)if(A.layerUpdates.size>0){let $=Eh(ct.width,ct.height,A.format,A.type);for(let ot of A.layerUpdates){let vt=ct.data.subarray(ot*$/ct.data.BYTES_PER_ELEMENT,(ot+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ct.width,ct.height,1,ft,Et,vt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,ft,Et,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,_t,ct.width,ct.height,ct.depth,0,ft,Et,ct.data);else if(A.isData3DTexture)Ot?(At&&e.texStorage3D(n.TEXTURE_3D,at,_t,ct.width,ct.height,ct.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,ft,Et,ct.data)):e.texImage3D(n.TEXTURE_3D,0,_t,ct.width,ct.height,ct.depth,0,ft,Et,ct.data);else if(A.isFramebufferTexture){if(At)if(Ot)e.texStorage2D(n.TEXTURE_2D,at,_t,ct.width,ct.height);else{let $=ct.width,ot=ct.height;for(let vt=0;vt<at;vt++)e.texImage2D(n.TEXTURE_2D,vt,_t,$,ot,0,ft,Et,null),$>>=1,ot>>=1}}else if(Ft.length>0){if(Ot&&At){let $=Ht(Ft[0]);e.texStorage2D(n.TEXTURE_2D,at,_t,$.width,$.height)}for(let $=0,ot=Ft.length;$<ot;$++)bt=Ft[$],Ot?z&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,ft,Et,bt):e.texImage2D(n.TEXTURE_2D,$,_t,ft,Et,bt);A.generateMipmaps=!1}else if(Ot){if(At){let $=Ht(ct);e.texStorage2D(n.TEXTURE_2D,at,_t,$.width,$.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Et,ct)}else e.texImage2D(n.TEXTURE_2D,0,_t,ft,Et,ct);u(A)&&d(st),mt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function X(U,A,Z){if(A.image.length!==6)return;let st=rt(U,A),et=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);let tt=i.get(et);if(et.version!==tt.__version||st===!0){e.activeTexture(n.TEXTURE0+Z);let mt=ce.getPrimaries(ce.workingColorSpace),dt=A.colorSpace===Ln?null:ce.getPrimaries(A.colorSpace),ht=A.colorSpace===Ln||mt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let xt=A.isCompressedTexture||A.image[0].isCompressedTexture,ct=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let ot=0;ot<6;ot++)!xt&&!ct?ft[ot]=x(A.image[ot],!0,s.maxCubemapSize):ft[ot]=ct?A.image[ot].image:A.image[ot],ft[ot]=$t(A,ft[ot]);let Et=ft[0],_t=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),Ft=M(A.internalFormat,_t,bt,A.colorSpace),Ot=A.isVideoTexture!==!0,At=tt.__version===void 0||st===!0,z=et.dataReady,at=b(A,Et);q(n.TEXTURE_CUBE_MAP,A);let $;if(xt){Ot&&At&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Ft,Et.width,Et.height);for(let ot=0;ot<6;ot++){$=ft[ot].mipmaps;for(let vt=0;vt<$.length;vt++){let Mt=$[vt];A.format!==wn?_t!==null?Ot?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,Mt.width,Mt.height,_t,Mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,Ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,Mt.width,Mt.height,_t,bt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,Ft,Mt.width,Mt.height,0,_t,bt,Mt.data)}}}else{if($=A.mipmaps,Ot&&At){$.length>0&&at++;let ot=Ht(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Ft,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ct){Ot?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ft[ot].width,ft[ot].height,_t,bt,ft[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ft,ft[ot].width,ft[ot].height,0,_t,bt,ft[ot].data);for(let vt=0;vt<$.length;vt++){let Qt=$[vt].image[ot].image;Ot?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,Qt.width,Qt.height,_t,bt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,Ft,Qt.width,Qt.height,0,_t,bt,Qt.data)}}else{Ot?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,_t,bt,ft[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Ft,_t,bt,ft[ot]);for(let vt=0;vt<$.length;vt++){let Mt=$[vt];Ot?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,_t,bt,Mt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,Ft,_t,bt,Mt.image[ot])}}}u(A)&&d(n.TEXTURE_CUBE_MAP),tt.__version=et.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function it(U,A,Z,st,et,tt){let mt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),ht=M(Z.internalFormat,mt,dt,Z.colorSpace);if(!i.get(A).__hasExternalTextures){let ct=Math.max(1,A.width>>tt),ft=Math.max(1,A.height>>tt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,tt,ht,ct,ft,A.depth,0,mt,dt,null):e.texImage2D(et,tt,ht,ct,ft,0,mt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Wt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,i.get(Z).__webglTexture,0,zt(A)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,i.get(Z).__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(U,A,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){let st=A.depthTexture,et=st&&st.isDepthTexture?st.type:null,tt=v(A.stencilBuffer,et),mt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=zt(A);Wt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,tt,A.width,A.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,tt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,U)}else{let st=A.textures;for(let et=0;et<st.length;et++){let tt=st[et],mt=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),ht=M(tt.internalFormat,mt,dt,tt.colorSpace),xt=zt(A);Z&&Wt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,ht,A.width,A.height):Wt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,ht,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ht,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),D(A.depthTexture,0);let st=i.get(A.depthTexture).__webglTexture,et=zt(A);if(A.depthTexture.format===ds)Wt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(A.depthTexture.format===ys)Wt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Rt(U){let A=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let st=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=st}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");St(A.__webglFramebuffer,U)}else if(Z){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=n.createRenderbuffer(),pt(A.__webglDepthbuffer[st],U,!1);else{let et=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),pt(A.__webglDepthbuffer,U,!1);else{let st=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(U,A,Z){let st=i.get(U);A!==void 0&&it(st.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Rt(U)}function Lt(U){let A=U.texture,Z=i.get(U),st=i.get(A);U.addEventListener("dispose",S);let et=U.textures,tt=U.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=A.version,o.memory.textures++),tt){Z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[dt]=[];for(let ht=0;ht<A.mipmaps.length;ht++)Z.__webglFramebuffer[dt][ht]=n.createFramebuffer()}else Z.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)Z.__webglFramebuffer[dt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let dt=0,ht=et.length;dt<ht;dt++){let xt=i.get(et[dt]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Wt(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let ht=et[dt];Z.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[dt]);let xt=r.convert(ht.format,ht.colorSpace),ct=r.convert(ht.type),ft=M(ht.internalFormat,xt,ct,ht.colorSpace,U.isXRRenderTarget===!0),Et=zt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,ft,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),q(n.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let ht=0;ht<A.mipmaps.length;ht++)it(Z.__webglFramebuffer[dt][ht],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ht);else it(Z.__webglFramebuffer[dt],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);u(A)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let dt=0,ht=et.length;dt<ht;dt++){let xt=et[dt],ct=i.get(xt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),q(n.TEXTURE_2D,xt),it(Z.__webglFramebuffer,U,xt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),u(xt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),q(dt,A),A.mipmaps&&A.mipmaps.length>0)for(let ht=0;ht<A.mipmaps.length;ht++)it(Z.__webglFramebuffer[ht],U,A,n.COLOR_ATTACHMENT0,dt,ht);else it(Z.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,dt,0);u(A)&&d(dt),e.unbindTexture()}U.depthBuffer&&Rt(U)}function Tt(U){let A=U.textures;for(let Z=0,st=A.length;Z<st;Z++){let et=A[Z];if(u(et)){let tt=U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,mt=i.get(et).__webglTexture;e.bindTexture(tt,mt),d(tt),e.unbindTexture()}}}let Nt=[],G=[];function se(U){if(U.samples>0){if(Wt(U)===!1){let A=U.textures,Z=U.width,st=U.height,et=n.COLOR_BUFFER_BIT,tt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(U),dt=A.length>1;if(dt)for(let ht=0;ht<A.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<A.length;ht++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let xt=i.get(A[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,Z,st,0,0,Z,st,et,n.NEAREST),l===!0&&(Nt.length=0,G.length=0,Nt.push(n.COLOR_ATTACHMENT0+ht),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Nt.push(tt),G.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let ht=0;ht<A.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);let xt=i.get(A[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function zt(U){return Math.min(s.maxSamples,U.samples)}function Wt(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(U){let A=o.render.frame;p.get(U)!==A&&(p.set(U,A),U.update())}function $t(U,A){let Z=U.colorSpace,st=U.format,et=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==_i&&Z!==Ln&&(ce.getTransfer(Z)===_e?(st!==wn||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function Ht(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=g,this.resetTextureUnits=w,this.setTexture2D=D,this.setTexture2DArray=R,this.setTexture3D=C,this.setTextureCube=T,this.rebindTextures=yt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Wt}function B0(n,t){function e(i,s=Ln){let r,o=ce.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===ir)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===wn)return n.RGBA;if(i===kh)return n.LUMINANCE;if(i===Bh)return n.LUMINANCE_ALPHA;if(i===ds)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===Hh)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===Zr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===Ba||i===za||i===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Ga||i===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Ga)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===ja||i===$a||i===Ka||i===Ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jr||i===rl||i===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===jr)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===al||i===ll||i===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ui=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let u=e.getJointPose(x,i),d=this._getHandJoint(c,x);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let p=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=p.position.distanceTo(m.position),_=.02,h=.005;c.inputState.pinching&&f>_+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=_-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},H0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Un({vertexShader:H0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends jn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,m=null,f=null,_=null,h=null,x=new Tl,u=e.getContextAttributes(),d=null,M=null,v=[],b=[],P=new Jt,S=null,E=new Ze;E.layers.enable(1),E.viewport=new de;let N=new Ze;N.layers.enable(2),N.viewport=new de;let H=[E,N],y=new Sl;y.layers.enable(1),y.layers.enable(2);let w=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=v[X];return it===void 0&&(it=new js,v[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=v[X];return it===void 0&&(it=new js,v[X]=it),it.getGripSpace()},this.getHand=function(X){let it=v[X];return it===void 0&&(it=new js,v[X]=it),it.getHandSpace()};function F(X){let it=b.indexOf(X.inputSource);if(it===-1)return;let pt=v[it];pt!==void 0&&(pt.update(X.inputSource,X.frame,c||o),pt.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",R);for(let X=0;X<v.length;X++){let it=b[X];it!==null&&(b[X]=null,v[X].disconnect(it))}w=null,g=null,x.reset(),t.setRenderTarget(d),_=null,f=null,m=null,s=null,M=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:_},this.getBinding=function(){return m},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",R),u.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let it={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),M=new $n(_.framebufferWidth,_.framebufferHeight,{format:wn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil})}else{let it=null,pt=null,St=null;u.depth&&(St=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=u.stencil?ys:ds,pt=u.stencil?xs:Oi);let Rt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};m=new XRWebGLBinding(s,e),f=m.createProjectionLayer(Rt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new $n(f.textureWidth,f.textureHeight,{format:wn,type:Zn,depthTexture:new ho(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function R(X){for(let it=0;it<X.removed.length;it++){let pt=X.removed[it],St=b.indexOf(pt);St>=0&&(b[St]=null,v[St].disconnect(pt))}for(let it=0;it<X.added.length;it++){let pt=X.added[it],St=b.indexOf(pt);if(St===-1){for(let yt=0;yt<v.length;yt++)if(yt>=b.length){b.push(pt),St=yt;break}else if(b[yt]===null){b[yt]=pt,St=yt;break}if(St===-1)break}let Rt=v[St];Rt&&Rt.connect(pt)}}let C=new K,T=new K;function O(X,it,pt){C.setFromMatrixPosition(it.matrixWorld),T.setFromMatrixPosition(pt.matrixWorld);let St=C.distanceTo(T),Rt=it.projectionMatrix.elements,yt=pt.projectionMatrix.elements,Lt=Rt[14]/(Rt[10]-1),Tt=Rt[14]/(Rt[10]+1),Nt=(Rt[9]+1)/Rt[5],G=(Rt[9]-1)/Rt[5],se=(Rt[8]-1)/Rt[0],zt=(yt[8]+1)/yt[0],Wt=Lt*se,Ut=Lt*zt,$t=St/(-se+zt),Ht=$t*-se;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ht),X.translateZ($t),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Rt[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let U=Lt+$t,A=Tt+$t,Z=Wt-Ht,st=Ut+(St-Ht),et=Nt*Tt/A*U,tt=G*Tt/A*U;X.projectionMatrix.makePerspective(Z,st,et,tt,U,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function k(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let it=X.near,pt=X.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),y.near=N.near=E.near=it,y.far=N.far=E.far=pt,(w!==y.near||g!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,g=y.far);let St=X.parent,Rt=y.cameras;k(y,St);for(let yt=0;yt<Rt.length;yt++)k(Rt[yt],St);Rt.length===2?O(y,E,N):y.projectionMatrix.copy(E.projectionMatrix),V(X,y,St)};function V(X,it,pt){pt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(pt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ks*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&_===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let q=null;function rt(X,it){if(p=it.getViewerPose(c||o),h=it,p!==null){let pt=p.views;_!==null&&(t.setRenderTargetFramebuffer(M,_.framebuffer),t.setRenderTarget(M));let St=!1;pt.length!==y.cameras.length&&(y.cameras.length=0,St=!0);for(let yt=0;yt<pt.length;yt++){let Lt=pt[yt],Tt=null;if(_!==null)Tt=_.getViewport(Lt);else{let G=m.getViewSubImage(f,Lt);Tt=G.viewport,yt===0&&(t.setRenderTargetTextures(M,G.colorTexture,f.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(M))}let Nt=H[yt];Nt===void 0&&(Nt=new Ze,Nt.layers.enable(yt),Nt.viewport=new de,H[yt]=Nt),Nt.matrix.fromArray(Lt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Lt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),yt===0&&(y.matrix.copy(Nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),St===!0&&y.cameras.push(Nt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let yt=m.getDepthInformation(pt[0]);yt&&yt.isValid&&yt.texture&&x.init(t,yt,s.renderState)}}for(let pt=0;pt<v.length;pt++){let St=b[pt],Rt=v[pt];St!==null&&Rt!==void 0&&Rt.update(St,it,c||o)}q&&q(X,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),h=null}let lt=new jh;lt.setAnimationLoop(rt),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}},Pi=new Dn,G0=new xe;function W0(n,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function i(u,d){d.color.getRGB(u.fogColor.value,Zh(n)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,M,v,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),m(u,d)):d.isMeshPhongMaterial?(r(u,d),p(u,d)):d.isMeshStandardMaterial?(r(u,d),f(u,d),d.isMeshPhysicalMaterial&&_(u,d,b)):d.isMeshMatcapMaterial?(r(u,d),h(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),x(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&a(u,d)):d.isPointsMaterial?l(u,d,M,v):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===ze&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===ze&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let M=t.get(d),v=M.envMap,b=M.envMapRotation;v&&(u.envMap.value=v,Pi.copy(b),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Pi)),u.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,M,v){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*M,u.scale.value=v*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function p(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function m(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function f(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function _(u,d,M){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ze&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function h(u,d){d.matcap&&(u.matcap.value=d.matcap)}function x(u,d){let M=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X0(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let b=v.program;i.uniformBlockBinding(M,b)}function c(M,v){let b=s[M.id];b===void 0&&(h(M),b=p(M),s[M.id]=b,M.addEventListener("dispose",u));let P=v.program;i.updateUBOMapping(M,P);let S=t.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function p(M){let v=m();M.__bindingPointIndex=v;let b=n.createBuffer(),P=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function m(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let v=s[M.id],b=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,E=b.length;S<E;S++){let N=Array.isArray(b[S])?b[S]:[b[S]];for(let H=0,y=N.length;H<y;H++){let w=N[H];if(_(w,S,H,P)===!0){let g=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],D=0;for(let R=0;R<F.length;R++){let C=F[R],T=x(C);typeof C=="number"||typeof C=="boolean"?(w.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,g+D,w.__data)):C.isMatrix3?(w.__data[0]=C.elements[0],w.__data[1]=C.elements[1],w.__data[2]=C.elements[2],w.__data[3]=0,w.__data[4]=C.elements[3],w.__data[5]=C.elements[4],w.__data[6]=C.elements[5],w.__data[7]=0,w.__data[8]=C.elements[6],w.__data[9]=C.elements[7],w.__data[10]=C.elements[8],w.__data[11]=0):(C.toArray(w.__data,D),D+=T.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,g,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(M,v,b,P){let S=M.value,E=v+"_"+b;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:P[E]=S.clone(),!0;{let N=P[E];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return P[E]=S,!0}else if(N.equals(S)===!1)return N.copy(S),!0}return!1}function h(M){let v=M.uniforms,b=0,P=16;for(let E=0,N=v.length;E<N;E++){let H=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,w=H.length;y<w;y++){let g=H[y],F=Array.isArray(g.value)?g.value:[g.value];for(let D=0,R=F.length;D<R;D++){let C=F[D],T=x(C),O=b%P,k=O%T.boundary,V=O+k;b+=k,V!==0&&P-V<T.storage&&(b+=P-V),g.__data=new Float32Array(T.storage/Float32Array.BYTES_PER_ELEMENT),g.__offset=b,b+=T.storage}}}let S=b%P;return S>0&&(b+=P-S),M.__size=b,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function u(M){let v=M.target;v.removeEventListener("dispose",u);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var uo=class{constructor(t={}){let{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=new Uint32Array(4),h=new Int32Array(4),x=null,u=null,d=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=fi,this.toneMappingExposure=1;let v=this,b=!1,P=0,S=0,E=null,N=-1,H=null,y=new de,w=new de,g=null,F=new ie(0),D=0,R=e.width,C=e.height,T=1,O=null,k=null,V=new de(0,0,R,C),q=new de(0,0,R,C),rt=!1,lt=new tr,X=!1,it=!1,pt=new xe,St=new xe,Rt=new K,yt=new de,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Nt(){return E===null?T:1}let G=i;function se(I,Y){return e.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),G===null){let Y="webgl2";if(G=se(Y,I),G===null)throw se(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let zt,Wt,Ut,$t,Ht,U,A,Z,st,et,tt,mt,dt,ht,xt,ct,ft,Et,_t,bt,Ft,Ot,At,z;function at(){zt=new ag(G),zt.init(),Ot=new B0(G,zt),Wt=new eg(G,zt,t,Ot),Ut=new F0(G),Wt.reverseDepthBuffer&&Ut.buffers.depth.setReversed(!0),$t=new hg(G),Ht=new w0,U=new k0(G,zt,Ut,Ht,Wt,Ot,$t),A=new ig(v),Z=new og(v),st=new _f(G),At=new Qm(G,st),et=new lg(G,st,$t,At),tt=new dg(G,et,st,$t),_t=new ug(G,Wt,U),ct=new ng(Ht),mt=new M0(v,A,Z,zt,Wt,At,ct),dt=new W0(v,Ht),ht=new T0,xt=new I0(zt),Et=new Jm(v,A,Z,Ut,tt,f,l),ft=new U0(v,tt,Wt),z=new X0(G,$t,Wt,Ut),bt=new tg(G,zt,$t),Ft=new cg(G,zt,$t),$t.programs=mt.programs,v.capabilities=Wt,v.extensions=zt,v.properties=Ht,v.renderLists=ht,v.shadowMap=ft,v.state=Ut,v.info=$t}at();let $=new El(v,G);this.xr=$,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=zt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=zt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(I){I!==void 0&&(T=I,this.setSize(R,C,!1))},this.getSize=function(I){return I.set(R,C)},this.setSize=function(I,Y,Q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=I,C=Y,e.width=Math.floor(I*T),e.height=Math.floor(Y*T),Q===!0&&(e.style.width=I+"px",e.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(R*T,C*T).floor()},this.setDrawingBufferSize=function(I,Y,Q){R=I,C=Y,T=Q,e.width=Math.floor(I*Q),e.height=Math.floor(Y*Q),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(y)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,Y,Q,nt){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,Y,Q,nt),Ut.viewport(y.copy(V).multiplyScalar(T).round())},this.getScissor=function(I){return I.copy(q)},this.setScissor=function(I,Y,Q,nt){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,Y,Q,nt),Ut.scissor(w.copy(q).multiplyScalar(T).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(I){Ut.setScissorTest(rt=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){k=I},this.getClearColor=function(I){return I.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(I=!0,Y=!0,Q=!0){let nt=0;if(I){let j=!1;if(E!==null){let wt=E.texture.format;j=wt===Wl||wt===Gl||wt===Vl}if(j){let wt=E.texture.type,Pt=wt===Zn||wt===Oi||wt===$s||wt===xs||wt===zl||wt===Hl,Bt=Et.getClearColor(),kt=Et.getClearAlpha(),Yt=Bt.r,Xt=Bt.g,Gt=Bt.b;Pt?(_[0]=Yt,_[1]=Xt,_[2]=Gt,_[3]=kt,G.clearBufferuiv(G.COLOR,0,_)):(h[0]=Yt,h[1]=Xt,h[2]=Gt,h[3]=kt,G.clearBufferiv(G.COLOR,0,h))}else nt|=G.COLOR_BUFFER_BIT}Y&&(nt|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(nt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),ht.dispose(),xt.dispose(),Ht.dispose(),A.dispose(),Z.dispose(),tt.dispose(),At.dispose(),z.dispose(),mt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Qn),$.removeEventListener("sessionend",fn),te.stop()};function ot(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=$t.autoReset,Y=ft.enabled,Q=ft.autoUpdate,nt=ft.needsUpdate,j=ft.type;at(),$t.autoReset=I,ft.enabled=Y,ft.autoUpdate=Q,ft.needsUpdate=nt,ft.type=j}function Mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Qt(I){let Y=I.target;Y.removeEventListener("dispose",Qt),le(Y)}function le(I){ge(I),Ht.remove(I)}function ge(I){let Y=Ht.get(I).programs;Y!==void 0&&(Y.forEach(function(Q){mt.releaseProgram(Q)}),I.isShaderMaterial&&mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,Q,nt,j,wt){Y===null&&(Y=Lt);let Pt=j.isMesh&&j.matrixWorld.determinant()<0,Bt=Eo(I,Y,Q,nt,j);Ut.setMaterial(nt,Pt);let kt=Q.index,Yt=1;if(nt.wireframe===!0){if(kt=et.getWireframeAttribute(Q),kt===void 0)return;Yt=2}let Xt=Q.drawRange,Gt=Q.attributes.position,re=Xt.start*Yt,me=(Xt.start+Xt.count)*Yt;wt!==null&&(re=Math.max(re,wt.start*Yt),me=Math.min(me,(wt.start+wt.count)*Yt)),kt!==null?(re=Math.max(re,0),me=Math.min(me,kt.count)):Gt!=null&&(re=Math.max(re,0),me=Math.min(me,Gt.count));let he=me-re;if(he<0||he===1/0)return;At.setup(j,nt,Bt,Q,kt);let Ne,Zt=bt;if(kt!==null&&(Ne=st.get(kt),Zt=Ft,Zt.setIndex(Ne)),j.isMesh)nt.wireframe===!0?(Ut.setLineWidth(nt.wireframeLinewidth*Nt()),Zt.setMode(G.LINES)):Zt.setMode(G.TRIANGLES);else if(j.isLine){let qt=nt.linewidth;qt===void 0&&(qt=1),Ut.setLineWidth(qt*Nt()),j.isLineSegments?Zt.setMode(G.LINES):j.isLineLoop?Zt.setMode(G.LINE_LOOP):Zt.setMode(G.LINE_STRIP)}else j.isPoints?Zt.setMode(G.POINTS):j.isSprite&&Zt.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Zt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let qt=j._multiDrawStarts,Ee=j._multiDrawCounts,oe=j._multiDrawCount,He=kt?st.get(kt).bytesPerElement:1,Nn=Ht.get(nt).currentProgram.getUniforms();for(let L=0;L<oe;L++)Nn.setValue(G,"_gl_DrawID",L),Zt.render(qt[L]/He,Ee[L])}else if(j.isInstancedMesh)Zt.renderInstances(re,he,j.count);else if(Q.isInstancedBufferGeometry){let qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ee=Math.min(Q.instanceCount,qt);Zt.renderInstances(re,he,Ee)}else Zt.render(re,he)};function Kt(I,Y,Q){I.transparent===!0&&I.side===Wn&&I.forceSinglePass===!1?(I.side=ze,I.needsUpdate=!0,Xi(I,Y,Q),I.side=pi,I.needsUpdate=!0,Xi(I,Y,Q),I.side=Wn):Xi(I,Y,Q)}this.compile=function(I,Y,Q=null){Q===null&&(Q=I),u=xt.get(Q),u.init(Y),M.push(u),Q.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),I!==Q&&I.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();let nt=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let wt=j.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){let Bt=wt[Pt];Kt(Bt,Q,j),nt.add(Bt)}else Kt(wt,Q,j),nt.add(wt)}),M.pop(),u=null,nt},this.compileAsync=function(I,Y,Q=null){let nt=this.compile(I,Y,Q);return new Promise(j=>{function wt(){if(nt.forEach(function(Pt){Ht.get(Pt).currentProgram.isReady()&&nt.delete(Pt)}),nt.size===0){j(I);return}setTimeout(wt,10)}zt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Te=null;function qe(I){Te&&Te(I)}function Qn(){te.stop()}function fn(){te.start()}let te=new jh;te.setAnimationLoop(qe),typeof self<"u"&&te.setContext(self),this.setAnimationLoop=function(I){Te=I,$.setAnimationLoop(I),I===null?te.stop():te.start()},$.addEventListener("sessionstart",Qn),$.addEventListener("sessionend",fn),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(Y),Y=$.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,Y,E),u=xt.get(I,M.length),u.init(Y),M.push(u),St.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),lt.setFromProjectionMatrix(St),it=this.localClippingEnabled,X=ct.init(this.clippingPlanes,it),x=ht.get(I,d.length),x.init(),d.push(x),$.enabled===!0&&$.isPresenting===!0){let wt=v.xr.getDepthSensingMesh();wt!==null&&xi(wt,Y,-1/0,v.sortObjects)}xi(I,Y,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(O,k),Tt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Tt&&Et.addToRenderList(x,I),this.info.render.frame++,X===!0&&ct.beginShadows();let Q=u.state.shadowsArray;ft.render(Q,I,Y),X===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=x.opaque,j=x.transmissive;if(u.setupLights(),Y.isArrayCamera){let wt=Y.cameras;if(j.length>0)for(let Pt=0,Bt=wt.length;Pt<Bt;Pt++){let kt=wt[Pt];ti(nt,j,I,kt)}Tt&&Et.render(I);for(let Pt=0,Bt=wt.length;Pt<Bt;Pt++){let kt=wt[Pt];nn(x,I,kt,kt.viewport)}}else j.length>0&&ti(nt,j,I,Y),Tt&&Et.render(I),nn(x,I,Y);E!==null&&(U.updateMultisampleRenderTarget(E),U.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(v,I,Y),At.resetDefaultState(),N=-1,H=null,M.pop(),M.length>0?(u=M[M.length-1],X===!0&&ct.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function xi(I,Y,Q,nt){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||lt.intersectsSprite(I)){nt&&yt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(St);let Pt=tt.update(I),Bt=I.material;Bt.visible&&x.push(I,Pt,Bt,Q,yt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||lt.intersectsObject(I))){let Pt=tt.update(I),Bt=I.material;if(nt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),yt.copy(I.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),yt.copy(Pt.boundingSphere.center)),yt.applyMatrix4(I.matrixWorld).applyMatrix4(St)),Array.isArray(Bt)){let kt=Pt.groups;for(let Yt=0,Xt=kt.length;Yt<Xt;Yt++){let Gt=kt[Yt],re=Bt[Gt.materialIndex];re&&re.visible&&x.push(I,Pt,re,Q,yt.z,Gt)}}else Bt.visible&&x.push(I,Pt,Bt,Q,yt.z,null)}}let wt=I.children;for(let Pt=0,Bt=wt.length;Pt<Bt;Pt++)xi(wt[Pt],Y,Q,nt)}function nn(I,Y,Q,nt){let j=I.opaque,wt=I.transmissive,Pt=I.transparent;u.setupLightsView(Q),X===!0&&ct.setGlobalState(v.clippingPlanes,Q),nt&&Ut.viewport(y.copy(nt)),j.length>0&&yi(j,Y,Q),wt.length>0&&yi(wt,Y,Q),Pt.length>0&&yi(Pt,Y,Q),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function ti(I,Y,Q,nt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[nt.id]===void 0&&(u.state.transmissionRenderTarget[nt.id]=new $n(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ir:Zn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let wt=u.state.transmissionRenderTarget[nt.id],Pt=nt.viewport||y;wt.setSize(Pt.z,Pt.w);let Bt=v.getRenderTarget();v.setRenderTarget(wt),v.getClearColor(F),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&Et.render(Q);let kt=v.toneMapping;v.toneMapping=fi;let Yt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),u.setupLightsView(nt),X===!0&&ct.setGlobalState(v.clippingPlanes,nt),yi(I,Q,nt),U.updateMultisampleRenderTarget(wt),U.updateRenderTargetMipmap(wt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Gt=0,re=Y.length;Gt<re;Gt++){let me=Y[Gt],he=me.object,Ne=me.geometry,Zt=me.material,qt=me.group;if(Zt.side===Wn&&he.layers.test(nt.layers)){let Ee=Zt.side;Zt.side=ze,Zt.needsUpdate=!0,or(he,Q,nt,Ne,Zt,qt),Zt.side=Ee,Zt.needsUpdate=!0,Xt=!0}}Xt===!0&&(U.updateMultisampleRenderTarget(wt),U.updateRenderTargetMipmap(wt))}v.setRenderTarget(Bt),v.setClearColor(F,D),Yt!==void 0&&(nt.viewport=Yt),v.toneMapping=kt}function yi(I,Y,Q){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,wt=I.length;j<wt;j++){let Pt=I[j],Bt=Pt.object,kt=Pt.geometry,Yt=nt===null?Pt.material:nt,Xt=Pt.group;Bt.layers.test(Q.layers)&&or(Bt,Y,Q,kt,Yt,Xt)}}function or(I,Y,Q,nt,j,wt){I.onBeforeRender(v,Y,Q,nt,j,wt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(v,Y,Q,nt,I,wt),j.transparent===!0&&j.side===Wn&&j.forceSinglePass===!1?(j.side=ze,j.needsUpdate=!0,v.renderBufferDirect(Q,Y,nt,j,I,wt),j.side=pi,j.needsUpdate=!0,v.renderBufferDirect(Q,Y,nt,j,I,wt),j.side=Wn):v.renderBufferDirect(Q,Y,nt,j,I,wt),I.onAfterRender(v,Y,Q,nt,j,wt)}function Xi(I,Y,Q){Y.isScene!==!0&&(Y=Lt);let nt=Ht.get(I),j=u.state.lights,wt=u.state.shadowsArray,Pt=j.state.version,Bt=mt.getParameters(I,j.state,wt,Y,Q),kt=mt.getProgramCacheKey(Bt),Yt=nt.programs;nt.environment=I.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(I.isMeshStandardMaterial?Z:A).get(I.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Yt===void 0&&(I.addEventListener("dispose",Qt),Yt=new Map,nt.programs=Yt);let Xt=Yt.get(kt);if(Xt!==void 0){if(nt.currentProgram===Xt&&nt.lightsStateVersion===Pt)return lr(I,Bt),Xt}else Bt.uniforms=mt.getUniforms(I),I.onBeforeCompile(Bt,v),Xt=mt.acquireProgram(Bt,kt),Yt.set(kt,Xt),nt.uniforms=Bt.uniforms;let Gt=nt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=ct.uniform),lr(I,Bt),nt.needsLights=Co(I),nt.lightsStateVersion=Pt,nt.needsLights&&(Gt.ambientLightColor.value=j.state.ambient,Gt.lightProbe.value=j.state.probe,Gt.directionalLights.value=j.state.directional,Gt.directionalLightShadows.value=j.state.directionalShadow,Gt.spotLights.value=j.state.spot,Gt.spotLightShadows.value=j.state.spotShadow,Gt.rectAreaLights.value=j.state.rectArea,Gt.ltc_1.value=j.state.rectAreaLTC1,Gt.ltc_2.value=j.state.rectAreaLTC2,Gt.pointLights.value=j.state.point,Gt.pointLightShadows.value=j.state.pointShadow,Gt.hemisphereLights.value=j.state.hemi,Gt.directionalShadowMap.value=j.state.directionalShadowMap,Gt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Gt.spotShadowMap.value=j.state.spotShadowMap,Gt.spotLightMatrix.value=j.state.spotLightMatrix,Gt.spotLightMap.value=j.state.spotLightMap,Gt.pointShadowMap.value=j.state.pointShadowMap,Gt.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Xt,nt.uniformsList=null,Xt}function ar(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=ps.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function lr(I,Y){let Q=Ht.get(I);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function Eo(I,Y,Q,nt,j){Y.isScene!==!0&&(Y=Lt),U.resetTextureUnits();let wt=Y.fog,Pt=nt.isMeshStandardMaterial?Y.environment:null,Bt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:_i,kt=(nt.isMeshStandardMaterial?Z:A).get(nt.envMap||Pt),Yt=nt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xt=!!Q.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Gt=!!Q.morphAttributes.position,re=!!Q.morphAttributes.normal,me=!!Q.morphAttributes.color,he=fi;nt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(he=v.toneMapping);let Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Zt=Ne!==void 0?Ne.length:0,qt=Ht.get(nt),Ee=u.state.lights;if(X===!0&&(it===!0||I!==H)){let Ct=I===H&&nt.id===N;ct.setState(nt,I,Ct)}let oe=!1;nt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ee.state.version||qt.outputColorSpace!==Bt||j.isBatchedMesh&&qt.batching===!1||!j.isBatchedMesh&&qt.batching===!0||j.isBatchedMesh&&qt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&qt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&qt.instancing===!1||!j.isInstancedMesh&&qt.instancing===!0||j.isSkinnedMesh&&qt.skinning===!1||!j.isSkinnedMesh&&qt.skinning===!0||j.isInstancedMesh&&qt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qt.instancingMorph===!1&&j.morphTexture!==null||qt.envMap!==kt||nt.fog===!0&&qt.fog!==wt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ct.numPlanes||qt.numIntersection!==ct.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==Xt||qt.morphTargets!==Gt||qt.morphNormals!==re||qt.morphColors!==me||qt.toneMapping!==he||qt.morphTargetsCount!==Zt)&&(oe=!0):(oe=!0,qt.__version=nt.version);let He=qt.currentProgram;oe===!0&&(He=Xi(nt,Y,j));let Nn=!1,L=!1,W=!1,B=He.getUniforms(),J=qt.uniforms;if(Ut.useProgram(He.program)&&(Nn=!0,L=!0,W=!0),nt.id!==N&&(N=nt.id,L=!0),Nn||H!==I){Wt.reverseDepthBuffer?(pt.copy(I.projectionMatrix),jd(pt),$d(pt),B.setValue(G,"projectionMatrix",pt)):B.setValue(G,"projectionMatrix",I.projectionMatrix),B.setValue(G,"viewMatrix",I.matrixWorldInverse);let Ct=B.map.cameraPosition;Ct!==void 0&&Ct.setValue(G,Rt.setFromMatrixPosition(I.matrixWorld)),Wt.logarithmicDepthBuffer&&B.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&B.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,L=!0,W=!0)}if(j.isSkinnedMesh){B.setOptional(G,j,"bindMatrix"),B.setOptional(G,j,"bindMatrixInverse");let Ct=j.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),B.setValue(G,"boneTexture",Ct.boneTexture,U))}j.isBatchedMesh&&(B.setOptional(G,j,"batchingTexture"),B.setValue(G,"batchingTexture",j._matricesTexture,U),B.setOptional(G,j,"batchingIdTexture"),B.setValue(G,"batchingIdTexture",j._indirectTexture,U),B.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&B.setValue(G,"batchingColorTexture",j._colorsTexture,U));let ut=Q.morphAttributes;if((ut.position!==void 0||ut.normal!==void 0||ut.color!==void 0)&&_t.update(j,Q,He),(L||qt.receiveShadow!==j.receiveShadow)&&(qt.receiveShadow=j.receiveShadow,B.setValue(G,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(J.envMap.value=kt,J.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Y.environment!==null&&(J.envMapIntensity.value=Y.environmentIntensity),L&&(B.setValue(G,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&Ao(J,W),wt&&nt.fog===!0&&dt.refreshFogUniforms(J,wt),dt.refreshMaterialUniforms(J,nt,T,C,u.state.transmissionRenderTarget[I.id]),ps.upload(G,ar(qt),J,U)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ps.upload(G,ar(qt),J,U),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&B.setValue(G,"center",j.center),B.setValue(G,"modelViewMatrix",j.modelViewMatrix),B.setValue(G,"normalMatrix",j.normalMatrix),B.setValue(G,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Ct=nt.uniformsGroups;for(let Dt=0,Vt=Ct.length;Dt<Vt;Dt++){let jt=Ct[Dt];z.update(jt,He),z.bind(jt,He)}}return He}function Ao(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Co(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,Y,Q){Ht.get(I.texture).__webglTexture=Y,Ht.get(I.depthTexture).__webglTexture=Q;let nt=Ht.get(I);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=Q===void 0,nt.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){let Q=Ht.get(I);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,Q=0){E=I,P=Y,S=Q;let nt=!0,j=null,wt=!1,Pt=!1;if(I){let kt=Ht.get(I);if(kt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(G.FRAMEBUFFER,null),nt=!1;else if(kt.__webglFramebuffer===void 0)U.setupRenderTarget(I);else if(kt.__hasExternalTextures)U.rebindTextures(I,Ht.get(I.texture).__webglTexture,Ht.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Gt=I.depthTexture;if(kt.__boundDepthTexture!==Gt){if(Gt!==null&&Ht.has(Gt)&&(I.width!==Gt.image.width||I.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);let Xt=Ht.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[Y])?j=Xt[Y][Q]:j=Xt[Y],wt=!0):I.samples>0&&U.useMultisampledRTT(I)===!1?j=Ht.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?j=Xt[Q]:j=Xt,y.copy(I.viewport),w.copy(I.scissor),g=I.scissorTest}else y.copy(V).multiplyScalar(T).floor(),w.copy(q).multiplyScalar(T).floor(),g=rt;if(Ut.bindFramebuffer(G.FRAMEBUFFER,j)&&nt&&Ut.drawBuffers(I,j),Ut.viewport(y),Ut.scissor(w),Ut.setScissorTest(g),wt){let kt=Ht.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,Q)}else if(Pt){let kt=Ht.get(I.texture),Yt=Y||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.__webglTexture,Q||0,Yt)}N=-1},this.readRenderTargetPixels=function(I,Y,Q,nt,j,wt,Pt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt]),Bt){Ut.bindFramebuffer(G.FRAMEBUFFER,Bt);try{let kt=I.texture,Yt=kt.format,Xt=kt.type;if(!Wt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-nt&&Q>=0&&Q<=I.height-j&&G.readPixels(Y,Q,nt,j,Ot.convert(Yt),Ot.convert(Xt),wt)}finally{let kt=E!==null?Ht.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(I,Y,Q,nt,j,wt,Pt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Ht.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt]),Bt){let kt=I.texture,Yt=kt.format,Xt=kt.type;if(!Wt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-nt&&Q>=0&&Q<=I.height-j){Ut.bindFramebuffer(G.FRAMEBUFFER,Bt);let Gt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Gt),G.bufferData(G.PIXEL_PACK_BUFFER,wt.byteLength,G.STREAM_READ),G.readPixels(Y,Q,nt,j,Ot.convert(Yt),Ot.convert(Xt),0);let re=E!==null?Ht.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(G.FRAMEBUFFER,re);let me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zd(G,me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Gt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,wt),G.deleteBuffer(Gt),G.deleteSync(me),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,Q=0){I.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);let nt=Math.pow(2,-Q),j=Math.floor(I.image.width*nt),wt=Math.floor(I.image.height*nt),Pt=Y!==null?Y.x:0,Bt=Y!==null?Y.y:0;U.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,Pt,Bt,j,wt),Ut.unbindTexture()},this.copyTextureToTexture=function(I,Y,Q=null,nt=null,j=0){I.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,I=arguments[1],Y=arguments[2],j=arguments[3]||0,Q=null);let wt,Pt,Bt,kt,Yt,Xt;Q!==null?(wt=Q.max.x-Q.min.x,Pt=Q.max.y-Q.min.y,Bt=Q.min.x,kt=Q.min.y):(wt=I.image.width,Pt=I.image.height,Bt=0,kt=0),nt!==null?(Yt=nt.x,Xt=nt.y):(Yt=0,Xt=0);let Gt=Ot.convert(Y.format),re=Ot.convert(Y.type);U.setTexture2D(Y,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let me=G.getParameter(G.UNPACK_ROW_LENGTH),he=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ne=G.getParameter(G.UNPACK_SKIP_PIXELS),Zt=G.getParameter(G.UNPACK_SKIP_ROWS),qt=G.getParameter(G.UNPACK_SKIP_IMAGES),Ee=I.isCompressedTexture?I.mipmaps[j]:I.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Ee.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Bt),G.pixelStorei(G.UNPACK_SKIP_ROWS,kt),I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,Yt,Xt,wt,Pt,Gt,re,Ee.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,Yt,Xt,Ee.width,Ee.height,Gt,Ee.data):G.texSubImage2D(G.TEXTURE_2D,j,Yt,Xt,wt,Pt,Gt,re,Ee),G.pixelStorei(G.UNPACK_ROW_LENGTH,me),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,he),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ne),G.pixelStorei(G.UNPACK_SKIP_ROWS,Zt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qt),j===0&&Y.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Ut.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,Q=null,nt=null,j=0){I.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,nt=arguments[1]||null,I=arguments[2],Y=arguments[3],j=arguments[4]||0);let wt,Pt,Bt,kt,Yt,Xt,Gt,re,me,he=I.isCompressedTexture?I.mipmaps[j]:I.image;Q!==null?(wt=Q.max.x-Q.min.x,Pt=Q.max.y-Q.min.y,Bt=Q.max.z-Q.min.z,kt=Q.min.x,Yt=Q.min.y,Xt=Q.min.z):(wt=he.width,Pt=he.height,Bt=he.depth,kt=0,Yt=0,Xt=0),nt!==null?(Gt=nt.x,re=nt.y,me=nt.z):(Gt=0,re=0,me=0);let Ne=Ot.convert(Y.format),Zt=Ot.convert(Y.type),qt;if(Y.isData3DTexture)U.setTexture3D(Y,0),qt=G.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)U.setTexture2DArray(Y,0),qt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ee=G.getParameter(G.UNPACK_ROW_LENGTH),oe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),He=G.getParameter(G.UNPACK_SKIP_PIXELS),Nn=G.getParameter(G.UNPACK_SKIP_ROWS),L=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,he.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,he.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,kt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Yt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Xt),I.isDataTexture||I.isData3DTexture?G.texSubImage3D(qt,j,Gt,re,me,wt,Pt,Bt,Ne,Zt,he.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,j,Gt,re,me,wt,Pt,Bt,Ne,he.data):G.texSubImage3D(qt,j,Gt,re,me,wt,Pt,Bt,Ne,Zt,he),G.pixelStorei(G.UNPACK_ROW_LENGTH,Ee),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,oe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,He),G.pixelStorei(G.UNPACK_SKIP_ROWS,Nn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,L),j===0&&Y.generateMipmaps&&G.generateMipmap(qt),Ut.unbindTexture()},this.initRenderTarget=function(I){Ht.get(I).__webglFramebuffer===void 0&&U.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?U.setTextureCube(I,0):I.isData3DTexture?U.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?U.setTexture2DArray(I,0):U.setTexture2D(I,0),Ut.unbindTexture()},this.resetState=function(){P=0,S=0,E=null,Ut.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Xl?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===vo?"display-p3":"srgb"}};var Ss=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zi=class extends en{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function q0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends Ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,a=2*e-i;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,l=2*i-e;break;case Fc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,_=this._weightNext,h=(i-e)/(s-e),x=h*h,u=x*h,d=-f*u+2*f*x-f*h,M=(1+f)*u+(-1.5-2*f)*x+(-.5+f)*h+1,v=(-1-_)*u+(1.5+_)*x+.5*h,b=_*u-_*x;for(let P=0;P!==a;++P)r[P]=d*o[p+P]+M*o[c+P]+v*o[l+P]+b*o[m+P];return r}},Cl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=(i-e)/(s-e),m=1-p;for(let f=0;f!==a;++f)r[f]=o[c+f]*m+o[l+f]*p;return r}},Rl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&q0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*i,f=m-i,_=m+i;for(let h=0;h!==i;++h){let x=e[m+h];if(x!==e[f+h]||x!==e[_+h]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*i,f=o*i;for(let _=0;_!==i;++_)e[f+_]=e[m+_]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=hl;var Hi=class extends Tn{constructor(t,e,i){super(t,e,i)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Kr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Tn{};Pl.prototype.ValueTypeName="color";var Il=class extends Tn{};Il.prototype.ValueTypeName="number";var Ll=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends Tn{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Tn{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Kr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Tn{};Dl.prototype.ValueTypeName="vector";var Ul=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,m){return c.push(p,m),this},this.removeHandler=function(p){let m=c.indexOf(p);return m!==-1&&c.splice(m,2),this},this.getHandler=function(p){for(let m=0,f=c.length;m<f;m+=2){let _=c[m],h=c[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return h}return null}}},Y0=new Ul,Nl=class{constructor(t){this.manager=t!==void 0?t:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},po=class extends er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wa=new xe,Ah=new K,Ch=new K,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rh=new xe,Xs=new K,Sa=new K,Fl=class extends mo{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Xs),Sa.copy(i.position),Sa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Sa),i.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Rh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}},go=class extends er{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ol=class extends mo{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zl="\\[\\]\\.:\\/",Z0=new RegExp("["+Zl+"]","g"),jl="[^"+Zl+"]",j0="[^"+Zl.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",jl),K0=/(WCOD+)?/.source.replace("WCOD",j0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),t_=new RegExp("^"+$0+K0+J0+Q0+"$"),e_=["material","materials","bones","map"],kl=class{constructor(t,e,i){let s=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=t_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=kl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var nr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xo=class extends jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function eu(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,o=0,a=new WeakMap;function l(p,m){let f=Math.min(1.35,devicePixelRatio||1,1024/Math.max(p,m));e=n.width=Math.max(1,Math.round(f*p)),i=n.height=Math.max(1,Math.round(f*m)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function c(p,m){o||(o=requestAnimationFrame(()=>{if(o=0,!s)return;let f=s.data;f.fill(0),r.fill(1/0),p.updateMatrixWorld(!0),m.updateMatrixWorld(!0);let _=new xe().multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);p.traverse(h=>{if(!h.isMesh||!h.userData.zone)return;let x=h.geometry,u=h.material,d=x.attributes.position.array,M=x.index.array,v=x.attributes.color?.array,b=x.attributes.uv?.array,P=new xe().multiplyMatrices(_,h.matrixWorld).elements,S=new Float32Array(d.length),E;if(b&&u.map){let y=u.map.image;a.has(y)||a.set(y,y.getContext("2d").getImageData(0,0,y.width,y.height)),E=a.get(y)}let N=u.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),H=u.userData.flux;for(let y=0;y<d.length;y+=3){let w=d[y],g=d[y+1],F=d[y+2];S[y]=(P[0]*w+P[4]*g+P[8]*F+P[12]+1)*e*.5,S[y+1]=(1-P[1]*w-P[5]*g-P[9]*F-P[13])*i*.5,S[y+2]=(P[2]*w+P[6]*g+P[10]*F+P[14])*m.far*i*m.zoom/(2*(m.top-m.bottom))}for(let y=0;y<M.length;y+=3){let w=3*M[y],g=3*M[y+1],F=3*M[y+2],D=S[w],R=S[w+1],C=S[w+2],T=S[g]-D,O=S[g+1]-R,k=S[g+2]-C,V=S[F]-D,q=S[F+1]-R,rt=S[F+2]-C,lt=T*q-O*V;if(lt>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(D,S[g],S[F])-.5)),it=Math.min(e-1,Math.floor(Math.max(D,S[g],S[F])-.5)),pt=Math.max(0,Math.ceil(Math.min(R,S[g+1],S[F+1])-.5)),St=Math.min(i-1,Math.floor(Math.max(R,S[g+1],S[F+1])-.5));if(X>it||pt>St)continue;let Rt=O*rt-k*q,yt=k*V-T*rt,Lt=Math.sqrt(Rt*Rt+yt*yt+lt*lt),Tt=Math.max(0,(-.42*Rt-.67*yt-.6*lt)/Lt),Nt=H?H*(.65-.35*lt/Lt):.63+.49*Tt,G=N[0]*Nt,se=N[1]*Nt,zt=N[2]*Nt;for(let Wt=pt;Wt<=St;Wt++)for(let Ut=X;Ut<=it;Ut++){let $t=Ut+.5-D,Ht=Wt+.5-R,U=($t*q-Ht*V)/lt,A=(Ht*T-$t*O)/lt,Z=1-U-A;if(U<-1e-5||A<-1e-5||Z<-1e-5)continue;let st=Wt*e+Ut,et=C+k*U+rt*A;if(et>=r[st])continue;r[st]=et;let tt=4*st;if(v)for(let mt=0;mt<3;mt++)f[tt+mt]=255*Math.sqrt(Math.max(0,Nt*(Z*v[w+mt]+U*v[g+mt]+A*v[F+mt])));else if(E){let mt=2*M[y],dt=2*M[y+1],ht=2*M[y+2],xt=Math.min(E.width-1,Math.max(0,Math.floor(E.width*(b[mt]*Z+b[dt]*U+b[ht]*A)))),ft=4*(Math.min(E.height-1,Math.max(0,Math.floor(E.height*(1-b[mt+1]*Z-b[dt+1]*U-b[ht+1]*A))))*E.width+xt);for(let Et=0;Et<3;Et++)f[tt+Et]=Nt*E.data[ft+Et]}else f[tt]=G,f[tt+1]=se,f[tt+2]=zt;f[tt+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function n_(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=r*r,a=0;for(let c=0;c<=48;c++)for(let p=0;p<=48;p++){let m=(c/48-.5)*t.h,f=(p/48-.5)*t.w,_=n.kit===2?1/(1+(.25*f*f+(m+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(m+t.h/2)**2:f*f+m*m)/1600):0;if(t.route.runs)_=globalThis.Wind.flux(t.route,f,m,o);else for(let h=1;h<t.route.points.length;h++){let[x,u,d,M]=t.route.points[h],v=t.route.points[h-1],b=Math.hypot(x-v[0],u-v[1],d-v[2]),P=2*t.rt*Math.sin((Math.PI*2*p/48-1.5*Math.PI-M)*.5),S=9+n.tape*.5+d-c/48*t.h,E=o+P*P+S*S;_+=b/(E*Math.sqrt(E))}a=Math.max(a,_),s[p+49*c]=_}let l=.61/Math.max(1e-5,a);return(c,p,m)=>{let f=t.tube?Math.atan2(c,-p)/(2*Math.PI)+.5:c/t.w+.5,_=t.tube?(m-t.zi)/t.h:p/t.h+.5,h=Math.min(48-1e-5,Math.max(0,f*48)),x=Math.min(48-1e-5,Math.max(0,_*48)),u=h|0,d=x|0,M=49*d+u;return h-=u,x-=d,(.39+l*((1-x)*((1-h)*s[M]+h*s[M+1])+x*((1-h)*s[M+49]+h*s[M+49+1])))*n.exposure}}function nu(n,t,e,i,s){let r=n.v,o=new Float32Array(r.length),a=s?n_(t,e):null;for(let l=0;l<r.length;l+=3){let c=r[l],p=r[l+1],m=r[l+2],f=e.tube?Math.hypot(c,p)-e.ri:m-e.D,_=n.ink?.[l]||0,h=n.ink?.[l+1]||0,x=n.ink?.[l+2]||0;if(s){let u=Math.max(.2,f-.1*(_+h+x)),d=t.colour?2.16:1.55,M=a(c,p,m)*Math.exp(-d*(u-1)-.132*(_+h+x)),v=Math.max(.003,M);o[l]=.005+v*(.35+.82*i.r)*Math.exp(-.3*_-.052*h-.028*x),o[l+1]=.004+v*(.3+.74*i.g)*Math.exp(-.045*_-.55*h-.045*x),o[l+2]=.003+v*(.23+.664*i.b)*Math.exp(-.035*_-.053*h-1.045*x)}else{let u=.74+.18*Math.max(0,Math.min(1,(t.hi-f)/(t.hi-t.lo)));o[l]=u*i.r*Math.exp(-.06*_),o[l+1]=u*i.g*Math.exp(-.06*h),o[l+2]=u*i.b*Math.exp(-.06*x)}}if(s&&t.scatter>0){let l=new Float32Array(o.length),c=new Uint16Array(o.length/3),p=n.t;for(let m=0;m<2;m++){l.fill(0),c.fill(0);for(let f=0;f<p.length;f+=3){let _=p[f],h=p[f+1],x=p[f+2];if(!(!e.tube&&(r[3*_+2]<=e.D+.01||r[3*h+2]<=e.D+.01||r[3*x+2]<=e.D+.01))){c[_]+=2,c[h]+=2,c[x]+=2;for(let u=0;u<3;u++){let d=3*_+u,M=3*h+u,v=3*x+u;l[d]+=o[M]+o[v],l[M]+=o[d]+o[v],l[v]+=o[d]+o[M]}}}for(let f=0;f<o.length;f++)c[f/3|0]&&(o[f]+=t.scatter*(l[f]/c[f/3|0]-o[f]))}}return o}var iu={type:"change"},Kl={type:"start"},ru={type:"end"},Mo=new Qs,su=new bn,i_=Math.cos(70*Xh.DEG2RAD),Ie=new K,je=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$l=1e-6,wo=class extends xo{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.enabled=!0,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gi.ROTATE,MIDDLE:Gi.DOLLY,RIGHT:Gi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new Sn,this._lastTargetPosition=new K,this._quat=new Sn().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nr,this._sphericalDelta=new nr,this._scale=1,this._panOffset=new K,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new K,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=r_.bind(this),this._onPointerDown=s_.bind(this),this._onPointerUp=o_.bind(this),this._onContextMenu=f_.bind(this),this._onMouseWheel=c_.bind(this),this._onKeyDown=h_.bind(this),this._onTouchStart=u_.bind(this),this._onTouchMove=d_.bind(this),this._onMouseDown=a_.bind(this),this._onMouseMove=l_.bind(this),this._interceptControlDown=p_.bind(this),this._interceptControlUp=m_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(iu),this.update(),this.state=pe.NONE}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=je:i>Math.PI&&(i-=je),s<-Math.PI?s+=je:s>Math.PI&&(s-=je),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ie.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new K(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Mo.origin.copy(this.object.position),Mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Mo.direction))<i_?this.object.lookAt(this.target):(su.setFromNormalAndCoplanarPoint(this.object.up,this.target),Mo.intersectPlane(su,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$l||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$l||this._lastTargetPosition.distanceToSquared(this.target)>$l?(this.dispatchEvent(iu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?je/60*this.autoRotateSpeed*t:je/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-je*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(je*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-je*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(je*this._rotateDelta.x/e.clientHeight),this._rotateUp(je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function s_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function r_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function o_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ru),this.state=pe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function a_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=pe.DOLLY;break;case Gi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pe.ROTATE}break;case Gi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Kl)}function l_(n){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function c_(n){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(n.preventDefault(),this.dispatchEvent(Kl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ru))}function h_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function u_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Wi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=pe.TOUCH_ROTATE;break;case Wi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case Wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=pe.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Kl)}function d_(n){switch(this._trackPointer(n),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=pe.NONE}}function f_(n){this.enabled!==!1&&n.preventDefault()}function p_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function m_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var So=class extends Ss{constructor(){super();let t=new Bi;t.deleteAttribute("uv");let e=new gi({side:ze}),i=new gi,s=new go(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new fe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new fe(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new fe(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new fe(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new fe(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let p=new fe(t,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);let m=new fe(t,i);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let f=new fe(t,Cs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let _=new fe(t,Cs(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let h=new fe(t,Cs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let x=new fe(t,Cs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let u=new fe(t,Cs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new fe(t,Cs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Cs(n){let t=new mi;return t.color.setScalar(n),t}var{sin:dn,cos:Jl,abs:ou}=Math,g_=0,sr=new Float32Array(65536),Ql=1124;for(let n=0;n<65536;n++)Ql=Math.imul(Ql,1664525)+1013904223>>>0,sr[n]=Ql/2147483648-1;function Se(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(sr[s&65535]*(1-n)+sr[s+1&65535]*n)*(1-t)+(sr[s+257&65535]*(1-n)+sr[s+258&65535]*n)*t}var tc=n=>Math.max(0,Math.min(n,1));function au(n,t){return Se(n*.065,t*.065)+.47*Se(.16*n,.16*t)+.21*Se(n*.36,t*.36)+.1*Se(n*.86,t*.86)+.05*Se(n*1.65,t*1.65)+.03*Se(n*4.9,t*4.9)}function lu(n,t){let e=t+1.39*Se(n/61,t/13)+.52*Se(n/24,t/8)+.22*Se(n/9.6,t/5),i=e+.09*Se(n/6,e/2)+.55*dn(n/26+t*.32),s=Se(n*.039,i*.74),r=Se(n*.12,i*4.8),o=Se(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*dn(n*.025))/2.7,c=a*a+l*l,p=.8*Math.exp(-c)*dn(l*2),m=i*3.47+p*4.6+.43*s+1.7*Se(n*.015,i*.28),f=tc(dn(m)*.5+.5),_=Math.max(0,Se(n*.2,i*6.48)-.32);return .99+.24*Se(n/50,e*.28)+.12*s+.115*r+.065*o+.044*dn(m*4.74)-.19*f**6+.1*dn(m)-.44*_-.17*Math.exp(-c*3)+.09*dn(9*c)*Math.exp(-c)}function cu(n,t,e,i,s){let r=e*.034+i*.021,o=.86+.19*dn(r*1.92)+.14*dn(r*4.32+1.3)+.25*Math.pow(Math.max(0,Jl(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,dn(r*3.25)),8),a=.85+.26*Jl(2*s+.2)+.27*Math.pow(Math.max(0,Jl(4*s-2)),6);return .04+(.076*Se(n*.013,t*9)+.052*Se(n*.19,t*13)+.025*Se(n*.31,t*6))+(g_===1?.37*o+.63*a:o)}function hu(n,t,e){let i=n+.26*t,s=t-.27*n,r=au(i*.38+12,s*.38+5),o=au(i,s)*.62+r*.78,a=ou(dn((i+.83*s)*.105+o+Se(n*.027,t*.024+5))),l=ou(dn((i-.56*s)*.144+o*1.6-.41)),c=tc(.65+.6*Se(i*.04,s*.053)),p=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*c,m=tc(.58+.47*Se(i*.026,s*.031+62))*Math.exp(-a*4);return e===0?1+.047*r+.055*o-p-.13*m:1+.16*r+.16*o+4.4*p+.7*m}var To=n=>n.shape!==2&&n.vertical;var rr=(...n)=>new K(...n),__=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function uu(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new uo({canvas:e,context:s,...i}):eu(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new Ss,a=new Ms(-1,1,1,-1,.1,9e3),l=new ui,c=new wo(a,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,o.add(l),s){let w=new ws(r),g=new So;o.environment=w.fromScene(g,.03).texture,o.environmentIntensity=.46,g.dispose(),w.dispose()}o.add(new po(16776437,13754592,.91));for(let[w,g,F]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let D=new _o(F,g);D.position.set(...w),o.add(D)}function p(){let w=document.createElement("canvas");w.width=w.height=256;let g=w.getContext("2d"),F=g.createRadialGradient(128,128,0,128,128,128);for(let[R,C]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])F.addColorStop(R,"rgba(22,39,42,"+C+")");g.fillStyle=F,g.fillRect(0,0,256,256);let D=new fe(new bs(1,1),new mi({transparent:!0,map:new zi(w),depthWrite:!1,opacity:.77}));return o.add(D),D.rotation.x=-Math.PI*.5,D}let m=p(),f=0,_,h,x,u,d=null,M="",v=null;function b(){r.render(o,a)}c.addEventListener("change",b);function P(){let w=[_.style,_.marble,h.w,h.h,h.round,Je(_)[0]].join();if(M===w)return d;d?.dispose(),M=w;let g=document.createElement("canvas"),F=g.width=640,D=g.height=640,R=g.getContext("2d"),C=R.createImageData(F,D),T=new ie(Je(_)[0]).convertLinearToSRGB().toArray();for(let O=0;O<D;O++)for(let k=0;k<F;k++){let V=4*(k+O*F),q=h.A*(k/F*2-1),rt=h.B*(1-O/D*2),lt=q,X=rt;h.round?(lt=Math.atan2(rt,q)*h.A,X=h.A-Math.hypot(q,rt)):h.A-Math.abs(q)<h.B-Math.abs(rt)?(lt=rt,X=h.A-Math.abs(q)):X=h.B-Math.abs(rt);let it=_.style===3?lu(lt,X):_.style===4?cu(lt,X,q,rt,0):hu(q,rt,_.marble);for(let pt=0;pt<3;pt++)C.data[V+pt]=255*T[pt]*it;C.data[V+3]=255}return R.putImageData(C,0,0),d=new zi(g),d.colorSpace=hn,d.anisotropy=4,d}function S(w,g,F,D={}){let R=new Jn,C=w.v,T=Je(_);R.setAttribute("position",new Ue(C,3)),R.setIndex(new Ue(w.t,1)),R.computeVertexNormals();let O;if(g==="picture"){let V=x&&f!==8,q=nu(w,_,h,new ie(_.colour?"#fffdf9":T[3]),V);R.setAttribute("color",new Ue(q,3)),O=new gi({vertexColors:!0,color:V?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:V?.1:.22}),O.userData.flux=V?.15+.085*_.dimmer:0,O.customProgramCacheKey=()=>String(O.userData.flux),V&&(O.onBeforeCompile=rt=>{rt.fragmentShader=rt.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(_.dimmer||10)).toFixed(3)};`)})}else{let V=!h.tea&&_.style>=3&&w.idx===0&&!_.monoView,q={color:T[w.idx]||8556690,flatShading:g!=="picture",roughness:V&&_.style===4?.36:.57,metalness:V&&_.style===4?.52:.075,...D};if(V){let rt=new Float32Array(C.length/3*2);for(let lt=0,X=0;lt<C.length;lt+=3,X+=2)rt[X]=.5+.5*C[lt]/h.A,rt[X+1]=.5+.5*(g==="foot"&&!h.tube?C[lt+2]-22:C[lt+1])/h.B;R.setAttribute("uv",new Ue(rt,2)),q.map=P(),q.color=16777215}O=new gi(q)}let k=new fe(R,O);return k.userData={zone:g,name:F},l.add(k),k}function E(w){for(let g of[...l.children])(!w||w(g))&&(l.remove(g),g.geometry.dispose(),g.material.dispose())}function N(w,g,F,D,R,C=!0){_=w,h=ve(_),x=D,f=F,u=g,E(),l.rotation.x=h.tube||f===8&&!To(_)?-Math.PI/2:0,o.environmentIntensity=f===7&&!x||f===8?.19:.46;let T=[null,null,null,["rear","foot","light"],h.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][f];h.tea&&f===4&&(T=["foot"]);for(let k of g.parts)if(!(k.zone==="locks"||T&&!T.includes(k.zone)))for(let V of k.pieces)S(V,k.zone,k.name);if((!T||T.includes("picture"))&&S(br(_,R,!0).mono,"picture","Lithophane"),f===8&&To(_))for(let k of g.ribs||[])S(k,"rib",k.name,{color:14982472,metalness:.1});for(let k of g.refs){let V=k.name==="LED tape";if(k.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(f)&&S(k,"guide",k.name,{color:k.c,emissive:k.c,emissiveIntensity:.31});continue}(f===6||f===3||f===4||k.name==="LED tea light"&&f!==7&&f!==8)&&S(k,V?"strip":"kit",k.name,k.name==="LED tea light"?{color:15985366,...x?{emissive:16756294,emissiveIntensity:.035*_.dimmer}:{}}:{color:k.c,...V&&x?{emissive:16756294,emissiveIntensity:.054*_.dimmer}:{}})}if(f===6)for(let k of l.children){let V=k.userData.zone;h.tube?(k.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[V],V==="diffuser"&&(k.position.x=h.A*2.35),V==="picture"&&(k.position.x=h.A*4.64)):(k.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[V],V==="foot"&&(k.position.y=-38))}let O=new Kn().setFromObject(l,!0);v={center:O.getCenter(rr()),size:O.getSize(rr())},m.visible=f===9||f===8||f===0||f===1||f===2||f===5,m.position.set(v.center.x,O.min.y-.4,v.center.z),m.scale.set(v.size.x*1.72,v.size.z*1.94,1),C?y():b()}function H(){let w=t.clientWidth,g=t.clientHeight;if(!w||!g||(r.setSize(w,g,!1),!v))return;let{size:F}=v,D=a.position.clone().sub(c.target).normalize(),R=rr().crossVectors(a.up,D).normalize(),C=rr().crossVectors(D,R);function T(k){return Math.abs(k.x)*F.x+Math.abs(k.y)*F.y+Math.abs(k.z)*F.z}let O=Math.max(T(C)/(.86*g),T(R)/(.86*w))*g/2;a.left=-O*w/g,a.right=O*w/g,a.top=O,a.bottom=-O,a.updateProjectionMatrix(),b()}function y(){if(!v)return;a.zoom=1;let w=f===9?h.tube?[.48,.29,1]:[.42,.39,1]:f===8?To(_)?[1,.58,.9]:[.6,1,.84]:h.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][f]:__[f];c.target.copy(v.center),a.position.copy(v.center).addScaledVector(rr(...w).normalize(),1200),c.update(),H()}new ResizeObserver(H).observe(t),n("home").onclick=y;for(let[w,g]of[["plus",1.22],["minus",1/1.22]])n(w).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*g)),a.updateProjectionMatrix(),b()};return{show:N,home:y}}function du(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),o=i.height=Math.round(t*s),a=i.getContext("2d",{willReadFrequently:!0});if(e){let h=Math.max(r/e.width,o/e.height);a.drawImage(e,(r-h*e.width)/2,(o-h*e.height)/2,h*e.width,h*e.height);let x=a.getImageData(0,0,r,o),u=x.data;for(let d=0;d<u.length;d+=4){let M=u[d]*.21+u[d+1]*.72+u[d+2]*.07;u[d]=u[d+1]=u[d+2]=M}a.putImageData(x,0,0)}else{let u=function(D,R,C,T,O,k=1){a.strokeStyle=O,a.lineWidth=k,a.beginPath(),a.moveTo(D,R),a.lineTo(C,T),a.stroke()},d=function(D,R){a.fillStyle=R,a.beginPath();for(let C of D)a.lineTo(...C);a.closePath(),a.fill()},M=function(D,R,C,T){a.fillStyle=T,a.beginPath(),a.arc(D,R,C,0,Math.PI*2),a.fill()},y=function(D,R,C,T){let O=[[D,R-C]];for(let k of[-1,1]){let V=[];for(let q=0;q<16;q++){let rt=(q+1)/17;V.push([D+C*k*(.015+.108*rt)*(.6+.65*x()),R-C*(1-rt)],[D+C*k*(.009+.046*rt),R-C*(1-rt+.022)])}k>0&&V.reverse(),O.push(...V)}d(O,T),u(D,R-C*.47,D,R+1,T,Math.max(1,C*.019))},w=function(D,R,C,T){let O=D.map(([V,q])=>[V*r,q*o]),k=[];for(let V=1;V<O.length;V++){let[q,rt]=O[V-1],[lt,X]=O[V];for(let it=q;it<lt;it+=1.75){let pt=(it-q)/(lt-q),St=rt+(X-rt)*pt+o*(.003*Math.sin(.06*it)+.0025*Math.cos(.102*it)+.0035*(x()-.5)+.0045*Math.sin(.031*it))*Math.sin(Math.PI*pt);k.push([it,St])}}if(d([...k,[r+2,b],[-2,b]],v(R)),C)for(let[V,q]of k){let rt=Math.sin(V*.025)*.018+.019,lt=(rt+x()*.026)*o,X=lt*(.55+.6*Math.sin(V*.033));q<b-.13*o&&d([[V-1,q],[V+2,q],[V+X,q+lt]],"rgba(255,255,255,"+(.4*x()+.16)+")")}if(T)for(let[V,q]of k)x()<.7&&y(V,q+5,T*o*(.17+.83*x()**2),v(R))};var c=u,p=d,m=M,f=y,_=w;let h=18042,x=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,v=D=>"rgb("+D+","+D+","+D+")",b=.673*o,P=r*.634,S=.3*o,E=.184*Math.min(r,o),N=a.createLinearGradient(0,0,0,b);for(let[D,R]of[[0,131],[.32,213],[.74,251],[1,185]])N.addColorStop(D,v(R));a.fillStyle=N,a.fillRect(0,0,r,o);let H=a.createRadialGradient(P,S,E*.92,P,S,2.1*E);H.addColorStop(0,"#fff7"),H.addColorStop(1,"#fff0"),a.fillStyle=H,a.fillRect(0,0,r,o),M(P,S,E,"white");for(let D=0;D<96;D++){let R=x()*r,C=x()*.22*o;M(R,C,.4+x()*1.6,"#ffffffaa")}for(let D=0;D<16;D++){let R=x()*r-.1*r,C=(.06+.34*x())*o,T=r*(.06+x()*.36);d([[R,C],[R+T*.55,C-o*.0035],[R+T,C+2],[R+T*.38,C+3]],"#ffffff4a")}for(let D=0;D<6;D++){let R=r*(.18+D*.041),C=o*(.205-.028*Math.sin(D*1.25)-D*.008),T=(.007+x()*.006)*r;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(R-T,C-.55*T),a.quadraticCurveTo(R-.2*T,C-.4*T,R,C),a.quadraticCurveTo(R+.3*T,C-.55*T,R+T,C-.45*T),a.stroke()}w([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),w([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),w([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),w([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),w([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),w([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let g=document.createElement("canvas");g.width=r,g.height=o,g.getContext("2d").drawImage(i,0,0);for(let D=Math.floor(b);D<o;D+=2){let R=D-b,C=R/(o-b);a.drawImage(g,0,b-R*.86,r,2,(x()-.5)*C*28,D,r,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*C)+")",a.fillRect(0,D,r,2);for(let O=0;O<7;O++){let k=x()*r;u(k,D,k+x()*r*.14,D,"#ffffff42",1+x())}let T=(.11+.42*C)*r*x()**2;u(P-T*.5+(x()-.5)*r*.08,D,P+T*.47,D,"#ffffffaa",x()*2)}for(let D of[0,1]){let R=D*r,C=D?-1:1,T=D?.94:.87;d([[R,o*T],[R+C*r*.42,o],[R,o]],"#292929");for(let O=0;O<74;O++){let k=x()**2*.42;y(R+C*k*r,o*(T+(1-T)*k/.42)+.026*o,(.1+.36*x()**3)*o*(1-k/.42),v(26+Math.round(x()*22)))}}let F=a.createLinearGradient(0,o*.8,0,o);F.addColorStop(0,"#12121200"),F.addColorStop(1,"#12121299"),a.fillStyle=F,a.fillRect(0,.8*o,r,o*.2)}let l=new zi(i);return l.anisotropy=4,l.colorSpace=Ln,l}function fu(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(L,W)=>'<button class="secondary" id="'+L+'">'+W+"</button>",o=(L,W)=>'<button class="primary full" id="'+L+'">'+W+"</button>";function a(){let L=Wo(g),W=L.optimum.toFixed(2),B=g.pitch===L.optimum,J=L.mb>=1e3?(L.mb/1e3).toFixed(2)+" GB":L.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(L.heavy?"warn":"")+'"><div class="between"><b>'+L.level+"</b>"+(B?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+W+" mm</button>")+"</div><p>"+W+" mm is suggested for this nozzle and picture type. "+(L.ratio>1.01?L.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(L.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+At("Dense surface STL",J)+At("Working memory scale",L.mem>=1e3?(L.mem/1e3).toFixed(2)+" GB":L.mem+" MB")+at("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(T.tea?Rn:Zi)+"</p></div>";function c(){let L=Bs(g),W=e.filter(Boolean).length;return z("Assembly checklist","Exploded \u2197","explode")+at("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+W*10+'%"></div></div>'+At("Completed",W+" / 10")+'<div class="buildlist">'+L.map(([B,J,ut],Ct)=>'<div class="step '+(i===Ct?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+Ct+'" aria-label="Complete '+B+'" '+(e[Ct]?"checked":"")+'><button data-step="'+Ct+'"><span>'+String(Ct+1).padStart(2,"0")+"</span> "+B+"</button></div>"+(i===Ct?"<p>"+ut+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+bt(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+Fs(g).map(([,B,J,ut])=>"<p><b>"+B+" \xD7 "+J+"</b><br>"+ut+"</p>").join("")+"</details>"+At("Lighting",globalThis.Wind.label(T.route))+l()}function p(L,W,B=!0){clearTimeout(St);let J=h("task");J.hidden=!1,h("job").textContent=L,h("bar").value=W,h("percentage").textContent=W+"%",h("cancel").hidden=!B,W===100&&(St=setTimeout(()=>J.hidden=!0,2500))}function m(L,W){se(L,W),p("Download ready \xB7 "+(W.size>999999?(W.size/1e6).toFixed(2)+" MB":Math.ceil(W.size/1e3)+" KB"),100,!1)}let f=()=>new Promise(L=>requestAnimationFrame(()=>setTimeout(L,0)));async function _(L){if(it)return;let W=it={terminate(){}};et(),p("Preparing download",10);try{if(await f(),it!==W)return;let B=Ke[g.shape],J,ut=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(L){case"getParts":J=[B+"_Parts.csv",ut?ut.table(Mr(g)):Mr(g),"text/csv;charset=utf-8"];break;case"getManual":J=[B+"_Build_Guide.html",ut?ut.page(Yo(g,Os(g),e)):Yo(g,Os(g),e),"text/html;charset=utf-8"];break;case"notes2":J=[B+"_Assembly.txt",ut?ut.doc(Os(g)):Os(g),"text/plain;charset=utf-8"];break}if(p("Preparing "+J[0],85),await f(),it!==W)return;mt(),m(J[0],new Blob([J[1]],{type:J[2]}))}catch(B){mt(),G(B.message)}}let h=L=>n.getElementById(L),x=h("panel"),u=(L,W,B)=>Math.max(W,Math.min(L,B)),d=L=>L?" selected":"",M=L=>L?' class="active" aria-pressed="true"':' aria-pressed="false"',v=L=>JSON.parse(JSON.stringify(L)),b=()=>v(Cn),P=!1,S=[],E=0;function N(){if(g.photoEdits?.[E])for(let L of Tt)g.photoEdits[E][L]=g[L]}function H(){g.photoEdits?.[E]&&Object.assign(g,g.photoEdits[E])}function y(){return LumaPhoto.layoutControls(S.length,g.photoLayout,E)}function w(L){if(S.length){if(N(),L==="remove")S.splice(E,1),g.photoEdits.splice(E,1),E=Math.min(E,S.length-1);else{let W=E+(L==="earlier"?-1:1);if(W<0||W>=S.length)return;[S[W],S[E]]=[S[E],S[W]],[g.photoEdits[W],g.photoEdits[E]]=[g.photoEdits[E],g.photoEdits[W]],E=W}S.length?(k=S[E].img,V=S[E].src,H()):(E=0,V="",qt()),te(),st()}}let g=b(),F=0,D=0,R=!0,C=null,T,O,k,V="",q={},rt="",lt=!1,X,it,pt,St,Rt=0;try{O=uu(h)}catch(L){h("alert").textContent="The 3D preview could not start in this browser. File exports still work.",h("alert").hidden=!1,console.warn(L)}let yt={...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,L])=>L.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},Lt={photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},Tt=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],Nt=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function G(L,W=!1){h("toast").hidden=!L,h("toast").firstElementChild.textContent=L,h("cancel").hidden=!W,W||setTimeout(()=>h("toast").hidden=!0,4700)}function se(L,W){let B=document.createElement("a");B.href=URL.createObjectURL(W),B.download=L,document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),9e4)}function zt(){if(lt||!C?.parts?.length)return null;let L=[1/0,1/0,1/0],W=[-1/0,-1/0,-1/0];for(let B of C.parts)for(let{v:J,t:ut}of B.pieces){let Ct=0;for(let Vt of ut)Vt>=Ct&&(Ct=Vt+1);let Dt=J.length/Ct;for(let Vt=0;Vt<Ct;Vt++)for(let jt=0;jt<3;jt++){let be=J[Vt*Dt+jt];be<L[jt]&&(L[jt]=be),be>W[jt]&&(W[jt]=be)}}return W.map((B,J)=>B-L[J])}let Wt=()=>({p:g,d:T,size:zt(),housing:xt(),busy:!!it,problem:!lt&&!!(rt||C?.issues?.length)}),Ut=t?()=>t(Wt()):Uo(Wt,se);function $t(){g=sc(g),g.manualCut&&(g.cut=Fe(g.customCut)),g.compact||(g.cluster=!1),g.shape===2&&(g.band=Math.max(5,g.band)),g.shape===2&&(g.vertical=!0),g.colour&&(g.brace=!1),g.pitch=Math.max(.06,g.pitch),g.colour&&(g.lo=Math.max(g.lo,g.shape===2?1.5:1),g.edge=Math.max(g.edge,g.lo),g.hi=Math.max(g.lo+.4,g.hi)),g.hi=Math.max(g.hi,g.lo+.25),T=ve(g),D=Fo(D,!!T.tea,T.tube)}function Ht(L){let W=A(L),B;do B=W.next();while(!B.done);return B.value}let U=new Image;U.onload=()=>{let L=U.naturalWidth/3,W=U.naturalHeight/3;for(let[B,J,ut,Ct]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Dt=document.createElement("canvas");Dt.width=Math.round(Ct*L)-10,Dt.height=Math.round(W)-10,Dt.getContext("2d").drawImage(U,5+J*L,5+ut*W,Dt.width,Dt.height,0,0,Dt.width,Dt.height),q[B]=Dt}!V&&C&&st()},U.src="data:image/webp;base64,LUMA_ART_WEBP";function*A(L){let{m:W,n:B}=g.colour?On(g,L):Pn(g,L),J=W+1,ut=B+1,Ct=g.colour?new Uint8Array(3*J*ut):null;if(!V){let ae=String(g.shape);q[ae]||(q[ae]=du(...[[109,153],[165,165],[545,156]][g.shape],null).image),k=q[ae]}let Dt=document.createElement("canvas"),Vt=new Uint8Array(J*ut),jt=L&&F===1&&h("thumb"),be,ue=L?J:Math.min(J,4096),En=L?ut:Math.min(ut,1024);for(let ae=0;ae<ut;ae+=En)for(let Me=0;Me<J;Me+=ue){let we=Dt.width=Math.min(J-Me,ue),$e=Dt.height=Math.min(ut-ae,En),Ae=Dt.getContext("2d",{willReadFrequently:!0});Ae.fillStyle="white",Ae.fillRect(0,0,J,ut),S.length>1?LumaPhoto.compose(Ae,S.map(Ye=>Ye.img),g.photoEdits,J,ut,g.photoLayout,!1,Me,ae):(Ae.save(),Ae.translate(-Me,-ae),LumaPhoto.draw(Ae,k,J,ut,{zoom:g.zoom,x:g.dx,y:g.dy,rotation:g.rotation,mirror:g.mirror}),Ae.restore()),be=Ae.getImageData(0,0,we,$e);let rn=be.data;for(let Ye=0,vi=0;vi<$e;vi++)for(let Ro=0,qi=(ae+vi)*J+Me;Ro<we;Ro++,Ye+=4,qi++){let ei=S.length>1?g.photoEdits[LumaPhoto.slotAt(S.length,g.photoLayout,(Me+Ro)/J,(ae+vi)/ut)]:g,pn=(.2126*rn[Ye]+.7152*rn[Ye+1]+.0722*rn[Ye+2])/255;if(pn=u(.5+(pn-.5)*ei.contrast+ei.brightness,0,1)**(1/ei.gamma),ei.invert&&(pn=1-pn),Vt[qi]=Math.round(255*pn),Ct){let pu=qi/(J*ut)<.47,ec=pu?[.53,.81,1]:[.24,.7,.69],mu=u(1.7*pn-.45,0,1);for(let An=0;An<3;An++){let bi=V?rn[Ye+An]/255:pn*(ec[An]+(1-ec[An])*mu);if(!V&&pn>.69){let nc=u((pn-.69)/.12,0,1);bi=bi*(1-nc)+nc*(pn*[1,.88,.67][An]+(pn-.69)*[0,.25,.49][An])}V&&(bi=u(.5+(bi-.5)*ei.contrast+ei.brightness,0,1)**(1/ei.gamma),ei.invert&&(bi=1-bi)),Ct[3*qi+An]=Math.round(u(bi,0,1)*255),rn[Ye+An]=Ct[3*qi+An]}}else jt&&(rn[Ye]=rn[Ye+1]=rn[Ye+2]=Vt[qi])}L||(yield(ae*J+$e*(Me+we))/(ut*J))}if(jt){let ae=S.length||1,Me=LumaPhoto.slots(ae,g.photoLayout)[E]||LumaPhoto.slots(1)[0];jt.width=Math.round(J*Me.w),jt.height=Math.round(ut*Me.h);let we=jt.getContext("2d");we.putImageData(be,-Math.round(Me.x*J),-Math.round(Me.y*ut));let $e=x.querySelector("[data-photo-overview]");if($e){$e.width=J,$e.height=ut,$e.style.cssText="width:100%;max-height:260px;object-fit:contain";let sn=$e.getContext("2d");sn.putImageData(be,0,0),T.circle&&(sn.globalCompositeOperation="destination-in",sn.beginPath(),sn.arc(J/2,ut/2,J/2,0,2*an),sn.fill(),sn.globalCompositeOperation="source-over"),LumaPhoto.outlineSelection(sn,J,ut,ae,g.photoLayout,E)}T.circle&&ae===1&&(we.globalCompositeOperation="destination-in",we.beginPath(),we.arc(J/2,ut/2,J/2,0,2*an),we.fill());let Ae=g.colour?1:g.band*J/T.lightWidth;we.globalCompositeOperation="source-over",we.strokeStyle="#e6be78",we.lineWidth=1.6,T.circle&&ae===1?(we.beginPath(),we.arc(J/2,ut/2,J/2-Ae,0,2*an),we.stroke()):ae===1&&we.strokeRect(T.tube?-4:Ae,Ae,T.tube?jt.width+8:J-2*Ae,ut-2*Ae)}return{w:J,h:ut,p:Vt,rgb:Ct}}let Z=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function st(L=!1){if(!C||lt||rt){F===1&&Ht(!0);return}let W=Ht(!0);try{O?.show(g,C,D,R,W,L)}catch(B){console.error(B),G("Preview failed. "+B.message)}}function et(){Ut(),h("save").disabled=!!it,h("panel").inert=!!it,h("tabs").inert=!!it;for(let B of["reset","load","printFiles","guide","check"])h(B).disabled=!!it;let L=rt||C?.issues?.join(" \xB7 "),W=T.cutError;h("status").className="status "+(lt?"wait":L||W?"error":""),h("sceneWait").hidden=!lt,h("status").querySelector("span").textContent=lt?"Checking part fit\u2026":L?"Check the layout before printing":W?"Review the light fit":C.checks+" fit checks \xB7 No overlaps found";for(let B of n.querySelectorAll("[data-dl]"))B.disabled=!!it||P&&["stl","3mf","picture","photo3mf","proof"].includes(B.dataset.dl)||!!W&&["3mf","frame","stl"].includes(B.dataset.dl)||(lt||!!L)&&!["test","picture"].includes(B.dataset.dl);h("checks")&&(h("checks").textContent=lt?"Rebuilding geometry\u2026":L||W||C.parts.length+1+" printable parts. "+C.checks+" pair checks passed. "+(T.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function tt(){clearTimeout(Rt),X?.terminate(),lt=!0,rt="",et(),Rt=setTimeout(()=>{let L=X=new Worker(Z);function W(B){X===L&&(L.terminate(),X=null,lt=!1,rt=B.error||"",C=B.data||null,rt?G(rt):st(!0),et(),Ut())}L.onmessage=B=>W(B.data),L.onerror=B=>W({error:B.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),L.postMessage({kind:"show",p:g})},95)}function mt(){it?.terminate(),it=null,h("task").hidden=!0,et()}async function dt(L){if(it)return;let W=it=new Worker(Z);et(),p(L==="save"?"Collecting settings":"Preparing export",2),W.onmessage=({data:B})=>{if(it===W){if(B.status){p(B.status,B.progress);return}mt(),B.error?G(B.error):m(B.name,B.file)}},W.onerror=B=>{it===W&&(mt(),G(B.message||"Export failed. Try a coarser image spacing."))};try{if(await f(),it!==W)return;if(L==="save"){N(),W.postMessage({kind:L,p:g,photo:V,photos:S.map(J=>J.src),checks:e,waitingForPhoto:P});return}let B=null;if(!["test","frame","standmf","stand"].includes(L)&&!(L==="3mf"&&g.colour)){let J=A(!1);for(;;){let ut=J.next();if(ut.done){B=ut.value;break}if(p("Sampling image",Math.round(3+9*ut.value)),await f(),it!==W)return}}W.postMessage({p:g,img:B,kind:L,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},B?[B.p.buffer,...B.rgb?[B.rgb.buffer]:[]]:[])}catch(B){it===W&&(mt(),G(B.message))}}function ht(){h("return").hidden=D===0,h("light").hidden=![0,1,4,6,7].includes(D),h("views").innerHTML=No(!!T.tea,T.tube).map(([B,J])=>'<button data-mode="'+B+'"'+M(D===B)+">"+J+"</button>").join(""),h("tabs").innerHTML=fr.map(([B,J])=>'<button data-tab="'+B+'" aria-pressed="'+(F===B)+'"'+M(F===B)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[fr.findIndex(([ut])=>ut===B)][0])+"<span>"+J+"</span></button>").join(""),h("eyebrow").textContent="0"+(g.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER"][g.shape],h("family").textContent=Ke[g.shape]+"  \xB7  "+on[g.style],h("light").setAttribute("aria-pressed",String(R)),h("light").lastElementChild.textContent=R?"Lamp on":"Lamp off";let L=xt(),W=[["Assembled lamp",T.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",T.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],g.fastener?["Five recessed M3 screws",T.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",T.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(T.route)+" \xB7 "+globalThis.Wind.details(T.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(T.route)+(g.kit?" \xB7 Check the plug and cable bend before fixing the disc.":T.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(T.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",T.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",R?"Simulated backlight through the relief and "+(g.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",T.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":g.colour&&!g.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":g.vertical?g.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(T.tube?gn:mn)[g.stand]+(T.tube?" base":" stand"),Mt()+" Drag to rotate. Select Lamp to return."]][D];T.tea&&D!==7&&D!==8&&(W=[D===9?"LED tea-light "+(T.tube?"base":"stand"):g.frame?"Open-frame picture":"Frameless picture",(g.frame?"The open frame sits in its matching tea-light stand.":T.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+T.route.name+". "+Rn]),h("viewTitle").textContent=W[0],h("caption").textContent=W[1],h("metric").textContent=T.tea?ct()+" mm":D===9?"Fits "+L+" mm":(D>=7?ct():L)+" mm"}function xt(){return(T.round?"\xD8 ":"")+[2*T.A,...T.round?[]:[2*T.B],T.tube?T.zt+3.75:T.F].map(Fe).join(" \xD7 ")}function ct(){return(T.round?"\xD8 ":"")+T.w+(T.circle?"":" \xD7 "+T.h)}let ft=(L,W,B)=>'<button data-key="'+L+'" data-val="'+W+'"'+M(g[L]===W)+">"+B+"</button>",Et=(L,W,B=J=>J)=>'<div class="segment">'+W.map(J=>ft(L,J,B(J))).join("")+"</div>";function _t(L,W,B="mm"){let[J,ut,Ct]=yt[L];return L==="band"&&T.tube&&(J=5),"<label>"+W+'<div class="num"><input type="number" id="'+L+'" min="'+J+'" max="'+ut+'" step="'+Ct+'" value="'+g[L]+'"><span>'+B+"</span></div></label>"}let bt=(...L)=>'<div class="two">'+L.join("")+"</div>",Ft=(L,W)=>'<label class="field"><span>'+W+'</span><input type="range" id="'+L+'" min="'+yt[L][0]+'" max="'+yt[L][1]+'" step="'+yt[L][2]+'" value="'+g[L]+'"><output id="o'+L+'">'+g[L]+"</output></label>",Ot=(L,W,B,J=ut=>ut)=>'<label class="field">'+B+'<select id="'+L+'">'+W.map(ut=>'<option value="'+ut+'"'+d(g[L]===ut)+">"+J(ut)+"</option>").join("")+"</select></label>",At=(L,W)=>'<div class="result"><span>'+L+"</span><b>"+W+"</b></div>",z=(L,W,B)=>'<div class="between"><h3>'+L+"</h3>"+(W?'<button class="link" id="'+B+'">'+W+"</button>":"")+"</div>",at=L=>'<p class="note">'+L+"</p>",$=(L,W,B=!1)=>'<button class="full '+(B?"primary":"secondary")+'" data-dl="'+L+'">'+W+" \u2193</button>",ot=(L,W)=>'<label class="checkline"><input type="checkbox" id="'+L+'" '+(g[L]?"checked":"")+">"+W+"</label>";function vt(){let L=Mi(g);return L.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':L.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function Mt(){return g.stand===11?T.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+Fe(T.circle?1.3*T.A:1.97*T.A)+" mm wide \xD7 "+Fe(Math.max(T.F+10,(T.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":g.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][g.stand-8]+" Check balance at the chosen dimensions.":(T.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[g.stand]}function Qt(){let L=T.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return L.push(...T.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(W,B)=>"M"+(7+B*6)+" 9q"+(B<4?5:-5)+" 9 0 17h3q"+(B<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((W,B)=>"M"+(5+5*B)+" 27v-"+W+"h3v"+W+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),L.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),L.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+L.map((W,B)=>ft("stand",B,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+W+'"/></svg>'+(T.tube?gn:mn)[B])).join("")+"</div>"}function le(){return globalThis.LumaSettings.colourControls(g,{heading:L=>z(L,"Reset","resetColour"),segments:(L,W)=>Et(L,W.map(([,B])=>B),B=>W.find(([,J])=>J===B)[0]),range:(L,W)=>L==="pitch"?Ot(L,Lt.pitch,W,B=>B.toFixed(2)+" mm"):Ft(L,W),checkbox:ot,note:at,proof:'<div class="box"><b>Try all three on one strip</b>'+$("proof","Colour test strip \xB7 3MF")+"</div>"})}function ge(){return z("Choose picture type","Reference settings","preset")+'<div class="segment">'+ft("colour",0,"Monochrome")+ft("colour",1,"Full colour")+"</div>"+(g.colour&&(T.tube||g.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(g.colour?le():at(T.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function Kt(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+Ft("exposure","Intensity")+Ft("scatter","Scattering")+at("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function Te(){return z("Picture setup","Print view \u2197","bed")+(T.tube?at("Upright on the bottom ring. Check brim and seam placement.")+(g.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):g.colour&&!g.vertical?at("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):Et("vertical",[!0,!1],L=>L?"Vertical":"Flat")+(g.vertical?ot("brace","Include four removable braces")+at("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function qe(){return z("File size")+Et("compact",[!0,!1],L=>L?"Compact":"Original")+at(g.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(g.colour&&g.compact?ot("cluster","Group colour dots for smaller files")+at(g.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function Qn(){return globalThis.LumaSettings.slicer==="stl"&&!g.colour?"":$("photo3mf",g.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function fn(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function te(L=!1){let W=L?0:x.scrollTop,B=L?[]:[...x.querySelectorAll("details[open] summary")].map(Dt=>Dt.textContent);ht();let J=Pn(g,!1),ut=Je(g),Ct="";if(F===0){let Dt=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>'];Ct=(t?"":z("Lamp shape")+'<div class="cards">'+Ke.map((Vt,jt)=>ft("shape",jt,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+Dt[jt]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+Vt+"<small>"+["Rectangle","Circle","Cylinder"][jt]+"</small>")).join("")+"</div><hr>")+z("Lithophane size",T.round?"":g.lock?"Unlock ratio":"Lock ratio","lock")+(T.tube?bt(_t("diam","Edge diameter"),_t("tall","Height")):T.circle?'<div class="two">'+_t("d","Diameter")+"<div>"+at("The image crops to a circle.")+"</div></div>":bt(_t("w","Width"),_t("h","Height")))+(T.cutError?'<div class="box warn">'+T.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+at("80\u2013350 mm per picture dimension."+(T.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(T.tea?At("Frame",g.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):At("Housing, no stand",xt()+" mm"))+At("Picture edge",g.edge+" mm")+(T.tube?At("Wrap length",Fe(T.lightWidth)+" mm"):"")+"</div>"+vt()+(T.tea?"":Eo())+z("Lighting","Change lighting \u2197","cutEdit")+at(globalThis.Wind.label(T.route))+z("Stand","Edit stand \u2197","standSettings")+at(T.tea?T.tube?"LED tea-light ring base":"LED tea-light stand":(T.tube?gn:mn)[g.stand])+"<hr>"+z("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(V?"Add photos":"Add your own photo")+"</button>"+(T.tea?"":"<details><summary>Light and cable fit</summary>"+Y()+"</details>")}else if(F===1)Ct=z("Picture",V||P?"Use sample":"Reset edits","sample")+'<button class="upload full" id="pick">'+(P?"Choose original photo":V?"Add photos":"Upload a photo")+"</button>"+y()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+ge()+Kt()+at((T.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(g.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+ti(J)+"<hr>"+z("Crop","Reset crop","resetCrop")+Ft("zoom","Zoom")+Ft("dx","Horizontal")+Ft("dy","Vertical")+Et("rotation",Lt.rotation,Dt=>Dt+"\xB0")+'<div class="two">'+["mirror","invert"].map((Dt,Vt)=>'<button data-key="'+Dt+'" data-val="'+!g[Dt]+'"'+M(g[Dt])+">"+["Mirror","Invert tones"][Vt]+"</button>").join("")+"</div>"+z("Image tones")+(g.colour?Ft("blend","Colour dither")+at("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+Ft("brightness","Brightness")+Ft("contrast","Contrast")+Ft("gamma","Gamma")+"<hr>"+z("Thickness and border")+bt(_t("lo","Lightest"),_t("hi","Darkest"))+bt(_t("edge","Edge thickness"),_t("band","Flat border"))+at(T.tea&&g.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":T.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+Te(),Ct+='<button id="review" class="primary full">Review print files \u2192</button>';else if(F===6)Ct=z("Stand",D===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(T.tea?'<div class="box"><b>'+(T.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(g.frame?"The stand seat follows the selected open frame.":T.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+at("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':Qt()+lr()+at(Mt()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(F===2&&T.tea){let Dt=g.matchBase?0:g.standInk;Ct=z(g.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...g.frame?[0]:[],Dt,3])].map(Vt=>'<label><input id="col'+Vt+'" type="color" value="'+g.cols[Vt]+'">'+(Vt===3?"Picture":Vt===0&&g.frame?Dt===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+at("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+at("Use translucent white for the picture.")}else if(F===2){let Dt=g.style===1?g.pin:g.style===2?g.tide:1,Vt=["","","","wood","metal","marble"][g.style],jt=[g.cols[0],"linear-gradient(0deg,"+g.cols[0]+" 40%,"+g.cols[1]+" 40% 53%,"+g.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+g.cols[0]+" 42%,"+g.cols[1]+" 44% 64%,"+(g.tide>2?g.cols[2]:g.cols[0])+" 66% 80%,"+g.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],be=ue=>'<div class="grid">'+ue.map(En=>ft("style",En,'<i style="background:'+jt[En]+'"></i>'+on[En])).join("")+"</div>";Ct=z("Colour patterns")+be([0,1,2])+z("Material finishes")+be([3,4,5])+"<hr>",Dt>1&&(Ct+=z("Frame colours")+Et(g.style===1?"pin":"tide",[2,3,4],ue=>ue+" colours")+at(Dt===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),Vt&&(Ct+=z(on[g.style]+" texture")+Et("grain",[0,1,2],ue=>cr[g.style-3][ue])+Ot("texture",[.65,1,1.35],"Cut depth",ue=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(ue)])+ot("smoothBack","Smooth rear face \xB7 faster slicing")+(T.tube?ot("smoothCap","Smooth cap face \xB7 faster slicing"):"")+at(T.tube?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":g.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+z(on[g.style]+" finish")+Et(Vt,[0,1,2],ue=>Rs[g.style-3][ue][0])+ot("monoView","Use a single custom filament colour")+at("Custom colour turns off the simulated material and keeps the printed relief.")),Vt||(Ct+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+Nt.map(([ue],En)=>'<option value="'+En+'">'+ue+"</option>").join("")+"</select></label>"),Ct+='<div class="colors">'+[0,1,2,3].filter(ue=>ue===3||(!Vt||g.monoView)&&ue<Dt).map(ue=>'<label><input id="col'+ue+'" type="color" value="'+g.cols[ue]+'">'+["Body","Accent","Outer band",Dt===4?"Light + stripe":"Light parts"][ue]+"</label>").join("")+"</div>"+at("Use translucent white for the picture and diffuser.")+ot("matchBase","Match stand to frame")+(g.matchBase?"":Ot("standInk",[1,2,3],"Stand filament",ue=>"Slot "+(ue+1)+" \xB7 "+g.cols[ue])+(g.standInk>=Dt&&g.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+g.standInk+'" value="'+g.cols[g.standInk]+'"></label>':"")+at("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+At("Distinct filaments",new Set(ut).size+" of 4")+At("Frame finish",on[g.style])+"</div>"}else F===4?Ct=Y():F===3&&s?Ct=fn()+c():Ct=fn()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+z("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+a()+((T.tube||g.vertical)&&g.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+z(g.colour?T.tube||g.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+Te()+qe()+vt()+Qn()+(globalThis.LumaSettings.slicer==="stl"?"":$("3mf",Mi(g).large?"Individual 3MFs \xB7 ZIP":T.tea?g.frame?"Frame + stand"+(g.colour?"":" + picture")+" 3MF":g.colour?"Stand 3MF":"Stand + picture 3MF":g.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0)+(g.colour||T.tea?"":$("frame",Mi(g).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF")))+$("stl","Complete STL kit + guide",globalThis.LumaSettings.slicer==="stl")+(T.tea?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':bt('<button class="secondary" data-dl="picture">Picture STL \u2193</button>','<button class="secondary" data-dl="test">Fit test \u2193</button>'))+(!T.tea&&g.style>=3?at(T.tube?"If slicing is slow, use Finish to smooth the cap or rear face.":g.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(qo(g)?at("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Xo(g)?at("The Simple stand uses automatic "+(T.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+z("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':bt('<button class="secondary" data-dl="standmf">Stand 3MF \u2193</button>','<button class="secondary" data-dl="stand">Stand STL \u2193</button>'))+at("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(Mi(g).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(g.colour?at("Selected colour profile \xB7 "+Ps[g.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(T.tube||g.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+at(T.tea&&g.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":T.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+ti(J)+"<hr>"+Y()+"<hr>"+z("Assembly notes")+at(T.tea?(g.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+Rn:g.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';P&&[0,1,3].includes(F)&&(Ct='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(F===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+Ct),F===2&&(Ct=z("Frame")+Et("frame",[!0,!1],Dt=>Dt?"Frame":"Frameless")+at(g.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+Ct),x.innerHTML=Ct+globalThis.LumaSettings.stepNav(fr,F);for(let Dt of x.querySelectorAll("details"))B.includes(Dt.querySelector("summary")?.textContent)&&(Dt.open=!0);x.scrollTop=W,nn(),F===1&&(Ht(!0),xi()),(C||lt||rt)&&et()}function xi(){let L=h("thumb");L&&LumaPhoto.bind(L,()=>({zoom:g.zoom,xOffset:g.dx,yOffset:g.dy}),W=>{W.x!==void 0&&(g.dx=u(W.x,-1,1)),W.y!==void 0&&(g.dy=u(W.y,-1,1)),W.zoom!==void 0&&(g.zoom=u(W.zoom,.05,5)),N();for(let B of["zoom","dx","dy"])h(B)&&(h(B).value=g[B]),h("o"+B)&&(h("o"+B).textContent=g[B].toFixed(2));st()})}function nn(){let L=h("sourceNote");if(!L)return;let W=Pn(g);if(!V){L.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let B=g.rotation%180!==0?k.height:k.width,J=g.rotation%180!==0?k.width:k.height,ut=Math.max(W.m/B,W.n/J)*g.zoom;L.classList.toggle("short",ut>1.003),L.textContent="Photo after crop \xB7 "+Math.round(W.m/ut)+" \xD7 "+Math.round(W.n/ut)+" px. "+(ut>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function ti(L){let W=Lt.pitch,B=Dt=>Dt.toFixed(2)+" mm"+(Dt===.06?" \xB7 Finest":Dt===.08?" \xB7 Very fine":Dt===.1?" \xB7 Fine":g.colour&&Dt===.22?" \xB7 Reference":""),J=L.m*L.n,ut=g.colour?On(g):null,Ct=ut?vr(g,ut)[0]*ut.u/ut.m:0;return z("Image resolution")+Et("nozzle",[.4,.2],Dt=>Dt.toFixed(1)+" mm nozzle")+Ot("pitch",W,"Sample spacing",B)+'<div class="box hdBox"><div class="result"><span>'+(g.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+L.m+" \xD7 "+L.n+"</span></div>"+At("Image samples",(J/1e6).toFixed(2)+" million")+(ut?At("Colour patch","\u2248 "+Ct.toFixed(2)+" mm"):"")+At("Effective spacing","\u2248 "+L.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(g.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(F===1?a():"")+at("0.06 mm is the finest image spacing. Layer height is separate."+(g.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(J>35e5?" Large files can take several minutes to build and slice.":""))+(g.nozzle===.2?ot("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(g.nozzle!==.2||!g.x1?at("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function yi(){return'<div class="segment">'+[0,1,2].map(L=>g.frame===!1&&L<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][L]+"</button>":ft("kit",L,["USB strip","USB puck","LED tea light"][L])).join("")+"</div>"}function or(){return z("Lighting")+yi()+'<div class="box warn"><b>'+(g.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+Rn+"</p></div>"+at(g.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(T.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+z("LED tea lights")+Et("teaCount",[0,1,2,3,4],L=>L||"Auto")+at(T.cutError||T.tea.count+" LED tea light"+(T.tea.count===1?"":"s")+" \xB7 "+T.tea.max+(T.tea.max===1?" fits":" fit")+" by width."+(T.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(T.tube?_t("teaD","LED diameter"):bt(_t("teaD","LED diameter"),_t("teaGap","Rear spacing")))+at("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(T.w,T.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+Ft("dimmer","Preview brightness")}function Xi(){let L=new Map;return'<label class="field">Cut interval<select id="cut">'+Lt.cut.map(W=>'<option value="'+W+'"'+d(!g.manualCut&&g.cut===W)+">"+W+" mm</option>").join("")+'<option value="custom"'+d(g.manualCut)+">Custom</option></select></label>"+(g.manualCut?_t("customCut","Distance between cut marks")+at("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+T.route.capacity+" mm."):"")+(T.cutError?'<div class="box warn">'+T.cutError+"</div>":"")}function ar(){return T.route.sparse||!g.kit&&!T.tube&&Math.max(T.w,T.h)>2.8*T.route.outer?at("The edges may look dim. Check illumination before printing the final picture."):""}function lr(){return g.stand<8||g.stand===11?"":'<div class="box">'+(T.tube?Ft("baseWidth","Foot spread \xB7 %"):Ft("baseWidth","Width \xB7 %")+Ft("baseDepth","Foot depth \xB7 mm"))+(g.stand===8?"":Ft("baseRise","Stand height \xB7 mm")+Ft("stem","Stem thickness \xB7 mm")+Ft("lean","Lean \xB7 %")+(g.stand===9?Ft("branch","Branch spread \xB7 %"):""))+"</div>"}function Eo(){return z("Back attachment")+at("M3 screws \xB7 required for LED-lit frames")+at("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function Ao(){if(T.tube)return"";let L=globalThis.Wind,W=T.route;return z("LED layout")+Ot("routing",Lt.routing,"Route",B=>L.layouts[B])+at("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(g.routing===0||g.routing>=3?Ot("axis",Lt.axis,"Direction",B=>["Auto","Vertical","Horizontal"][B])+_t("spacing","Target row spacing"):"")+_t("margin","Edge clearance")+(g.routing===4?z("Electrical connection")+Et("join",[0,1],B=>B?"Solderless":"Solder wires")+at("Unplug and check polarity. "+L.alt)+(g.join?bt(_t("plugW","Connector width"),_t("plugL","Connector length"))+_t("plugH","Connector height"):"")+Ot("wireHold",Lt.wireHold,"Wire retention",B=>L.wireNames[B])+_t("wireD","One insulated wire \xD8"):"")+(g.routing===4||g.mounts?_t("slack","Print clearance"):"")+(W.error?at(W.error):'<div class="box"><b>'+L.label(W)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-T.A,-T.B,2*T.A,2*T.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+L.diagram(W,T.tape)+'<path d="M0 '+-W.lead.at(-1)[1]+"V"+T.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+L.details(W)+"</div>")}function Co(){return z("Strip mounting")+Ot("mounts",T.tube?[1,0]:[1,2,3,0],"Retention",L=>globalThis.Wind.mountNames[L])+(g.mounts?Ft("clipStep","Clip spacing \xB7 mm")+Ft("clipLift","Height above strip \xB7 mm")+Ft("grip","Edge grip \xB7 mm")+at("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):at("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function I(){return!T.tube&&g.routing===4?"":z("Turn count")+Et("turnCount",[0,g.turnCount||3],L=>L?"Choose count":"Auto count")+(g.turnCount?_t("turnCount","Selected turns",""):"")+at("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function Y(){return T.tea?or():z("USB lighting","See inside \u2197","inside")+yi()+at("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(g.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+Ft("dimmer","Preview brightness")+_t("fit","Fit per side")+Ot("gap",Lt.gap,"Light gap",L=>L+" mm"):'<div class="box"><b>'+Si(T.tube)+"</b>"+globalThis.Wind.supplies(T.tube).map(([L,W,B])=>'<p><a class="link" href="'+L+'" target="_blank" rel="noopener noreferrer">'+W+" \u2197</a><br>"+B+"</p>").join("")+"</div>"+Ft("dimmer","Preview level \xB7 1\u201310")+at("The slider simulates the light. Use the inline dimmer on the actual strip.")+ar()+bt(_t(T.tube?"tape":"flatW","Strip width"),_t(T.tube?"ledH":"flatH","Mounted height"))+_t("fit","Fit per side")+Xi()+Ot("gap",Lt.gap,"Minimum light gap",L=>L+" mm")+bt(_t("length","Available strip"),_t("bend","Min. bend radius"))+Ao()+I()+Co()+$("test","Print a small fit test")+'<div class="box">'+At(T.route.joins?.length?"Total cut length":"One continuous piece",T.cutError?"Check fit":T.total+" mm")+At("Full intervals",Math.round(T.total/g.cut))+At("Mounts",T.route.clips.length)+At("Turns",T.route.turns)+At("Pitch",T.route.pitch+" mm")+At("Unused",Fe(g.length-T.total)+" mm")+(T.tube?"":At("Actual clearance to diffuser",Fe(T.dz-2.1-T.thick)+" mm"))+"</div>"+at(globalThis.Wind.caution+" "+globalThis.Wind.note)+at(T.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(g,T.route)))}function Q(L,W){if(L==="turnCount"&&(W=Math.round(W)),(L==="w"||L==="h")&&g.lock){let B=L==="w"?"h":"w",J=g[B]/g[L],ut=u(W*J,yt[B][0],yt[B][1]);g[B]=Math.round(10*ut)/10,W=Math.round(ut/J*10)/10}if(!(L==="kit"&&W<2&&g.frame===!1)){if(g[L]=W,Tt.includes(L)&&N(),L==="frame"&&W===!1&&(g.kit=2),L==="nozzle"&&g.pitch!==.06&&(g.pitch=g.colour?W===.2?.1:.2:W===.2?.12:.2),L==="colour"&&(g.nozzle=.2,g.x1=!0,g.hi=W?2.5:3.2,g.lo=1,g.edge=g.hi,g.pitch=Math.min(g.pitch,W?.1:.12),g.vertical=g.shape===2||!W,g.brace=!W,D!==7&&(D=0),R=!0),L==="style"&&(g.grain=0),L==="shape"&&(E=0,S.length&&(k=S[0].img,V=S[0].src,H())),L==="shape"&&W===2&&g.mounts>1&&(g.mounts=1),L==="routing"&&(D=3),L==="shape"&&W!==2&&g.band===5&&(g.band=2),L==="shape"&&g.colour&&(g.lo=1),(L==="wood"||L==="metal"||L==="marble")&&(g.monoView=!1),(L==="shape"||L==="stand"||L==="style")&&(D=D===9?9:0),(L==="shape"||L==="style")&&(R=!0),L==="dimmer"){g.dimmer=Math.round(W),R=!0,ht(),st();return}[...Tt,"pitch","nozzle","lock","x1"].includes(L)||(e.fill(!1),i=-1),$t(),te(),[...Tt,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock"].includes(L)?st():tt()}}let nt=null,j=1,wt=null,Pt=null,Bt=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function kt(L){if(!wt)return;let{m:W,n:B,rgba:J,doses:ut,round:Ct}=wt,Dt=+h("layer").value,Vt=Dt-3;for(let ae of["layer","layerNumber","layerLegend"])h(ae).hidden=!L;for(let[ae,Me]of[["whole",!L],["layerMode",L]])h(ae).setAttribute("aria-pressed",String(Me)),h(ae).classList.toggle("active",Me);h("inspectTitle").textContent=(L?"Material map":"Backlit detail")+" \xB7 "+W+" \xD7 "+B,h("layerNumber").textContent="Layer "+Dt+" \xB7 top Z "+(Dt*.1).toFixed(2)+" mm",h("inspectNote").textContent=L?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let jt=Xt.getContext("2d");if(!L){jt.putImageData(new ImageData(J,W,B),0,0);return}Pt||(Pt=jt.createImageData(W,B));let be=Pt.data,ue=[0,0,0,0];for(let ae=0;ae<B;ae++){let Me=Ct?((Math.abs(ae+.5-B/2)+.5)*2/B)**2:0;for(let we=0;we<W;we++){let $e=3*(ae*W+we),Ae=4*((B-ae-1)*W+we);if(!J[Ae+3])continue;let sn=0;if(Vt>=0&&Vt<7&&(!Ct||((Math.abs(we+.5-W/2)+.5)*2/W)**2+Me<=1)){let Ye=ut[$e],vi=Ye+ut[$e+1];sn=Vt<Ye?1:Vt<vi?2:Vt<vi+ut[$e+2]?3:0}ue[sn]++;let rn=Bt[sn];be[Ae]=rn[0],be[Ae+1]=rn[1],be[Ae+2]=rn[2],be[Ae+3]=255}}let En=ue.reduce((ae,Me)=>ae+Me,0);h("inspectNote").textContent="Before slicing \xB7 "+ue.map((ae,Me)=>["White","Cyan","Magenta","Yellow"][Me]+" "+(100*ae/En).toFixed(1)+"%").join(" \xB7 ")+". "+(Dt<=2?"White foundation.":Dt<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),jt.putImageData(Pt,0,0)}h("layer").oninput=()=>kt(!0),h("whole").onclick=()=>kt(!1),h("layerMode").onclick=()=>kt(!0);let Yt=h("detailArea"),Xt=h("detailCanvas"),Gt=h("inspect");function re(L,W=!1){let B=Yt,J=Xt,ut=W?.5:(B.scrollLeft+B.clientWidth/2)/Math.max(B.clientWidth,J.offsetWidth),Ct=W?.5:(B.scrollTop+B.clientHeight/2)/Math.max(B.clientHeight,J.offsetHeight);j=L;let Dt=L||Math.min((B.clientWidth-16)/J.width,(B.clientHeight-16)/J.height,1);J.style.width=J.width*Dt+"px",J.style.height=J.height*Dt+"px",J.style.imageRendering=L===2?"pixelated":"auto",B.scrollLeft=ut*J.offsetWidth-B.clientWidth/2,B.scrollTop=Ct*J.offsetHeight-B.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Vt,jt)=>{h(Vt).classList.toggle("active",L===jt),h(Vt).setAttribute("aria-pressed",String(L===jt))})}function me(){if(!g.colour)return;let L=nt=new Worker(Z);Xt.style.display="none",h("detailStatus").hidden=!1,h("detailStatus").textContent="Building full-resolution preview\u2026",h("inspectTitle").textContent="Backlit detail",Yt.setAttribute("aria-busy","true"),h("layer").value="3",h("whole").disabled=h("layerMode").disabled=!0;for(let B of["layer","layerNumber","layerLegend"])h(B).hidden=!0;Gt.showModal(),j=1;function W(B){if(L!==nt)return;if(L.terminate(),nt=null,Yt.setAttribute("aria-busy","false"),B.error){h("detailStatus").textContent=B.error;return}h("detailStatus").hidden=!0,Xt.style.display="block";let{m:J,n:ut,rgba:Ct}=B;Xt.width=J,Xt.height=ut,wt={...B,round:T.circle},h("whole").disabled=h("layerMode").disabled=!1,kt(!1),re(j,!0)}L.onmessage=B=>W(B.data),L.onerror=B=>W({error:B.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(nt===L)try{let B=A(!1);for(;;){let J=B.next();if(J.done){let ut=J.value;h("detailStatus").textContent="Simulating the backlight\u2026",L.postMessage({kind:"inspect",p:g,img:ut},[ut.p.buffer,ut.rgb.buffer]);break}if(h("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*J.value)+"%",await f(),nt!==L)return}}catch(B){W({error:B.message})}},0))}Gt.addEventListener("close",()=>{nt?.terminate(),nt=null,wt=Pt=null,Xt.width=Xt.height=1});let he=null;Xt.onpointerdown=L=>{L.pointerType!=="touch"&&(Xt.setPointerCapture(L.pointerId),he=[L.clientX+Yt.scrollLeft,L.clientY+Yt.scrollTop])},Xt.onpointermove=L=>{he&&(Yt.scrollLeft=he[0]-L.clientX,Yt.scrollTop=he[1]-L.clientY)},Xt.onlostpointercapture=()=>he=null;let Ne=!0;function Zt(L,W){D===0&&L!==0&&(Ne=R),L===7&&(R=W===!0),L===0&&D!==0&&(R=Ne),D=Fo(L,!!T.tea,T.tube),ht(),st(!0)}n.addEventListener("keydown",L=>{L.key==="Escape"&&!n.querySelector("dialog[open]")&&D!==0&&Zt(0)});function qt(){for(let L of Tt)g[L]=Cn[L]}function Ee(L){return new Promise((W,B)=>{let J=new FileReader;J.onload=()=>W(J.result),J.onerror=B,J.readAsDataURL(L)})}function oe(L){return new Promise((W,B)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(L)){B(Error("Please use PNG, JPG or WebP."));return}let J=new Image;J.onload=()=>W(J),J.onerror=()=>B(Error("Could not decode the picture.")),J.src=L})}async function He(L,W,B){if(L)try{if(W){let J=Array.isArray(L)?L:[L],ut=P?[]:S;LumaPhoto.checkCount(ut.length+J.length),N();let Ct=[];for(let Vt of J){let jt=await Ee(Vt),be=await oe(jt);Ct.push({src:jt,img:be})}S=[...ut,...Ct],E=ut.length,k=S[E].img,V=S[E].src;let Dt=()=>Object.fromEntries(Tt.map(Vt=>[Vt,Cn[Vt]]));P?g.photoEdits?.length!==S.length&&(g.photoEdits=S.map(Dt)):g.photoEdits=[...(g.photoEdits||[]).slice(0,ut.length),...Ct.map(Dt)],H(),e.fill(!1),i=-1,P=!1,F=1,D=0,R=!0,te(!0),st(!0)}else{let J=JSON.parse(await L.text());if(J.luma!==1||!J.settings)throw Error("Choose a Luma design JSON file.");let ut=b();for(let[Vt,jt]of Object.entries(J.settings))Object.hasOwn(yt,Vt)&&Number.isFinite(jt)&&(ut[Vt]=u(Vt==="dimmer"||Vt==="turnCount"?Math.round(jt):jt,yt[Vt][0],yt[Vt][1])),Object.hasOwn(Lt,Vt)&&Lt[Vt].includes(jt)&&(ut[Vt]=jt),Vt==="pitch"&&typeof jt=="number"&&jt<.06&&(ut[Vt]=.06),typeof Cn[Vt]=="boolean"&&typeof jt=="boolean"&&(ut[Vt]=jt),Vt==="cols"&&Array.isArray(jt)&&jt.length===4&&jt.every(be=>typeof be=="string"&&/^#[a-f0-9]{6}$/i.test(be))&&(ut.cols=jt);if(Object.hasOwn(J.settings,"routing")||(ut.routing=1),ut.shape===2&&ut.mounts>1&&(ut.mounts=1),Object.hasOwn(J.settings,"frame")||(ut.frame=ut.kit!==2),Object.hasOwn(J.settings,"fastener")||(ut.fastener=1),J.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let Ct=J.purpose==="quote";if(B&&!Ct)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");ut.photoEdits=LumaPhoto.readEdits(J.settings.photoEdits);let Dt=Ct?B?await Ee(B):"":J.photo||"";if(S=[],E=0,!Ct&&Array.isArray(J.photos)&&J.photos.length){LumaPhoto.checkCount(J.photos.length);for(let Vt of J.photos)S.push({src:Vt,img:await oe(Vt)});k=S[0].img}else Dt&&(k=await oe(Dt),S=[{src:Dt,img:k}]);S.length&&ut.photoEdits.length!==S.length&&(ut.photoEdits=S.map(()=>Object.fromEntries(Tt.map(Vt=>[Vt,ut[Vt]])))),P=Ct&&!Dt,e=Array.from({length:10},(Vt,jt)=>!Ct&&J.version>=13&&J.checks?.[jt]===!0),i=-1,V=S[0]?.src||Dt,g=ut,H(),F=Ct?1:0,D=0,R=!0,$t(),te(!0),tt()}}catch(J){G(J.message)}}h("photo").onchange=L=>{He(Array.from(L.target.files),!0),L.target.value=""},h("project").onchange=L=>{let W=Array.from(L.target.files);L.target.value="";let B=W.filter(J=>/\.json$/i.test(J.name)||J.type==="application/json");if(B.length!==1||W.length>2){G("Select one design JSON and optionally its original photo.");return}He(B[0],!1,W.find(J=>J!==B[0]))};let Nn=0;x.addEventListener("input",L=>{let W=L.target,B=W.id;if(W.type==="range")g[B]=+W.value,Tt.includes(B)&&N(),h("o"+B).textContent=W.value,B==="zoom"&&nn(),B==="dimmer"&&(R=!0,[0,1,7].includes(D)?ht():Zt(1));else if(W.type==="color")g.cols[+B[3]]=W.value;else return;cancelAnimationFrame(Nn),Nn=requestAnimationFrame(()=>st())}),x.addEventListener("change",L=>{let W=L.target,B=W.id;if(W.type==="range"&&["grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(B)){let J=W.closest("details")?.open;Q(B,+W.value),J&&h(B)?.closest("details")&&(h(B).closest("details").open=!0);return}if(W.dataset.check!==void 0){e[+W.dataset.check]=W.checked,te();return}if(W.type==="checkbox"){Q(B,W.checked);return}if(W.type==="number"){let[J,ut]=yt[B],Ct=W.valueAsNumber;if(!Number.isFinite(Ct)){W.value=g[B];return}if(B==="customCut"&&(Ct<J||Ct>ut)){W.value=g[B],G("Enter a cut interval from 0.01 to 350 mm.");return}let Dt=u(Fe(Ct),J,ut);B==="customCut"&&Ct!==Dt?G("Cut interval rounded to "+Dt+" mm."):Dt!==Ct&&G("Allowed range is "+J+"\u2013"+ut+" mm."),Q(B,Dt)}else if(W.type==="select-one"){if(B==="cut"){g.manualCut=W.value==="custom",Q("cut",g.manualCut?g.customCut:+W.value),g.manualCut&&(h("customCut").focus(),h("customCut").select());return}B==="palette"?+W.value>=0&&(g.cols=Nt[+W.value].slice(1),te(),st()):Q(B,+W.value)}else W.type==="color"&&te()}),n.addEventListener("click",L=>{let W=L.target.closest("button");if(!W||W.disabled)return;let B=W.dataset;if(B.photoLayout!==void 0){g.photoLayout=+B.photoLayout,te(),st();return}if(B.photoAction){w(B.photoAction);return}if(B.photoIndex!==void 0){N(),E=+B.photoIndex,k=S[E].img,V=S[E].src,H(),te(),st();return}if(!(B.key==="colour"&&+B.val===g.colour)){if(B.key)return Q(B.key,B.val==="true"?!0:B.val==="false"?!1:+B.val);if(B.tab!==void 0){F=+B.tab,F===6?Zt(9):F===4?Zt(4):F===3&&s?Zt(i<0?6:Bs(g)[i][1]):(F===2||F===1&&D!==7)&&Zt(0),te(!0);return}if(B.step!==void 0){i=i===+B.step?-1:+B.step,Zt(i<0?6:Bs(g)[i][1]),te();return}if(["getParts","getManual"].includes(W.id))return _(W.id);if(B.mode!==void 0){Zt(+B.mode===D?0:+B.mode),h("isolate")&&(h("isolate").textContent=D===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(B.slicer){globalThis.LumaSettings.setSlicer(B.slicer),te(!0);return}if(B.dl)return dt(B.dl);switch(W.id){case"printDownloads":s=!1,te(!0);break;case"printAssembly":s=!0,te(!0);break;case"resetColour":Object.assign(g,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),te(),st();break;case"explode":Zt(6);break;case"recommend":Q("pitch",Wo(g).optimum);break;case"isolate":Zt(D===9?0:9),te();break;case"cutEdit":F=4,Zt(4),te(!0);break;case"standSettings":F=6,Zt(9),te(!0);break;case"standFinish":F=2,Zt(9),te(!0);break;case"reset":S=[],E=0,P=!1,e.fill(!1),i=-1,g=b(),V="",D=0,R=!0,F=0,$t(),te(!0),tt();break;case"fitWholePhoto":case"fillShapePhoto":let J=LumaPhoto.slots(S.length||1,g.photoLayout)[E]||LumaPhoto.slots(1)[0];g.zoom=W.id==="fillShapePhoto"?1:LumaPhoto.fit(k,T.lightWidth*J.w,T.lightHeight*J.h,g.rotation),g.dx=g.dy=0,N(),te(),st();break;case"inspectBtn":me();break;case"closeImage":Gt.close();break;case"fitImage":re(0);break;case"actualSize":re(1);break;case"twiceSize":re(2);break;case"load":h("project").click();break;case"save":dt("save");break;case"sample":S=[],E=0,g.photoEdits=[],P=!1,V&&(V=""),qt(),te(),st();break;case"resetCrop":for(let ut of["zoom","rotation","dx","dy","mirror"])g[ut]=Cn[ut];N(),te(),st();break;case"edit":F=1,te(!0),Zt(0);break;case"review":case"printFiles":case"check":F=3,s=!1,te(!0),h("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":h("photo").click();break;case"lock":Q("lock",!g.lock);break;case"inside":Zt(3);break;case"strips":Zt(4);break;case"seeRelief":Zt(7);break;case"bed":Zt(8);break;case"return":Zt(0);break;case"litPhoto":Zt(7,!0);break;case"preset":g.shape||(g.w=108,g.h=144),g.band=T.tube?5:2,Object.assign(g,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),g.ink=1,g.blend=.78,g.nozzle=.2,g.x1=!0,g.lo=1,g.hi=g.edge=g.colour?2.5:3.2,g.pitch=g.colour?.22:.12,g.vertical=g.brace=!g.colour,$t(),te(),tt();break;case"light":R=!R,ht(),st();break;case"guide":case"showGuide":F=3,s=!0,i=-1,Zt(6),te(!0);break;case"close":h("manual").close();break;case"notes":case"notes2":_("notes2");break;case"cancel":mt(),G("Cancelled");break}}});for(let L of n.querySelectorAll("header .action"))L.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return $t(),te(),tt(),{load:He,photos:()=>S.map(L=>L.src),saved:()=>JSON.stringify({luma:1,version:14,settings:g,photos:S.map(L=>L.src),photo:V,checks:e}),action:L=>h(L).click(),family:L=>Q("shape",L),state:Wt,photo:()=>{if(!V)return"";if(S.length<2)return V;let L=document.createElement("canvas");L.width=1200,L.height=Math.round(1200*T.lightHeight/T.lightWidth);let W=L.getContext("2d");return W.fillStyle="white",W.fillRect(0,0,L.width,L.height),LumaPhoto.compose(W,S.map(B=>B.img),g.photoEdits,L.width,L.height,g.photoLayout),L.toDataURL("image/png")}}}document.getElementById("diy-source")?globalThis.lumaTools={mount:fu,orderUI:Uo,designFile:Is,colourSample:Rc}:fu(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
