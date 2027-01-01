"use strict";(()=>{(()=>{let n=(I,L,c)=>Math.max(L,Math.min(I,c));function t(I,L,c,v,{zoom:F=1,x:E=0,y:U=0,rotation:M=0}={}){let H=M%180!==0,j=H?L:I,Q=H?I:L,X=Math.max(c/j,v/Q)*Math.max(.05,F);return{scale:X,cx:c*(.5+E),cy:v*(.5+U),width:I*X,height:L*X}}function e(I,L,c,v,F={},E=null){let U=E?.w||L.naturalWidth||L.width,M=E?.h||L.naturalHeight||L.height,H=t(U,M,c,v,F);return I.save(),I.translate(H.cx,H.cy),I.rotate((F.rotation||0)*Math.PI/180),I.scale(F.mirror?-H.scale:H.scale,H.scale),E?I.drawImage(L,E.x,E.y,U,M,-U/2,-M/2,U,M):I.drawImage(L,-U/2,-M/2),I.restore(),H}function i(I,L,c,v=0){let F=v%180!==0,E=I.naturalWidth||I.width,U=I.naturalHeight||I.height,M=F?U:E,H=F?E:U;return n(Math.min(L/M,c/H)/Math.max(L/M,c/H),.05,5)}function s(I,L,c){if(I.__lumaCropBound)return;I.__lumaCropBound=!0,I.style.touchAction="none",I.tabIndex=0;let v,F=()=>{let E=I.getBoundingClientRect(),U=Math.min(E.width/I.width,E.height/I.height);return{w:I.width*U,h:I.height*U}};I.onpointerdown=E=>{I.setPointerCapture(E.pointerId),v={x:E.clientX,y:E.clientY,...L()}},I.onpointermove=E=>{if(!v)return;let U=F();c({x:n(v.xOffset+(E.clientX-v.x)/U.w,-1,1),y:n(v.yOffset+(E.clientY-v.y)/U.h,-1,1)})},I.onpointerup=I.onpointercancel=I.onlostpointercapture=()=>v=null,I.onwheel=E=>{E.preventDefault(),c({zoom:n(L().zoom*Math.exp(-E.deltaY*.0015),.05,5)})},I.onkeydown=E=>{let U=L(),M={ArrowLeft:{x:U.xOffset-.02},ArrowRight:{x:U.xOffset+.02},ArrowUp:{y:U.yOffset-.02},ArrowDown:{y:U.yOffset+.02},"+":{zoom:U.zoom+.05},"-":{zoom:U.zoom-.05}}[E.key];M&&(E.preventDefault(),c(M))}}function r(I){if(!Number.isInteger(I)||I<1||I>4)throw Error("Choose up to four photos.");return I}function o(I){return[0,1,2].includes(I)?I:0}function a(I,L=0){return r(I),L=o(L),Array.from({length:I},(c,v)=>L===1?{x:0,y:v/I,w:1,h:1/I}:L===2&&I>2?{x:v===2&&I===3?0:v%2/2,y:Math.floor(v/2)/2,w:v===2&&I===3?1:.5,h:.5}:{x:v/I,y:0,w:1/I,h:1})}function l(I,L,c,v){c=n(c,0,1-Number.EPSILON),v=n(v,0,1-Number.EPSILON);let F=a(I,L);return Math.max(0,F.findIndex(E=>c>=E.x&&c<E.x+E.w&&v>=E.y&&v<E.y+E.h))}function h(I,L,c,v,F,E=0,U=!1,M=0,H=0){let j=a(L.length,E);return j.forEach((Q,X)=>{let nt=c[X]||{},lt=Q.x*v-M,mt=Q.y*F-H,gt=Q.w*v,St=Q.h*F;I.save(),I.beginPath(),I.rect(lt,mt,gt,St),I.clip(),I.translate(lt,mt),e(I,L[X],gt,St,{zoom:nt.zoom,x:U?(nt.offset||0)/100:nt.dx,y:U?(nt.vertical||0)/100:nt.dy,rotation:nt.rotation,mirror:nt.mirror}),I.restore()}),j}function f(I,L,c,v="segment"){return I?"<p>"+(I>1?"Your photos stay in place while you try other shapes and frames. Select a photo to adjust its own crop.":"Your photo stays in place while you try other shapes and frames. Add up to four photos on one shape.")+'</p><div class="'+v+'" style="flex-wrap:wrap" role="group" aria-label="Photos">'+Array.from({length:I},(F,E)=>'<button style="min-width:0;white-space:normal" class="'+(E===c?"active":"")+'" data-photo-index="'+E+'" aria-pressed="'+(E===c)+'">Photo '+(E+1)+"</button>").join("")+'</div><div class="'+v+'"><button style="flex:1 1 100%;white-space:normal" data-photo-action="clear">Clear photos and start again</button></div>'+(I>1?'<h3>Photo layout</h3><div class="'+v+'" style="flex-wrap:wrap" role="group" aria-label="Photo layout">'+["Side by side","Top to bottom","Grid"].map((F,E)=>'<button style="min-width:0;white-space:normal" class="'+(E===o(L)?"active":"")+'" data-photo-layout="'+E+'" aria-pressed="'+(E===o(L))+'">'+F+"</button>").join("")+'</div><h3>Combined photos on shape</h3><canvas data-photo-overview aria-label="Combined photos on shape"></canvas>':""):"<p>Combine up to four different photos on one shape.</p>"}function p(I,L,c,v,F,E){let U=a(v,F)[E];I.save(),I.strokeStyle="#c78024",I.lineWidth=Math.max(2,L/180),I.strokeRect(U.x*L+1,U.y*c+1,U.w*L-2,U.h*c-2),I.restore()}let d="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function _(I,L=!1){if(I===void 0)return[];if(!Array.isArray(I)||I.length>4)throw Error("Invalid photo crops.");return I.map(c=>{let v={};for(let[F,E,U,M]of L?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1],["tone",-.5,.5,0],["gamma",.4,2.6,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let H=c[F]??M;if(!Number.isFinite(H)||H<E||H>U)throw Error("Invalid photo crops.");v[F]=H}return v.rotation=[0,90,180,270].includes(c.rotation)?c.rotation:0,v.mirror=c.mirror===!0,v.invert=c.invert===!0,v.auto=c.auto===!0,v})}let u=globalThis.__lumaPhotoSession||(globalThis.__lumaPhotoSession={photos:[],edits:[],layout:0,active:0,layoutAuto:!0}),y=()=>({zoom:1,x:0,y:0,rotation:0,mirror:!1,contrast:1,brightness:0,gamma:1,invert:!1,auto:!0});function g(I={}){return{...y(),zoom:I.zoom??1,x:(I.offset??0)/100,y:(I.vertical??0)/100,rotation:I.rotation??0,mirror:I.mirror===!0,contrast:I.contrast??1,brightness:I.tone??0,gamma:I.gamma??1,invert:I.invert===!0,auto:I.auto===!0}}function m(I={}){return{...y(),zoom:I.zoom??1,x:I.dx??0,y:I.dy??0,rotation:I.rotation??0,mirror:I.mirror===!0,brightness:I.brightness??0,contrast:I.contrast??1,gamma:I.gamma??1,invert:I.invert===!0,auto:I.auto===!0}}function C(I){return{zoom:I.zoom,offset:I.x*100,vertical:I.y*100,contrast:I.contrast,tone:I.brightness??0,gamma:I.gamma??1,invert:I.invert===!0,rotation:I.rotation,mirror:I.mirror,auto:I.auto===!0}}function b(I){return{zoom:I.zoom,dx:I.x,dy:I.y,brightness:I.brightness,contrast:I.contrast,gamma:I.gamma,invert:I.invert,rotation:I.rotation,mirror:I.mirror,auto:I.auto===!0}}function w(){u.photos.splice(0),u.edits=[],u.layout=0,u.active=0,u.layoutAuto=!0}function R(I,L,c){return I.length<2?0:I.length===2?L>=c?0:1:2}function T(I,L){let c=u.photos;if(!c.length)return;u.layoutAuto&&(u.layout=R(c.map(F=>F.img),I,L));let v=a(c.length,u.layout);u.edits=Array.from({length:c.length},(F,E)=>{let U=u.edits[E]||y();return U.auto&&(U.zoom=i(c[E].img,I*v[E].w,L*v[E].h,U.rotation),U.x=U.y=0),U})}let A=I=>!I||!(I.tone||I.invert||(I.gamma??1)!==1);function D(I,L,c,v){let F=typeof v=="function"?null:v;if(F&&A(F))return;let E=I.getImageData(0,0,L,c),U=E.data;for(let M=0;M<c;M++)for(let H=0;H<L;H++){let j=F||v(H/L,M/c);if(A(j))continue;let Q=4*(M*L+H),X=1/(j.gamma??1);for(let nt=0;nt<3;nt++){let lt=n(U[Q+nt]/255+(j.tone||0),0,1)**X;j.invert&&(lt=1-lt),U[Q+nt]=Math.round(255*lt)}}I.putImageData(E,0,0)}let z=3;function x(I,L,c,v,F=0){if(!I.length)return[];let E=a(I.length,F);return I.map((U,M)=>{let H=L[M]||{},j=U.naturalWidth||U.width,Q=U.naturalHeight||U.height;return 1/t(j,Q,c*E[M].w,v*E[M].h,{zoom:H.zoom,rotation:H.rotation}).scale})}function S(I,L,c,v,F=0){return x(I,L,c,v,F).map((E,U)=>E<z?U+1:0).filter(Boolean)}function B(I,L,c,v,F=0,E="note warn"){let U=S(I,L,c,v,F);return U.length?'<p class="'+E+'" data-low-resolution>'+(I.length>1?"Photo "+U.join(", ")+" has too few pixels for this size and may print soft.":"This photo has too few pixels for this size and may print soft.")+" Use a larger original, zoom out or make the design smaller.</p>":""}globalThis.LumaPhoto={tones:D,density:x,softPhotos:S,softNote:B,sharpEnough:z,placement:t,draw:e,fit:i,bind:s,warning:d,readEdits:_,checkCount:r,readLayout:o,slots:a,slotAt:l,compose:h,layoutControls:f,outlineSelection:p,session:u,fromGallery:g,fromDIY:m,toGallery:C,toDIY:b,clearSession:w,adapt:T,autoLayout:R,wrapWidth:I=>globalThis.LumaGallerySurface.wrapWidth(I),outline:I=>globalThis.LumaGallerySurface.outline(I)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=c=>Math.round(c*100)/100,e=(c,v,F)=>{let E=U=>.5*(U*Math.hypot(U,F)+F*F*Math.asinh(U/F));return(E(v)-E(c))/F};function i(c){let{radius:v,core:F,height:E,tape:U,cut:M,bend:H,cy:j=0,mounts:Q=1,clipStep:X=40,clear:nt=5.25,turnCount:lt,sx:mt=1,sy:gt=1}=c,St=F!=null,Bt=lt,Ct=St?F:H+U/2+1,Pt=U+(Q?St?5:nt:3),G=St?(E-U)/Bt:(v-Ct)/Bt,ie=ut=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:St,error:ut});if(!Number.isInteger(Bt)||Bt<1||Bt>30)return ie("Choose a whole turn count from 1 to 30.");if(F!=null&&F<H||G<Pt)return ie("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let zt=Math.max(256,256*Bt),Dt=ut=>Array.from({length:zt+1},(xt,ct)=>{let _t=ct/zt,Ut=-Math.PI/2+n*Bt*(St?_t:_t-1),Ft=St?Ct:Ct+Bt*ut*_t;return[mt*Ft*Math.cos(Ut),j+gt*Ft*Math.sin(Ut),St?Bt*ut*_t:0,Ut,St?Ut:Ut-Math.atan2(ut/n,Ft)]}),Lt=ut=>ut.slice(1).reduce((xt,ct,_t)=>xt+Math.hypot(...ct.slice(0,3).map((Ut,Ft)=>Ut-ut[_t][Ft])),0),Qt=Math.min(1e4,c.length),Gt=Lt(Dt(Pt)),O=Lt(Dt(G)),P=t(Math.floor((Math.min(Qt,O)+1e-7)/M)*M);if(!Number.isFinite(P)||P<Gt-1e-4)return ie("Selected turns need at least "+Math.ceil(Gt/M)*M+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let $=Pt,at=G;for(let ut=0;ut<38;ut++){let xt=($+at)/2;Lt(Dt(xt))<P?$=xt:at=xt}let st=($+at)/2,it=Dt(st),ft=[],pt=Math.min(13,P/6);if(Q){let ut=Math.max(2,Math.ceil(P/X)),xt=1,ct=0;for(let _t=0;_t<ut;_t++){let Ut=pt+_t*(P-2*pt)/(ut-1);for(;xt<it.length-1&&ct+Math.hypot(...it[xt].slice(0,3).map((Ot,Y)=>Ot-it[xt-1][Y]))<Ut;)ct+=Math.hypot(...it[xt].slice(0,3).map((Ot,Y)=>Ot-it[xt-1][Y])),xt++;let Ft=it[xt-1],At=it[xt],Jt=Math.hypot(...At.slice(0,3).map((Ot,Y)=>Ot-Ft[Y])),qt=(Ut-ct)/Jt;ft.push([Ft[0]+qt*(At[0]-Ft[0]),Ft[1]+qt*(At[1]-Ft[1]),Ft[4]+qt*(At[4]-Ft[4]),Ft[2]+qt*(At[2]-Ft[2])])}}return{points:it,clips:ft,tower:St,total:P,capacity:Math.floor(O),turns:Bt,pitch:t(st),inner:Ct,outer:St?Ct:Ct+Bt*st,cy:j,rise:St?Bt*st:0,error:"",sparse:st>30,name:St?"Continuous helix":mt!==1||gt!==1?"Oval":"Centre-out spiral"}}function s(c){if(c.turnCount)return i(c);let{radius:v,core:F,height:E,tape:U,thick:M,length:H=2e3,cut:j=25,bend:Q=20,cy:X=0,clear:nt=5.25,mounts:lt=1,clipStep:mt=40}=c,gt=F!=null,St=Q+U/2+1,Bt=U+(lt?nt:3),Ct=Math.max(0,v||0),Pt=gt?F:St,G=Math.max(0,E-U),ie=U+(lt?5:3),zt=Math.max(0,Math.floor(gt?F<Q||!G?0:G*Math.hypot(n*Pt,ie)/ie:Ct<=St?0:e(St,Ct,Bt/n))),Dt=Math.round(100*j),Lt=Dt>0?Math.floor(Math.min(1e4,H,zt)*100/Dt)*Dt/100:0,Qt=Lt===0||Lt>zt?"Space for "+zt+" mm. "+(Lt?"A "+Lt+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!gt&&Ct<=St&&(Qt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),gt&&F<Q&&(Qt="Core radius "+t(F)+" mm is below the selected "+Q+" mm minimum. Increase the diameter or change the light."),!Qt&&gt&&Lt<n*Pt*.94&&(Qt="Too short for one wrap. Choose at least "+Math.ceil(n*Pt)+" mm."),!Qt&&!gt&&Lt<Math.PI*St*1.18&&(Qt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let Gt=[],O=Qt?0:Lt,P=0,$=0,at=0,st=0;if(O&&gt)st=Math.min(G,O*.29),$=Math.sqrt(O*O-st*st)/(n*Pt),P=st/$,at=Pt;else if(O){let pt=Bt,ut=32;for(let xt=0;xt<28;xt++){let ct=(pt+ut)/2;e(St,Ct,ct/n)>=O?pt=ct:ut=ct}P=pt,pt=St,ut=Ct;for(let xt=0;xt<29;xt++){let ct=(pt+ut)/2;e(St,ct,P/n)<O?pt=ct:ut=ct}at=(pt+ut)/2,$=(at-St)/P}if(O){let pt=Math.max(96,Math.ceil($*130),Math.ceil(O/3.2));for(let ut=0;ut<=pt;ut++){let xt=ut/pt,ct=-Math.PI/2+n*$*(gt?xt:xt-1),_t=gt?Pt:St+(at-St)*xt;Gt.push([_t*Math.cos(ct),X+_t*Math.sin(ct),xt*st,ct,gt?ct:ct-Math.atan2(P/n,_t)])}}let it=[];if(lt&&Gt.length){let pt=Math.max(2,Math.ceil(O/mt)),ut=Math.min(13,O/6);for(let xt=0;xt<pt;xt++){let ct=ut+xt*(O-2*ut)/(pt-1),_t=P/n;if(gt){let qt=ct/O,Ot=-Math.PI/2+n*$*qt;it.push([F*Math.cos(Ot),F*Math.sin(Ot),Ot,qt*st]);continue}let Ut=St,Ft=at;for(let qt=0;qt<30;qt++){let Ot=(Ut+Ft)/2;e(St,Ot,_t)<ct?Ut=Ot:Ft=Ot}let At=(Ut+Ft)/2,Jt=-Math.PI/2+(At-at)/_t;it.push([At*Math.cos(Jt),X+At*Math.sin(Jt),Jt-Math.atan2(_t,At)])}}let ft=!Qt&&($<1.2||P>30||!gt&&at<Ct*.78||gt&&st<G*.78);return{points:Gt,clips:it,tower:gt,total:Lt,capacity:zt,turns:t($),pitch:t(P),inner:Pt,outer:at,cy:X,rise:st,error:Qt,sparse:ft,name:gt?"Continuous helix":"Centre-out spiral"}}function r(c,v,F){let E=(U,M)=>[U[0]+Math.cos(U[4])*M,U[1]+Math.sin(U[4])*M];return[...c.map(U=>E(U,F)),...c.slice().reverse().map(U=>E(U,v))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},h=["Auto","Spiral","Oval","Serpentine","Cut & Join"],f=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],p=["No wire clips","Press-in clips","Locking covers"],d="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",_=c=>c?.joins?.length?c.runs.map((v,F)=>F+1+" \xB7 "+v.mm+" mm").join("   /   ")+". "+c.joins.length+" two-wire links \xB7 "+c.joins.map(v=>Math.ceil(u(v.path)-(c.join?2*c.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(c.join?2*c.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+p[c.wireHold]+".":"",u=c=>c.slice(1).reduce((v,F,E)=>v+Math.hypot(F[0]-c[E][0],F[1]-c[E][1]),0);function y(c,v){for(let F=1;F<c.length;F++){let E=c[F-1],U=c[F],M=Math.hypot(U[0]-E[0],U[1]-E[1]);if(v<=M&&M>1e-8){let H=Math.atan2(E[0]-U[0],U[1]-E[1]);return[E[0]+(U[0]-E[0])*v/M,E[1]+(U[1]-E[1])*v/M,0,H,H]}v-=M}return c.at(-1)}function g(c,v){let F=[c[0]];for(let E=1;E<c.length;E++){let U=c[E-1],M=c[E],H=Math.hypot(M[0]-U[0],M[1]-U[1]);if(v<H+1e-6){v>1e-4&&F.push(y([U,M],v));break}F.push(M),v-=H}return F}function m(c,v){if(v.error||v.tower)return v;v.runs??=[{points:v.points,mm:v.total}],v.joins??=[],v.plugW=c.plugW,v.plugL=c.plugL,v.join=c.join,v.wireHold=c.wireHold,v.mounts=c.mounts,v.clips=[];for(let F of v.runs){let E=F.mm,U=E<23?1:Math.max(2,Math.ceil(E/c.clipStep)),M=Math.min(13,E/4);if(c.mounts)for(let H=0;H<U;H++){let[j,Q,,,X]=y(F.points,U===1?E/2:M+(E-2*M)*H/(U-1));v.clips.push([j,Q,X])}}return v.entry=v.runs[0].points[0].slice(0,2),v.lead??=[v.entry,[0,v.entry[1]-c.tape/2-2]],v}function C(c,v,F){let{w:E,h:U,tape:M,bend:H,cut:j,spacing:Q,margin:X,length:nt,join:lt,plugW:mt,plugL:gt}=c,St=F?([st,it])=>[-it,st]:st=>st,Bt=c.outline?.map(St),Ct=(F?U:E)/2,Pt=(F?E:U)/2,G=X+Math.max(M/2+(c.mounts===2?4:c.mounts?2.45:.5),v&&lt?mt/2+2:0),ie=v?(lt?gt:0)+Math.max(8,c.wireD+5+(c.wireHold===2?1.5:0)):0,zt=2*(Ct-G-1),Dt=Math.max(Q,v?Math.max(16,2*(G-X)+3):2*H);if(zt<Dt)return;let Lt=new Map;function Qt(st){if(Lt.has(st))return Lt.get(st);let it=-Pt,ft=Pt;if(Bt){let ut=[];for(let xt=0;xt<Bt.length;xt++){let ct=Bt[xt],_t=Bt[(xt+1)%Bt.length];(ct[0]<=st&&st<_t[0]||_t[0]<=st&&st<ct[0])&&ut.push(ct[1]+(_t[1]-ct[1])*(st-ct[0])/(_t[0]-ct[0]))}ut.sort((xt,ct)=>xt-ct),it=ft=0;for(let xt=1;xt<ut.length;xt+=2)ut[xt]-ut[xt-1]>ft-it&&(it=ut[xt-1],ft=ut[xt])}let pt=[it+G+ie+(F?0:5),ft-G-ie];return Lt.set(st,pt),pt}function Gt(st,it){let ft=-1/0,pt=1/0;for(let ut=Math.floor(st-G);ut<=Math.ceil(it+G);ut++){let[xt,ct]=Qt(ut);ft=Math.max(ft,xt),pt=Math.min(pt,ct)}return[ft,pt]}let O=(st,it,ft=0)=>F?[it,-st,0,ft-Math.PI/2,ft-Math.PI/2]:[st,it,0,ft,ft],P=Math.min(1e4,nt),$=!v&&c.turnCount?c.turnCount+1:0,at=Math.floor(zt/Dt)+1;if(!($>at))for(let st=$||at;st>=($||2);st--){let it=Math.min(zt/(st-1),Dt*1.17),ft=it/2,pt=Array.from({length:st},(Ot,Y)=>{let Tt=(st-1-2*Y)*ft,[K,rt]=Gt(Tt,Tt);return{x:Tt,lo:K,hi:rt}}),ut=0,xt=[],ct=[],_t,Ut=!1;if(v){if(lt&&c.plugH>c.clearHeight-.5)return;for(let K=0;K<st-1;K++){let rt=pt[K],dt=pt[K+1],yt=Gt(dt.x,rt.x);K%2?rt.lo=dt.lo=yt[0]:rt.hi=dt.hi=yt[1]}let Ot=Math.floor((P+1e-5)/j);if(Ot<st)continue;let Y=pt.map(K=>Math.floor((K.hi-K.lo+1e-5)/j));if(Y.some(K=>K*j<Math.max(12,lt?16:10))||(ut=Y.reduce((K,rt)=>K+rt,0)*j,ut>P*1.3&&st>2))continue;let Tt=Ot;for(let K=0;K<st;K++){let rt=pt[K],dt=Math.min(Y[K],Math.floor(Tt/(st-K)));Tt-=dt;let yt=t(dt*j);if(yt<12){Ut=!0;break}let kt=(rt.hi+rt.lo-yt)/2,ee=[O(rt.x,kt),O(rt.x,kt+yt)];if(K%2){ee.reverse();for(let wn of ee)wn[4]+=Math.PI}if(xt.push({points:ee,mm:yt}),!K)continue;let jt=xt[K-1].points.at(-1),Mt=ee[0],Et=K%2?1:-1,Ee=(lt?gt:0)+5.5,$e=(wn,Li)=>[wn[0]+(F?Li*Et:0),wn[1]+(F?0:Li*Et)],hn=$e(jt,Ee),We=$e(Mt,Ee),Ii=[(hn[0]+We[0])/2,(hn[1]+We[1])/2,Math.atan2(We[1]-hn[1],We[0]-hn[0])-Math.PI/2];ct.push({path:[jt.slice(0,2),hn,We,Mt.slice(0,2)],mid:Ii,sockets:lt?[jt,Mt].map(wn=>[...$e(wn,gt/2),F?-Math.PI/2:0]):[]})}if(Ut)continue}else{let Ot=[],Y=0;for(let K=0;K<st;K++){let rt=pt[K],dt=pt[K+1],yt=K%2?-1:1,kt=K?Ot.at(-1):O(rt.x,rt.lo),ee=yt===1?rt.hi:rt.lo;if(dt){let[jt,Mt]=Gt(dt.x,rt.x);ee=yt===1?Mt-ft:jt+ft}if(yt*(ee-(F?kt[0]:kt[1]))<4){Ut=!0;break}if(K||Ot.push(kt),Ot.push(O(rt.x,ee,K%2?Math.PI:0)),dt)for(let jt=1;jt<=96;jt++){let Mt=Math.PI*jt/96;Ot.push(O(rt.x-ft+ft*Math.cos(Mt),ee+yt*ft*Math.sin(Mt),yt*Mt+(yt===1?0:Math.PI)))}dt&&(Y=u(Ot))}if(Ut)continue;ut=u(Ot);let Tt=t(Math.floor((Math.min(P,ut)+1e-7)/j)*j);if($?Tt<Y+4:Tt<Math.max(20,ut*.56)||st>2&&P<ut*.92)continue;xt=[{points:g(Ot,Tt),mm:Tt}]}let Ft=t(xt.reduce((Ot,Y)=>Ot+Y.mm,0)),At=xt[0].points[0];_t=[At.slice(0,2)];let Jt=Math.max(1,Math.ceil(Math.abs(At[0])/3));for(let Ot=0;Ot<=Jt;Ot++){let Y=At[0]*(1-Ot/Jt),Tt=-c.h/2;if(c.outline){let K=1/0;for(let rt=0;rt<c.outline.length;rt++){let dt=c.outline[rt],yt=c.outline[(rt+1)%c.outline.length];dt[0]!==yt[0]&&(Y-dt[0])*(Y-yt[0])<=0&&(K=Math.min(K,dt[1]+(yt[1]-dt[1])*(Y-dt[0])/(yt[0]-dt[0])))}Number.isFinite(K)&&(Tt=K)}_t.push([Y,Tt+4.4])}c.outline||(_t=[_t[0],_t[1],_t.at(-1)]);let qt=Math.max(...xt.flatMap(Ot=>Ot.points.map(Y=>Math.max(Math.abs(Y[0]),Math.abs(Y[1])))));return{runs:xt,joins:ct,lead:_t,total:Ft,points:xt[0].points,clips:[],capacity:t(ut),outer:qt,inner:0,cy:0,turns:v?0:st-1,pitch:t(it),horizontal:F,rows:st,error:"",sparse:it>45||zt-(st-1)*it>it||Ft<ut*.83,name:v?"Cut & Join":"Serpentine"}}}function b(c){let v={...o,...c},F=v.bend,E=v.cy||0;if(!Number.isInteger(v.turnCount)||v.turnCount<0||v.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(v.core!=null)return s(v);let U=v.margin-4+(v.mounts===2?2:0),M=v.radius-U;function H(X){let nt=X?Math.max(1.05,Math.max(v.w,v.h)/Math.min(v.w,v.h)):1,lt=Math.min(nt,Math.max(1,(M-3)/(F+1))),mt=v.w>=v.h?lt:1,gt=v.h>v.w?lt:1;if(X&&lt<1.03)return;let St=X?(F+1)*lt:F,Bt=X?Math.min(M,(v.w/2-v.tape/2-5-U)/mt,(v.h/2-v.tape/2-5-U)/gt):M;if(X&&v.outline){let Pt=5+U+v.tape/2;for(let[G,ie]of v.outline)Bt=Math.min(Bt,Math.hypot(G/mt,(ie-E)/gt)-Pt)}let Ct=s({...v,bend:St,radius:Bt,clear:v.mounts===2?9:5.25,...v.turnCount?{sx:mt,sy:gt}:{}});if(!Ct.error){if(X&&!v.turnCount){let Pt=Ct.points.map(([zt,Dt])=>[mt*zt,gt*(Dt-E)+E,0,0,0]),G=u(Pt),ie=u(Ct.points);if(Ct.total=t(Math.floor(Math.min(v.length,1e4,G)/v.cut)*v.cut),!Ct.total||Ct.total<G*.5)return;Ct.points=g(Pt.reverse(),Ct.total);for(let zt=0;zt<Ct.points.length;zt++){let Dt=Ct.points[Math.max(0,zt-1)],Lt=Ct.points[Math.min(zt+1,Ct.points.length-1)];Ct.points[zt][4]=Math.atan2(Dt[0]-Lt[0],Lt[1]-Dt[1])}return Ct.capacity=Math.floor(Ct.capacity*G/ie),Ct.outer=Math.max(...Ct.points.map(zt=>Math.hypot(zt[0],zt[1]-E))),Ct.name="Oval",Ct.turns=t(Ct.turns*Ct.total/G),Ct}Ct.points.reverse();for(let Pt of Ct.points)Pt[4]+=Math.PI;if(v.turnCount)for(let Pt=0;Pt<Ct.points.length;Pt++){let G=Ct.points[Math.max(0,Pt-1)],ie=Ct.points[Math.min(Ct.points.length-1,Pt+1)];Ct.points[Pt][4]=Math.atan2(G[0]-ie[0],ie[1]-G[1])}return Ct}}let j=v.kind==="round"?1:v.kind==="oval"?2:3,Q=v.routing?[v.routing]:[...new Set([j,3,1])];for(let X of Q){let nt=v.axis?[v.axis===2]:[v.w>v.h*1.25,v.w<=v.h*1.25];for(let lt of X<3?[!1]:nt){let mt=X<3?H(X===2):C(v,X===4,lt);if(mt)return mt.style=X,m(v,mt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:v.turnCount&&v.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":v.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let w=new WeakMap;function R(c,v,F,E){let U=w.get(c);if(!U){U=[];for(let H of c.runs){let j=Math.ceil(H.mm/3);for(let Q=0;Q<j;Q++)U.push([...y(H.points,(Q+.5)*H.mm/j).slice(0,2),H.mm/j])}w.set(c,U)}let M=0;for(let[H,j,Q]of U){let X=E+(v-H)**2+(F-j)**2;M+=Q/(X*Math.sqrt(X))}return M}function T(c){return c.error||c.puck?c.error||c.name:c.name+" \xB7 "+c.total+" mm"+(c.joins?.length?" \xB7 "+c.runs.length+" sections":" in one piece")+(c.rows?" \xB7 "+c.rows+(c.horizontal?" rows":" columns"):" \xB7 "+c.turns+" turns")+" \xB7 "+c.pitch+" mm pitch"+(c.clips.length?" \xB7 "+c.clips.length+" mounts":" \xB7 adhesive only")}function A(c,v){return(v?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+_(v)+" "+d+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(c.mounts?f[c.mounts]+". Test a sample first. "+(c.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+c.clipLift+" mm headroom and "+c.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function D(c,v,F=1){if(!c.runs?.length)return"";let E=(M,H,j)=>'<polyline points="'+M.map(([Q,X])=>t(Q)+","+t(-X)).join(" ")+'" fill="none" stroke="'+H+'" stroke-width="'+j+'" stroke-linejoin="round"/>',U=E(c.lead,"#1ea7a4",2.7);for(let M of c.joins){U+=E(M.path,"#1ea7a4",2.8);for(let[H,j,Q]of M.sockets)U+='<rect x="'+-c.plugW/2+'" y="'+-c.plugL/2+'" width="'+c.plugW+'" height="'+c.plugL+'" fill="#758ca8" transform="translate('+H+" "+-j+") rotate("+-Q*180/Math.PI+')"/>';c.wireHold&&(U+='<circle cx="'+M.mid[0]+'" cy="'+-M.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let M of c.runs)U+=E(M.points,"#efaf50",v)+E(M.points,"#ffde95",v*.55);for(let[M,[H,j,Q]]of c.clips.entries())for(let X of c.mounts===3?[M%2?-1:1]:[-1,1]){let nt=[c.mounts===2?0:v/2-.45,v/2+1.6].map(lt=>[H+X*lt*Math.cos(Q),j+X*lt*Math.sin(Q)]);U+=E(nt,"#7893aa",2.1)}return c.joins.length&&c.runs.forEach((M,H)=>{let j=M.points[0],Q=M.points.at(-1),X=Math.min(8,Math.max(4,6/F));U+='<g transform="translate('+(j[0]+Q[0])/2+" "+-(j[1]+Q[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(H+1)+"</text></g>"}),U}let z="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",x={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function S(c){return c?[[x.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[x.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[x.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[x.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let B="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",I="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function L(c,v,F=.32,E=.38){let U=c/2+.38,M=.1+v+F;return[[U,0],[U,M],[U-.38-E,M+.38+E],[U-.38-E,M+.63+E],[U+.08,M+1.8]].map(([H,j])=>[H,U+1.35,j])}return{flux:R,options:o,limits:a,stripLimits:l,layouts:h,mountNames:f,wireNames:p,details:_,diagram:D,alt:d,flat:b,plan:s,stripPoly:r,label:T,note:z,hardware:x,supplies:S,guide:B,caution:I,tab:L,fitting:A}})();var Pr=["Rounded","Flat","Lotus","Pointed"],un=Math.PI,ls=(n,t,e)=>Math.max(t,Math.min(e,n)),Dc={fanBlades:[10,15,1],fanAngle:[120,160,1],fanR:[100,230,1]};function cs(n){let t=ls(Math.round(n.fanBlades??12),10,15),e=ls(n.fanAngle??140,120,160)*un/180,i=ls(n.fanR??160,100,230),s=n.lo,r=Math.max(n.hi,s+.25),o=r+.35,a=o-.12,l=Math.min(r,a-.4),h=e/t,f=Math.max(.3*i,46),p=h/2+.6/f,d=Array.from({length:t},(v,F)=>(F-(t-1)/2)*h),_=Math.floor((t-1)/2),u=[_];for(let v=1;u.length<t;v++)_+v<t&&u.push(_+v),_-v>=0&&u.push(_-v);let y=[];u.forEach((v,F)=>y[v]=F);let g=4.5,m=6.5,C=2.25,b=24,w=37,R=Math.min(e/2+.6/f,un/2),T=i*Math.sin(R),A=f*Math.cos(R),D=2*T,z=i-A,x=t*o,S=v=>Math.max(g,v*Math.tan(p)),B=2*i*Math.tan(p),I=i+m,L=Math.max(64,x+36,.34*(i+30)),c=n.fanStand!==!1;return{n:t,A:e,R:i,lo:s,hi:r,T:o,lugT:a,tStick:l,sigma:h,alpha:p,r0:f,angle:d,order:u,layer:y,c:_,stickHW:g,lugR:m,hole:C,rc:b,ra:w,X:T,yb:A,W:D,H:z,S:x,hw:S,bladeW:B,bladeL:I,depth:L,stand:c,tip:ls(Math.round(n.fanTip??0),0,3),width:Math.max(D,c?2*(w+30):0),height:i+(c?16.5:m),thick:c?L:x+8}}function Uc(n){let t=cs(n),e=[];return t.bladeL>250&&e.push("A blade is longer than a 256 mm plate. Reduce the fan radius."),e}function td(n,t){let e=Math.min(1,Math.abs(t));return n===1?0:n===2?Math.max(0,1.48324-Math.sqrt(Math.max(0,2.56-(e+.6)**2))):n===3?.8*e:1-Math.sqrt(1-e*e)}function Rr(){let n=[],t=[];return{v:n,t,add:(e,i,s)=>(n.push(e,i,s),n.length/3-1),tri:(e,i,s)=>{t.push(e,i,s)},quad(e,i,s,r){t.push(e,i,s,e,s,r)},done(e={}){return nd({v:new Float32Array(n),t:new Uint32Array(t),...e})}}}function ed({v:n,t}){let e=0;for(let i=0;i<t.length;i+=3){let s=3*t[i],r=3*t[i+1],o=3*t[i+2];e+=n[s]*(n[r+1]*n[o+2]-n[r+2]*n[o+1])-n[s+1]*(n[r]*n[o+2]-n[r+2]*n[o])+n[s+2]*(n[r]*n[o+1]-n[r+1]*n[o])}return e/6}function nd(n){if(ed(n)<0)for(let t=0;t<n.t.length;t+=3){let e=n.t[t+1];n.t[t+1]=n.t[t+2],n.t[t+2]=e}return n}function id(n,t){let e=new Float32Array(n.v.length);for(let i=0;i<e.length;i+=3){let s=t(n.v[i],n.v[i+1],n.v[i+2]);e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2]}return{...n,v:e}}function qs(n){let t=0,e=0;for(let l of n)t+=l.v.length,e+=l.t.length;let i=new Float32Array(t),s=new Uint32Array(e),r=n.every(l=>l.th)?new Float32Array(t/3):null,o=0,a=0;for(let l of n){i.set(l.v,o),r&&r.set(l.th,o/3);for(let h=0;h<l.t.length;h++)s[a+h]=l.t[h]+o/3;o+=l.v.length,a+=l.t.length}return r?{v:i,t:s,th:r}:{v:i,t:s}}function Cr(n,t,e,i=(s,r,o)=>[s,r,o]){let s=Rr(),r=n.length,o=n.map(([l,h])=>s.add(...i(l,h,t))),a=n.map(([l,h])=>s.add(...i(l,h,e)));for(let l=1;l+1<r;l++)s.tri(o[0],o[l+1],o[l]),s.tri(a[0],a[l],a[l+1]);for(let l=0;l<r;l++){let h=(l+1)%r;s.quad(o[l],o[h],a[h],a[l])}return s.done()}function fi(n,t,e,i,s,r){let o=i-e>2*un-1e-6,a=Math.max(2,Math.ceil((i-e)/(un/36))),l=Rr(),h=[];for(let p=0;p<=a-(o?1:0);p++){let d=e+(i-e)*p/a,_=Math.sin(d),u=Math.cos(d);h.push([l.add(n*_,n*u,s),l.add(t*_,t*u,s),l.add(t*_,t*u,r),l.add(n*_,n*u,r)])}let f=h.length;for(let p=0;p<(o?f:f-1);p++){let d=h[p],_=h[(p+1)%f];for(let u=0;u<4;u++){let y=(u+1)%4;l.quad(d[u],d[y],_[y],_[u])}}if(!o){let p=h[0],d=h[f-1];l.quad(p[3],p[2],p[1],p[0]),l.quad(d[0],d[1],d[2],d[3])}return l.done()}function Ic(n){let t=Rr(),e=n.map(({z:o,pts:a})=>a.map(([l,h])=>t.add(l,h,o))),i=e[0].length;for(let o=0;o+1<e.length;o++)for(let a=0;a<i;a++){let l=(a+1)%i;t.quad(e[o][a],e[o][l],e[o+1][l],e[o+1][a])}let s=e[0],r=e[e.length-1];for(let o=1;o+1<i;o++)t.tri(s[0],s[o+1],s[o]),t.tri(r[0],r[o],r[o+1]);return t.done()}function Lc(n,t=0,e=40){let r=t*.95,o=[];for(let a=0;a<e;a++){let l=2*un*(a+.5)/e,h=Math.cos(l),f=Math.sin(l),p=r*h,d=-p+Math.sqrt(Math.max(0,p*p-(r*r-n*n)));Math.abs(f)>1e-9&&(d=Math.min(d,1.6/Math.abs(f))),t&&h*t<-1e-9&&(d=Math.min(d,(r*t-.5)/Math.abs(h))),o.push([r+d*h,d*f])}return o}function sd(n,t,e,i,s=.5){let{R:r,alpha:o,r0:a,lo:l,hi:h,tStick:f,hw:p,W:d,H:_,yb:u}=t,y=3.4,g=r*Math.sin(o),m=Math.tan(o),C=t.angle[e],b=Math.sin(C),w=Math.cos(C),R=Math.max(6,2*Math.round(Math.min(90,2*g/s)/2)),T=Math.max(24,Math.round(Math.min(700,(r-y)/s))),A=E=>(r-td(t.tip,E)*g)/Math.sqrt(1+E*E*m*m),D=(E,U)=>{if(!i)return 1;let M=E*w+U*b,H=-E*b+U*w,j=ls((M+d/2)/d,0,1)*(i.w-1),Q=ls(1-(H-u)/_,0,1)*(i.h-1),X=Math.min(i.w-2,j|0),nt=Math.min(i.h-2,Q|0),lt=j-X,mt=Q-nt,gt=nt*i.w+X;return((1-mt)*((1-lt)*i.p[gt]+lt*i.p[gt+1])+mt*((1-lt)*i.p[gt+i.w]+lt*i.p[gt+i.w+1]))/255},z=Rr(),x=[],S=[],B=(E,U)=>{let M=2*E/R-1,H=y+(A(M)-y)*U/T;return[M*p(H),H]};for(let E=0;E<=T;E++){let U=[];for(let M=0;M<=R;M++){let[H,j]=B(M,E),Q=Math.hypot(H,j)<a?f:l+(h-l)*(1-D(H,j));U.push(z.add(H,j,Q)),S.push(Q)}x.push(U)}for(let E=0;E<T;E++)for(let U=0;U<R;U++)z.quad(x[E][U],x[E][U+1],x[E+1][U+1],x[E+1][U]);let I=new Map,L=(E,U)=>{let M=E+"/"+U,H=I.get(M);if(H===void 0){let[j,Q]=B(E,U);H=z.add(j,Q,0),S.push(S[U*(R+1)+E]),I.set(M,H)}return H},c=[];for(let E=0;E<R;E++)c.push([E,0]);for(let E=0;E<T;E++)c.push([R,E]);for(let E=R;E>0;E--)c.push([E,T]);for(let E=T;E>0;E--)c.push([0,E]);for(let E=0;E<c.length;E++){let[U,M]=c[E],[H,j]=c[(E+1)%c.length];z.quad(L(U,M),L(H,j),x[j][H],x[M][U])}for(let E=1;E<T-1;E++)z.quad(L(0,E),L(0,E+1),L(R,E+1),L(R,E));for(let E=0;E<R;E++)z.tri(L(0,1),L(E+1,0),L(E,0));z.tri(L(0,1),L(R,1),L(R,0)),z.tri(L(0,T-1),L(R,T),L(R,T-1));for(let E=R-1;E>=0;E--)z.tri(L(0,T-1),L(E,T),L(E+1,T));let v=z.done({th:new Float32Array(S)}),F=fi(t.hole,t.lugR,0,2*un,0,t.lugT);return F.th=new Float32Array(F.v.length/3).fill(f),qs([v,F])}var rd=(n,t,e)=>{let i=Math.sin(t),s=Math.cos(t);return id(n,(r,o,a)=>[r*s+o*i,-r*i+o*s,a+e])};function od(n){let t=n.S+.4,e=r=>Lc(r),i=(r,o)=>Lc(r,o),s=[Ic([{z:-2.2,pts:e(4.6)},{z:0,pts:e(4.6)},{z:0,pts:e(2)},{z:t-5,pts:e(2)}])];for(let r of[1,-1])s.push(Ic([{z:t-5.3,pts:i(2,r)},{z:t,pts:i(2,r)},{z:t,pts:i(1.6,r)},{z:t+2.3,pts:i(1.6,r)},{z:t+2.3,pts:i(2.1,r)},{z:t+5,pts:i(1.35,r)}]));return qs(s)}var ad=n=>fi(1.8,5.2,0,2*un,n.S+.55,n.S+2.55);function ld(n){let{n:t,angle:e,layer:i,T:s,tStick:r,rc:o,c:a,sigma:l}=n,h=Math.max(n.alpha,Math.asin(n.stickHW/(o-3.5)))+.5/o,f=7/o,p=o-3.5,d=o+3.5,_=[fi(4.95,8.8,0,2*un,-2.2,0),fi(8.2,d+.5,e[0]-h-f,e[t-1]+h+f,-2.2,0)];for(let u=0;u<t;u++){let y=(i[u]+1)*s-.3,g=i[u]*s+r;if(u>=a){let m=e[u]+h,C=u===t-1;_.push(fi(p,d,m,C?m+f:m+l,-.2,C?g+1.2:y)),C&&_.push(fi(p,d,m-.9/o,m+.02,g+.2,g+1.2))}if(u<=a){let m=e[u]-h,C=u===0;_.push(fi(p,d,C?m-f:m-l,m,-.2,C?g+1.2:y)),C&&_.push(fi(p,d,m-.02,m+.9/o,g+.2,g+1.2))}}return qs(_)}function ta(n,t,e){let i=n.angle[t],s=Math.sign(i)||1,r=s*n.hw(e),o=Math.sin(i),a=Math.cos(i);return[r*a+e*o,-r*o+e*a]}function cd(n){let i=[],s=Math.min(2.4,n.T-.5),r=n.S/2;for(let f of[0,n.n-1]){let p=ta(n,f,n.ra-5),d=ta(n,f,n.ra+5),[_,u]=p[0]<d[0]?[p,d]:[d,p],y=n.layer[f]*n.T-.4,g=n.layer[f]*n.T+n.tStick+.4,m=[[_[0],-12.5-.5],[u[0],-12.5-.5],[u[0],u[1]-.3],[_[0],_[1]-.3]],C=[[_[0],-12.5-.5],[u[0],-12.5-.5],[u[0],u[1]+8],[_[0],_[1]+8]];i.push(Cr(m,y-s,g+s),Cr(C,y-s,y),Cr(C,g,g+s))}let o=Math.max(...[0,n.n-1].map(f=>Math.abs(ta(n,f,n.ra+5)[0])))+14,a=n.depth/2,l=10,h=[];for(let[f,p,d]of[[o-l,a-l,0],[-o+l,a-l,un/2],[-o+l,-a+l,un],[o-l,-a+l,1.5*un]])for(let _=0;_<=8;_++){let u=d+un/2*_/8;h.push([f+l*Math.cos(u),p+l*Math.sin(u)])}return i.push(Cr(h,-12.5-4,-12.5,(f,p,d)=>[f,d,r+p])),qs(i)}function Nc(n,t,e=4){let i=cs(n),s=[];for(let a=0;a<i.n;a++)s.push({...rd(sd(n,i,a,t,e),i.angle[a],i.layer[a]*i.T),idx:3});let r=[{...qs([od(i),ad(i)]),idx:0},{...ld(i),idx:0}],o=[{name:"Fan blades",zone:"picture",idx:3,pieces:s},{name:"Pin, cap and clip",zone:"rear",idx:0,pieces:r}];return i.stand&&o.push({name:"Fan stand",zone:"foot",idx:0,pieces:[{...cd(i),idx:0}]}),o}function Fc(n){let t=cs(n);return`LUMA    /    FAN    /    BUILD NOTES

Folding lithophane fan without a frame. ${t.n} separate blades, radius ${t.R} mm, opening ${Math.round(t.A*180/un)}\xB0, ${Pr[t.tip].toLowerCase()} blade tips.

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
`}var Yn={photoLayout:0,...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12,glow:0,fanBlades:12,fanAngle:140,fanR:160,fanTip:0,fanStand:!0},Je=["Halo","Orbit","Luna","Globe","Fan"],gn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],_n=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],yn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],Ir=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],Zs=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function an(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?Zs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var Ve=Math.PI,kc=n=>n*Ve/180,ea=(n,t)=>[n*Math.cos(kc(t)),n*Math.sin(kc(t))],Me=n=>+n.toFixed(2),On="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function hd(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(r,n.teaCount||o)),l=a>1?Math.max(s,Math.min(100,t/a,(e-12-s)/(a-1))):0;return{r:i,pitch:s,max:r,count:a,clipped:n.teaCount>r,centres:Array.from({length:a},(h,f)=>(2*f+1-a)*l/2)}}function Oc(n){return n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}var Ni=n=>n.shape===2||n.shape===3;function we(n){if(n.shape===4){let v=cs(n);return{...we({...n,shape:0,kit:1,frame:!0,w:v.W,h:v.H}),fan:v,tea:null,route:{puck:!0,name:"No built-in light",points:[],total:0,error:""},total:0,cutError:"",lightWidth:v.W,lightHeight:v.H}}let t=Ni(n),e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=t?n.tall:e?s:n.h,o=s/2,a=o+9,l=i?Math.max(58,o+(t?9:13)):Math.max(55,o+13),h=i?l:Math.max(56,r/2+13),f=l,p=-12.5,d=i?[53,115,180,245,307].map(v=>ea(l-(t?5.8:6.45),v)):[[-l+16,h-6.5],[l-16,h-6.5],[-l+16,-h+6.5],[l-16,-h+6.5],[-l+6.5,0]],_=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(v=>[...ea(l-5.8,v),v]):[[l-5.8,h-20,0],[l-5.8,-h+20,0],[-l+5.8,h-20,180],[-l+5.8,-h+20,180],[-l*.5,h-5.8,90],[l*.59,-h+5.8,270]];n.fastener||(d=[]);let u=t?n.tape:n.flatW,y=t?n.ledH:n.flatH,g=2.1+(n.kit||t?8:Math.max(8,y))+n.gap,m=g+1,C=m+n.edge+.23,b=C+3.45,w=26+p,R=w+r,T=o-n.edge,A=T-1.6,D=A-1-n.gap-n.ledH,z=r-16,x=n.shape===3&&z>10?Math.max(Math.hypot(T,z/2),.872*z):0,S=x?T-Math.sqrt(x*x-z*z/4):0,B=v=>{if(!x)return 0;let F=(v-.5)*r;return Math.abs(F)>=z/2?0:S+Math.sqrt(x*x-F*F)-T},I=B(.5),L=n.kit===2?hd(n,t?2*T:s,t?2*(T-5):s):null,c=L?{puck:!0,tea:!0,name:L.count+" \xD7 LED tea light"+(L.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:L.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&A-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:r,kind:e?"round":"rect",outline:e?Array.from({length:180},(v,F)=>ea(o,2*F)):null,clearHeight:g-2,radius:Math.min(s,r)/2-5-u/2,core:t?D+.21:null,height:r-24,tape:u,thick:y,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{tea:L,latches:_,tape:u,thick:y,lift:p,route:c,w:s,h:r,A:l,B:h,X:f,R:o,capA:a,tube:t,circle:e,round:i,posts:d,dz:g,D:m,C,F:b,zi:w,zt:R,ri:T,rd:A,rt:D,total:c.total,cutError:c.error,bulge:B,swell:I,lightWidth:t?2*Ve*(T+.7*I):s,lightHeight:r}}function pi(n,t=!1){if(n.shape===4){let m=cs(n),C=Math.ceil(Math.max(m.bladeL,m.stand&&!t?2*(m.ra+30):0));return{large:C>256,near:C>244,span:C}}let e=we(n),{tube:i,circle:s,A:r,B:o,w:a,h:l,zt:h}=e,f=!i&&n.vertical,p=i?a+2*(e.swell?e.swell+n.hi:0):f?Math.max(a,l+(s&&n.brace?3:0)):Math.max(a,l),d=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),h-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*o),_=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,u=Math.ceil(Math.max(p,t?0:Math.max(d,_))),y=u>256,g=u>244||n.colour&&l>144&&!s;return{large:y,near:g,span:u}}var js=["Classic","Balanced","Rich"];function $s(n,t,e,i=1){return[i*Math.exp(-.3*n-.052*t-.028*e),i*Math.exp(-.045*n-.55*t-.045*e),i*Math.exp(-.035*n-.053*t-1.045*e)]}var Bc=n=>n>=1?255:255*(n<=.0031308?12.92*Math.max(0,n):1.055*Math.max(0,n)**(1/2.4)-.055);function zc(n){return js[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function Lr(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(f,p,d,_){let u=Math.max(f,p,d),y=n.ink,g=r*Math.log((u+l)/(f+l)),m=o*Math.log((u+l)/(p+l)),C=a*Math.log((u+l)/(d+l));g=Math.min(5,g*y*e),m=Math.min(7,m*y*i),C=Math.min(7,C*y*s);let b=7/Math.max(7,g+m+C),w=Math.min(5,Math.floor(g*b+_)),R=Math.max(w,Math.floor((g+m)*b+_)),T=Math.min(7,Math.floor((g+m+C)*b+_));return w+8*(R-w)+64*(T-R)}}var qn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,hs=n=>Math.round(n*100),mi=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function Hc(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function na(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:o=""}=n;if(i!==null&&!qn(i)||!Array.isArray(e)||!e.length||!e.every((u,y)=>u&&Number.isInteger(u.upToMm)&&u.upToMm>(y?e[y-1].upToMm:79)&&u.upToMm<=350&&qn(u.printAndAssembly)&&qn(u.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let u of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[u]=n[u]??null,a[u]!==null&&!qn(a[u]))return null;let{framePercent:l=30,standPercent:h=15}=n;if(!qn(l)||!qn(h)||l+h>100)return null;Object.assign(a,{framePercent:l,standPercent:h});let{discountPercent:f=0,minimumPrice:p=0,roundTo90:d=!1,maxOrderMm:_=230}=n;if(!qn(_)||!_||!qn(f)||f>100||!qn(p)||typeof d!="boolean")return null;if(Object.assign(a,{discountPercent:f,minimumPrice:p,roundTo90:d,maxOrderMm:_}),typeof r=="string"&&(a.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!Hc(s))return null;if(a.contactEmail=s,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let u=new URL(n.orderEndpoint);(u.protocol==="https:"||u.protocol==="http:"&&u.hostname==="localhost")&&!u.username&&!u.password&&(a.orderEndpoint=u.href)}catch{}}else try{let u=new URL(o);if(u.protocol!=="https:"||u.username||u.password)return null;a.shopUrl=u.href}catch{return null}return a}function Dr(n,t){let{w:e,h:i,stand:s,frame:r,shade:o,colour:a,power:l,holder:h,teaCount:f,total:p,problem:d}=t,_=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>_+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+_/10+" cm in any direction. This design is "+t.size.map(z=>+(z/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let u=n.tiers.find(z=>Math.max(e,i)<=z.upToMm);if(d||!u)return{reason:d||"This size needs an individual quote.",total:null,items:[]};let y=[];function g(z,x,S=""){y.push({label:z,value:x,note:S})}let m=hs(u.printAndAssembly),C=Math.round(m*n.standPercent/100),b=o?0:Math.round(m*n.framePercent/100);g(o?"Shade & assembly":"Lithophane & assembly",m-C-b,"Up to "+u.upToMm+" mm"),r&&!o&&g("Printed frame",b,r),s&&g(s+" stand",C),a&&g("Full-colour lithophane",hs(u.colourExtra));let w=y.reduce((z,x)=>z+x.value,0),R=(z,x,S=1,B="")=>g(z,x===null?null:S*hs(x),B);if(l===0){let z=Math.max(1,Math.ceil(p/2e3));R(z+" \xD7 USB strip kit",n.stripAtCost,z,"2 m per kit with dimmer \xB7 "+Math.round(p)+" mm used");let x=t.route?.joins?.length||0;x&&(R(x+" \xD7 two-wire link",n.wireLinkAtCost??null,x,"Cut & Join"),t.route.join&&R(2*x+" \xD7 connector end",n.connectorAtCost??null,x*2,"Check compatibility"))}else if(l===1)R("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)R("E"+h+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)R(f+" \xD7 LED tea light"+(f===1?"":"s"),n.teaAtCost,f,n.teaAtCost===null?"":mi(hs(n.teaAtCost))+" each \xB7 flameless");else if(l===3)g("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let T=y.some(z=>z.value===null),A=Math.round(w*(n.discountPercent??0)/100);A&&g("Discount",-A,n.discountPercent+"% off printing and assembly");let D=()=>y.reduce((z,x)=>z+(x.value??0),0);if(!T){let z=hs(n.minimumPrice??0)-D();z>0&&g("Minimum price adjustment",z);let x=n.roundTo90?(90-D()%100+100)%100:0;x&&g("Rounding",x)}return{printing:w,items:y,incomplete:T,total:D(),reason:""}}function Vc(n,t,e,i=!1,s){return e.fan?Dr(n,{size:s,w:e.w,h:e.h,power:3,colour:0,stand:e.fan.stand?"Fan":"",frame:"Pin, cap and clip",problem:""}):Dr(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?yn:gn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function Ur(n,t,e){if(t.fan){let f=t.fan,p="Fan \xB7 "+Math.round(f.W)+" \xD7 "+Math.round(f.H)+" mm",d=f.stand?"Fan stand":"";return{title:p,stand:d,colours:[an(n)[0]],finish:"Frameless",picture:"Monochrome",lines:["Picture \u2013 "+p+", Monochrome",f.n+" separate blades, radius "+f.R+" mm, opening "+Math.round(f.A*180/Math.PI)+"\xB0, "+["rounded","flat","lotus","pointed"][f.tip]+" blade tips.","No frame \u2013 pivot pin, snap-on cap and snap-on clip","Stand \u2013 "+(d||"No stand"),"Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"]}}let i=t.tube?"\xD8 "+t.w+" \xD7 "+t.h:t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=Je[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+js[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?yn:gn)[n.stand],a=t.tea?[...new Set([...n.frame?[an(n)[0]]:[],an(n)[n.matchBase?0:n.standInk]])]:an(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[_n[n.style]];n.style>=3&&(l.push(Ir[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),(n.shape===2||n.shape===3)&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(Zs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let h=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+an(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&h.splice(1,h.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+an(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),{title:s,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:h}}function ia(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":mi(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+mi(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+mi(hs(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function Gc(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!Hc(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Ks(n){let t=Object.fromEntries(Object.keys(Yn).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var Wc={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var vt=n=>document.getElementById(n),Nr=new URL(document.baseURI).protocol==="file:",dd="2026-12-28",fd=25*1024*1024,pd=Nr?"https://mehregan59.github.io/Luma_Studio/":"../";async function md(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=na(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var gd=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>','<path d="M18 7Q29 3 40 7Q56 18 56 30Q56 43 40 53Q29 57 18 53Q2 43 2 30Q2 18 18 7Z"/><path d="M20 11Q29 15 38 11Q52 20 52 30Q52 41 38 49Q29 53 20 49Q6 41 6 30Q6 20 20 11Z" fill="#ffe2a8"/>','<path d="M29 52L3 24Q29 -2 55 24Z"/><path d="M29 47L9 25Q29 6 49 25Z" fill="#ffe2a8"/>'];function _d(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${gd[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function sa(n,t){let e=vt("quote"),i=Nr?na(Wc):null,s=!1,r=({p:w,d:R,problem:T,spec:A,size:D})=>A?Dr(i,A):Vc(i,w,R,T,D);function o({p:w,d:R,housing:T,design:A=Ur(w,R,T),print:D},z){vt("backPrint").hidden=!D&&!vt("printFiles");let x=ia(A,z,vt("offer").value),S=globalThis.I18n?globalThis.I18n.mail(x):x;vt("quoteText").textContent=S,vt("lampIcon").hidden=!w,w&&(vt("lampIcon").innerHTML=_d(w.shape)),vt("lampIcon").style.color=A.colours[0],vt("orderTitle").textContent=A.title,vt("orderPicture").textContent=A.picture+(A.stand?" \xB7 "+A.stand+" stand":""),vt("orderFinish").textContent=A.finish,vt("inkChips").replaceChildren(...A.colours.map(U=>{let M=document.createElement("i");return M.style.backgroundColor=U,M.title=U,M})),vt("breakdown").hidden=!!z.reason,vt("byRequest").hidden=!z.reason,vt("quoteWhy").textContent=z.reason,vt("byRequest").querySelector("h3").textContent=z.blocked||"Individual quote";for(let U of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))U.hidden=!!z.blocked;if(!z.reason){let U=z.items.map(({label:M,value:H,note:j})=>{let Q=document.createElement("div"),X=document.createElement("div"),nt=document.createElement("b");if(Q.className="costRow",X.textContent=M,j){let lt=document.createElement("small");lt.textContent=j,X.append(lt)}return nt.textContent=H===null?"On request":mi(H),Q.append(X,nt),Q});vt("breakdown").replaceChildren(...U,vt("grandTotal").parentElement),vt("estimateTitle").textContent=z.incomplete?"Known subtotal":"Rough estimate",vt("grandTotal").textContent=mi(z.total)}vt("quoteTime").hidden=!i.leadTime,vt("quoteTime").textContent=i.leadTime;let B=vt("makeContact"),I=i.mode==="shop",L=!Nr&&!I&&!!i.orderEndpoint&&!z.blocked;vt("orderForm").hidden=!L||a,vt("orderDone").hidden=!L||!a,e.querySelector(".attachments").hidden=L||!!z.blocked,B.classList.toggle("quiet",L),L&&y();let c=I?i.shopUrl:Gc(i,A,S);B.hidden=!c;let v=!I&&!z.blocked&&(L||!!c),F=!v||d(),E=vt("consentBox");if(E.hidden=!v,v){let U=L?vt("orderSend"):B;E.nextElementSibling!==U&&U.before(E)}vt("consentHint").hidden=F,vt("orderSend").disabled=l||!F,B.setAttribute("aria-disabled",String(!F)),c&&F?B.href=c:B.removeAttribute("href"),I?B.target="_blank":B.removeAttribute("target"),vt("attachmentTitle").textContent=I||!c?"Two files for your custom lamp":"Please attach two files to your email",B.textContent=I?"Visit external shop \u2197":L?"Or use an email draft \u2197":"Request a quote by email \u2197",vt("howTo").textContent=I?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":L?"The email draft opens in your mail program. Add your files yourself.":c?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,h=null,f=!1,p=null,d=()=>vt("agreePrivacy").checked&&vt("agreeTerms").checked;for(let w of e.querySelectorAll("[data-legal]"))w.href=pd+w.dataset.legal;function _(){vt("orderProjectMark").textContent=p?"\u2713":"+",vt("orderProjectNote").hidden=!!p,vt("orderProjectName").hidden=!p,vt("orderProjectName").textContent=p?p.name+" \xB7 "+(p.size/1048576).toFixed(1)+" MB":"",vt("orderProjectAdd").hidden=!!p,vt("orderProjectRemove").hidden=!p}vt("orderProject").addEventListener("change",w=>{let R=w.target.files[0];if(w.target.value="",!R)return;let T=vt("orderStatus");if(!/\.3mf$/i.test(R.name)){T.textContent="Please choose a .3mf project file.";return}if(R.size>fd){T.textContent="This file is larger than 25 MB. Please send it by email instead.";return}T.textContent="",p=R,_(),vt("orderProjectRemove").focus()}),vt("orderProjectRemove").addEventListener("click",()=>{p=null,_(),vt("orderProject").focus()});let u=8*1024*1024;async function y(){let w=null;try{w=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}h=w&&w.size<=u?w:null,vt("orderPhotoRow").hidden=!h,h?f||(vt("orderPhoto").checked=!0,f=!0):(vt("orderPhoto").checked=!1,f=!1)}async function g(w){if(w.preventDefault(),l||!i?.orderEndpoint||!d())return;let R=vt("orderStatus"),T=vt("orderName").value.trim(),A=vt("orderEmail").value.trim();if(!T){R.textContent="Please enter your name.",vt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(A)){R.textContent="Please enter a valid email address.",vt("orderEmail").focus();return}let D=n(),z=r(D),x=D.design||Ur(D.p,D.d,D.housing),S=new FormData;S.set("name",T),S.set("email",A),S.set("message",vt("orderMessage").value.trim()),S.set("offer",vt("offer").value.trim()),S.set("language",globalThis.I18n?.lang||"en"),S.set("designTitle",x.title),S.set("summary",ia(x,z,vt("offer").value)),S.set("estimateTotal",z.reason?"":(z.total/100).toFixed(2)),S.set("design",D.spec?D.json():Ks(D.p)),S.set("sourceUrl",location.origin+location.pathname),S.set("trap",vt("orderTrap").value),S.set("privacy","yes"),S.set("terms","yes"),S.set("policyVersion",dd),vt("orderPhoto").checked&&h&&S.set("photo",h,"photo"),p&&S.set("project",p,p.name);let B=new AbortController,I=setTimeout(()=>B.abort(),p?18e4:45e3),L=vt("orderSend");l=!0,L.disabled=!0,L.setAttribute("aria-busy","true"),R.textContent="";try{let c=await fetch(i.orderEndpoint,{method:"POST",body:S,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:B.signal}),v=await c.json().catch(()=>null);if(!c.ok||!v?.ok||typeof v.reference!="string")throw Error("failed");a=!0,vt("orderRef").textContent=v.reference,vt("orderForm").hidden=!0,vt("orderDone").hidden=!1,vt("orderDone").focus()}catch{R.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(I),l=!1,L.disabled=!d(),L.removeAttribute("aria-busy")}}vt("orderForm").addEventListener("submit",g);for(let w of["agreePrivacy","agreeTerms"])vt(w).addEventListener("change",()=>m());function m(){if(vt("maker")&&(vt("maker").hidden=!i||s),vt("miniMaker")&&(vt("miniMaker").hidden=!i||!s),vt("priceButton")&&(vt("priceButton").hidden=!i),vt("printChoice")&&(vt("printChoice").hidden=!i),!i)return;let w=n(),R=r(w),T=R.blocked?R.blocked:R.reason?"Quote":(R.incomplete?"From ":"")+mi(R.total);for(let A of document.querySelectorAll("[data-price]"))A.textContent!==T&&(A.textContent=T);vt("priceButton")?.removeAttribute("aria-label");for(let A of document.querySelectorAll("[data-action-text]"))A.textContent=R.blocked?"See size limit":R.reason?"Individual quote":"View estimate";for(let A of document.querySelectorAll("[data-estimate],#freeFiles"))A.disabled=w.busy;e.open&&o(w,R)}function C(){if(!i||n().busy)return;a=!1,f=!1,vt("orderStatus").textContent="",_();let w=n();o(w,r(w)),vt("fileStatus").textContent="",vt("requestDetails").open=!1,vt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function b(){e.open&&e.close(),n().print?n().print():vt("printFiles").click()}return vt("foldMaker")&&(vt("foldMaker").onclick=()=>{s=!0,m(),vt("miniMaker").focus()}),vt("freeFiles")&&(vt("freeFiles").onclick=b),vt("backPrint").onclick=b,vt("offer").oninput=m,vt("backEdit").onclick=vt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",w=>{w.target.closest("[data-estimate]")&&C()}),vt("exportSettings").onclick=()=>{let{p:w,d:R,housing:T,spec:A,json:D}=n(),z=A?"Luma_Design.json":"Luma_"+Ur(w,R,T).title.split(" ")[0]+"_"+R.w+"x"+R.h+"_Settings.json";t(z,new Blob([A?D():Ks(w)],{type:"application/json"})),vt("fileStatus").textContent="Downloaded "+z+". The photo is separate."},vt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(vt("quoteText").textContent),vt("quoteStatus").textContent="Request copied."}catch{vt("requestDetails").open=!0;let w=vt("quoteText"),R=window.getSelection();w.focus(),R.selectAllChildren(w),vt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},vt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([vt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},Nr||md().then(w=>{i=w,!i&&w===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),m()}),m}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=b=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[b]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=b=>Number.isInteger(b.i)&&b.i>=0&&b.i<=32,o=b=>b.i===5||b.i>=8&&b.i<=14&&b.i!==9||b.i>=26&&b.i<=31;function a(b,w){for(let[R,[T,A,D]]of Object.entries(s)){let z=Object.hasOwn(b,R)?b[R]:i[R];if(!Number.isFinite(z)||z<T||z>A||R==="look"&&!Number.isInteger(z)||R==="nozzle"&&![.2,.4].includes(z))throw Error("Invalid colour settings.");w[R]=z}for(let R of["strongDots","cluster"]){if(Object.hasOwn(b,R)&&typeof b[R]!="boolean")throw Error("Invalid colour settings.");w[R]=b[R]??!1}w.colour=r(w)&&b.colour===!0}function l(b,{heading:w,segments:R,range:T,checkbox:A,note:D,proof:z,spacing:x}){return w("Bambu CMYK lithophane")+D("Use Bambu PLA Basic Cyan, Magenta, Yellow and White. No black filament: the white relief creates shadows.")+D("Neutral-white backlight estimate, not a calibrated Bambu preview. Actual colours depend on filament, layer height and lighting. Print a small colour test first.")+R("look",[["Classic",0],["Balanced",1],["Rich",2]])+D(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][b.look])+T("ink","Colour dose")+"<details><summary>Filament balance</summary>"+T("cyan","Cyan")+T("magenta","Magenta")+T("yellow","Yellow")+D("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+A("strongDots","Use wider colour patches")+"</details>"+T("blend","Colour dither")+R("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(x||T("pitch","Image spacing"))+(z||"")+D("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let h=(b,w)=>b.map(R=>Math.round(Math.max(0,Math.min(1,(R/255-.5)*w+.5))*255));function f(b,w){let R=b.findIndex(([A])=>A===w);if(R<0)return"";let T=(A,D,z)=>b[A]?'<button class="'+z+'" data-tab="'+b[A][0]+'">'+D+": "+b[A][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+T(R-1,"Previous","stepBack")+"<small>Step "+(R+1)+" of "+b.length+"</small>"+T(R+1,"Next","stepNext")+"</nav>"}let p=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],d="bambu";try{let b=localStorage.getItem("lumaSlicer");p.some(([w])=>w===b)&&(d=b)}catch{}let _={project:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your installed printer and filament. Keep the scale at 100%. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};_.parts=_.project;function u(b){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+p.map(([w,R])=>'<button data-slicer="'+w+'" aria-pressed="'+(w===d)+'">'+R+"</button>").join("")+'</div><ol class="slicerSteps">'+_[b][d].map(w=>"<li>"+w+"</li>").join("")+"</ol>"+(d==="orca"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let y=b=>'<ul class="readyList" aria-label="Before you download">'+b.map(([w,R])=>'<li class="'+(w?"ok":"todo")+'"><span aria-hidden="true">'+(w?"\u2713":"!")+"</span>"+R+"</li>").join("")+"</ul>",g=(b,w)=>'<section class="fileList" data-file-list aria-label="In this download"><h3>In this download</h3><ul>'+b.map(([R,T])=>"<li><b>"+R+"</b><span>"+(T||"")+"</span></li>").join("")+'</ul><p class="sub">'+w+"</p></section>",m=()=>'<button class="everything custom wide spaced secondary full" data-everything>Download everything</button><p class="sub everythingNote">One ZIP with the print files, every setting and your photos. Open its design file in Luma Studio to see exactly this result.</p>',C=(b,w,R)=>`LUMA    /    COMPLETE DOWNLOAD

Design \u2013 `+b+`

This ZIP holds everything needed to see and print exactly this design.

`+(w?`Print files: the files for your slicer.
`:`Print files: this design has no printable file yet.
`)+`Design: the Luma design file with every setting and your photos.
`+(R?`Photos: your original photos.
`:`Photos: no own photo was added, so the design uses a sample picture.
`)+`
To see exactly the same result, open Luma Studio, choose Open and select the design file from the Design folder.

Luma Studio \xA9 Mehregan Ebrahimi. All rights reserved. Personal, non-commercial use only. Copying, redistribution and commercial use are not permitted.
`;globalThis.LumaSettings={fileList:g,everything:m,everythingNotes:C,exportCentre:u,checklist:y,get slicer(){return d},setSlicer(b){if(p.some(([w])=>w===b)){d=b;try{localStorage.setItem("lumaSlicer",b)}catch{}}},stepNav:f,adjustedRgb:h,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,flatColour:o,readColour:a,colourControls:l}})();var Fr=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function ra(n,t,e=!1){return(e?["Fan","Front",null,null,null,null,"Parts","Relief",null,null]:n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((s,r)=>s?[[r,s]]:[])}function oa(n,t,e,i=!1){return ra(t,e,i).some(([s])=>s===n)?n:0}var tn=Math.PI*2,_i=(n,t,e)=>Math.max(t,Math.min(n,e)),Qe=(n,t,e)=>n+(t-n)*e,la=n=>n-Math.floor(n),jc=(n,t)=>(n%t+t)%t,Xc=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],$c=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."],["Origami","Table","Pleated lantern",150,180,0,40,12,1,1,"Crisp zigzag pleats catch the light on alternating faces. Bold, simple photos read best across the folds."],["Wave","Table","Rippled lantern",150,185,0,0,10,1,1,"Soft flutes sway from side to side as they rise. Try a calm landscape or a botanical photo."],["Moon","Bedside","Globe lamp",170,147,0,0,0,1,1,"A round globe on a short neck. Wrap one panorama around it or combine up to four photos."],["Pagoda","Table","Tiered lantern",180,200,0,0,0,1,1,"Three stepped tiers narrow towards the top. Place the main subject on the widest tier."],["Hourglass","Table","Waisted lamp",170,200,0,0,0,1,1,"A pinched waist between a wide base and a wide rim. A tall portrait follows the curve well."],["Dome","Bedside","Dome night light",170,140,0,0,0,1,1,"A rounded dome with a flat base and a small open top. A close-up works well on the curve."],["Cone","Table","Tapered shade",170,180,0,0,0,1,1,"A classic tapered shade that wraps your photo evenly from base to rim."],["Lantern","Table","Hexagon lantern",150,180,6,0,0,1,1,"Six flat faces around one light. Combine up to four photos or wrap one panorama."],["Fan","Flat","Folding fan",230,108,0,0,0,3,1,"An open fan with a curved top edge. A wide photo or a landscape fills it best."],["Diamond","Flat","Diamond tile",140,180,0,0,0,3,1,"A square turned on its point. Keep the main subject near the centre."],["Drop","Flat","Teardrop",124,160,0,0,0,3,1,"A soft drop with a pointed top for portraits or botanical photos."],["Cloud","Flat","Cloud",200,130,0,0,0,3,1,"A rounded cloud outline for nursery and family photos."],["Star","Flat","Five-point star",180,171,0,0,0,3,1,"A five-point star. Keep faces in the centre, away from the points."],["Polaroid","Flat","Instant photo",110,132,0,0,0,3,1,"A photo window with a white border and a wider strip below, like an instant print."],["Book","Folded","Folding diptych",220,150,0,0,0,3,1,"Two panels meet at a centre fold and stand on their own. Use two photos side by side or one wide photo across the fold."]],yd=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9],[.82,.92,.98,1,.98,.92,.82],[.9,.94,.98,1,.98,.94,.9],[.5,.745,.943,1,.943,.745,.5],[1,.72,.86,.6,.72,.46,.5],[1,.82,.64,.56,.64,.82,1],[1,.985,.94,.86,.74,.56,.3],[1,.9,.8,.7,.6,.5,.4],[1,1,1,1,1,1,1]];var ca=n=>n>=15&&n<=25,Fi=32,xd=30,vd=31,bd=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1,3,0,6,5,2,4,6,6,6,0,3,4,5,1,6],De=n=>n.i>=8&&n.i<=14||n.i>=26&&n.i<=32,An=n=>De(n)||n.i===2||n.i===5,Br=n=>De({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Md(n){let[,,,t,e,i,s,r,o,a]=$c[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:s,ribs:r,power:o,repeats:a,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(ca(n)?yd[n-15]:Xc[n]||Xc[3]).slice(),low:1,high:2.8,photoLayout:0,picture:bd[n],zoom:1,offset:0,vertical:0,contrast:1,tone:0,gamma:1,invert:!1,glow:0,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:An({i:n})?6:8,tapeH:An({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:n===Fi?60:80,brightness:100,origin:n,frame:n===Fi?0:1,fastener:1,bezel:[11,27,30].includes(n)?22:[12,26,28,29].includes(n)?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:n===Fi?0:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:Sd[0][1].slice()}}var Js=n=>Math.round(n*100)/100;function gi(n){return De(n)&&n.frame===2}function wd(n){gi(n)&&(n.w=Js(n.recessW-2*n.gap),n.h=Js(n.recessH-2*n.gap))}var Sd=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function zr(n){let t=n.teaD+7.8,e=gi(n)?n.sightW:n.w-2*n.lip,i=gi(n)?n.sightH:n.h-2*n.lip,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),r=Math.max(1,Math.min(4,Math.ceil(e/100))),o=Math.max(1,Math.min(s,n.teaCount||r)),a=n.teaCount>s,l=i>105,h=e/o>100,f=(gi(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,p=l||h||f,d=[];a&&d.push("Reduced to "+o+" to fit this width."),h&&(d.push("The edges may look dark."),s>=r&&d.push("Try "+r+" LED tea lights.")),l&&d.push("The top may look dark even with more lights along the base."),f&&!h&&!l&&d.push("The image may look dark at this distance."),p?d.push(gi(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):d.push("Allow for a soft glow. Test brightness with your actual LED and print.");let _=d.join(" "),u=o>1?(e-12-t)/(o-1):100,y=Math.max(t,Math.min(100,e/o,u));return{pitch:t,spacing:y,maxCount:s,suggested:r,count:o,tall:l,wide:h,deep:f,clipped:a,dim:p,tip:_}}function Td(n,t){let e=n.teaD/2+.4,i=e+3.5,s=t.slot/2,r=s+5,o=-r-n.setback-i,a=r+13,l=o-i-12,h=[a,r,-r,o+i,o,o-i,l],f=zr(n),p=f.count,d=f.spacing*(p-1)/2,_=Array.from({length:p},(w,R)=>(2*R+1-p)*f.spacing/2),u=Math.max(d+i+6+(n.spread-38)*.24,t.W*n.spread/200),y=[10,20,20,i+3+d,i+3+d,i+3+d,10],g=(w,R)=>{let T=(w+R)/6,A=n.teaStyle===1?Qe(n.plan[w],n.plan[w+1],R):Hr({i:14,r:n.plan},T),D=y;return Qe(Qe(D[w],D[w+1],R),u,A)},m=[],C=[12,10,12,16,16,12],b=0;for(let w=0;w<6;w++)for(let R=0;R<=C[w];R++){if(R===0&&w)continue;let T=R/C[w],A=Qe(h[w],h[w+1],T),D=g(w,T);m.push({x:D,d:A,stage:w+T}),b=Math.max(b,2*D)}for(let w of[1,-1]){let R=w*s,T=m.findIndex(x=>x.d<R);if(Math.abs(m[T-1].d-R)<1e-5||Math.abs(m[T].d-R)<1e-5)continue;let{x:A,stage:D}=m[T-1],z=(R-m[T-1].d)/(m[T].d-m[T-1].d);m.splice(T,0,{x:Qe(A,m[T].x,z),stage:Qe(D,m[T].stage,z),d:R})}return{r:e,A:i,slot:s,lip:r,center:o,front:a,back:l,z:h,max:u,rows:m,maxWidth:b,depth:a-l,half:g,guide:f,count:p,extra:d,limits:y,centres:_}}function kr(n){let t=gi(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),s=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),r=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,o=e?0:t?n.stockDepth-n.high:n.depth,a=e?n.high:t?n.stockT-o:r+n.high+2.35+4*Math.max(...n.mould),l=o+a,h=!!n.stand,f=n.i===9&&n.power>=2?r:0,p=l-(e?0:f),d=n.arc*Math.PI/360,_=f&&!e?Math.min(8,n.bezel**2*Math.sin(d)/(4*n.w*Math.cos(d)**3)):0,u=(a-(e?0:f)-o-_)/2,y=h&&n.stand===7,g=y?i*([11,13,27,28,30].includes(n.i)?.69:.98):i*n.spread/100,m=p+(e&&n.stand!==3?.5:.8)+_,C=e&&n.stand!==3?9:5,b=y?Math.max(m+(e?26:10),s*([11,27,30].includes(n.i)?.34:.28)):m+n.reach,w=h?n.lift:0,R={W:i,H:s,curve:r,depth:o,front:a,seat:l,width:g,reach:b,slot:m,foot:w,stand:h,lip:C,bare:e,bow:f,mid:u};if(h&&n.stand===3){let T=Td(n,R);Object.assign(R,{tea:T,reach:T.depth,width:T.maxWidth,foot:n.teaBase})}return R}function Qs(n,t=n.power){return t===0?2+Math.max(8,n.tapeH)+6+1.5:t===1?16+1.5:5}function aa(n){if(!De(n))return"";if(gi(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function ha(n){if(n.power===4){let i=zr(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:Js(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=Or(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var Yc=new WeakMap;function ua(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let s=Math.min(n.w/2,n.h/2);return[s,s-n.h/2]}if(!De(n))return[t/2,0];let e=0,i=0;for(let s=-10;s<=10;s++){let r=n.h*s/50,o=t/2;for(let a=0;a<=120;a++){let l=a/120;for(let[h,f]of[[l,0],[l,1],[0,l],[1,l]]){let p=tr(n,h,f);o=Math.min(o,Math.hypot(p[0],(p[1]-.5)*n.h-r))}}(o>e+1e-5||Math.abs(o-e)<1e-5&&Math.abs(r)<Math.abs(i))&&(e=o,i=r)}return[e,i]}function Ed(n){if(De(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let s=i/120,r=(s-.5)*n.w,o=n.i===5?0:.061*n.h*Math.sin(tn*s);t.push([r,-n.h/2+o]),e.unshift([r,n.h/2+o-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*s-1)**2)):0)])}return t.concat(e)}function Or(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(h=>n[h])].join("/"),e=Yc.get(n);if(e&&e.key===t)return e.value;let[i,s]=An(n)?ua(n):[0,0],r=An(n)?null:Math.max(n.bend,_i(n.w*.166,21,35)),o=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",a=An(n)?Ed(n):null,l=globalThis.Wind.flat({...n,kind:o,outline:a,clearHeight:(De(n)?kr(n).depth:Qs(n))-2,radius:i-5-n.tape/2,cy:s,core:r,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return Yc.set(n,{key:t,value:l}),l}var Ad="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function Kc(n){let t=ha(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,s=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,r=0,o=n.r[0];for(let a=1;a<=6;a++){let l=Math.min(a/6,s),h=Hr(n,l);if(h<o&&(o=h,r=l),l===s)break}return{available:Math.floor((n.w*o*e*i-8)*10)/10,z:Math.round(r*n.h),minimum:Math.ceil((t.opening+8)/(o*e*i))}}function da(n){if(!Br(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(n.i===Fi&&(n.frame||n.stand||n.power!==3))return Jc;if(n.i===27&&n.stand===3)return Cd;if(aa(n))return aa(n);if(De(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(zr(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=kr(n);return n.teaH-4<(e.H-(gi(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(De(n)){if(!n.frame)return Qc;let e=kr(n).depth;if(e+1e-6<Qs(n))return"This light needs "+Js(Qs(n))+" mm behind the insert. Only "+Js(e)+" mm is available."}if(An(n)&&n.power===1&&ua(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return Ad;let t=ha(n);if(n.power===0&&Or(n).error)return Or(n).error;if(!An(n)){let e=Kc(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var Cd="Diamond rests on one point, which an LED tea-light stand cannot hold. Choose another stand and light.",Jc="Book stands on its own fold. Choose no frame, no stand and daylight.",Qc="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function th(n,t){let e={...n,power:t};return De(n)&&t<2&&(e.fastener=1),De(n)&&t===4?(e.stand=3,e):(De(n)&&e.stand===3&&(e.stand=7),De(n)&&t!==3&&n.frame===1&&(e.depth=Math.max(n.depth,Math.ceil(Qs(n,t)))),e)}function Pd(n,t){if(!Br(n.i).includes(t))return"Unavailable for this shape.";if(n.i===Fi&&t!==3)return Jc;if(t===3||t===2)return"";if(De(n)&&!n.frame&&t<2)return Qc;let e=th(n,t),i=da(e);return t===0&&An(e)&&i&&i===Or(e).error?"":i}function eh(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,s=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return _i((i-(e?3:10))/s,0,1)}function nh(n,t,e){return Qe(4,Qe(n.high,n.low,e),eh(n,t))}function Rd(n){let t=tn/5,e=jc(n-Math.PI/2,t),i=e<=t/2?e:t-e,s=.55*Math.cos(t/2),r=.55*Math.sin(t/2);return r/(Math.cos(i)*r-Math.sin(i)*(s-1))}function Id(n,t,e){let i=2*t-1,s=2*e-1,r=Math.max(Math.abs(i),Math.abs(s));if(r<1e-9)return[0,.809017/1.809017,0];let o=Math.PI/5,a=f=>1.5*f-.5*f*f*f,l=Math.abs(i)>=Math.abs(s)?(i>0?-.1:1.1)*Math.PI+o*a(s/i):s>0?.5*Math.PI-2*o*a(i/s):1.5*Math.PI-o*a(i/s),h=r*Rd(l);return[h*Math.cos(l)/.9510565*n.w/2,(h*Math.sin(l)+.809017)/1.809017,0]}function ih(n){if(n.i!==vd)return null;let t=.06*n.w;return{x:t/n.w,y:t/n.h,w:1-2*t/n.w,h:1-t/n.h-.22}}function tr(n,t,e){let i=2*t-1,s=Math.abs(i),r=Math.min(.99999,s);if(n.i===14)return[(t-.5)*n.w*Hr(n,e),e,0];if(n.i===xd)return Id(n,t,e);let o=0,a=1,l=0;if(n.i===9){let f=n.arc*Math.PI/360,p=n.w/(2*Math.sin(f));l=Math.sqrt(p*p-(i*n.w*.5)**2)-p*Math.cos(f)}else if(n.i===10)a=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i));else if(n.i===11)o=.66*r**1.25,a=.66+.34*Math.sqrt(1-(2*r-1)**2);else if(n.i===12)o=Math.max(0,r-.5),a=1-o;else if(n.i===13)o=.5-.5*Math.sqrt(1-r*r),a=1-o;else if(n.i===26){let f=r*.9396926;o=((f<=.3288924?Math.sqrt(.1225-f*f):f/2.7474774)-.119707)/.880293,a=(Math.sqrt(1-f*f)-.119707)/.880293}else if(n.i===27)o=.5*r,a=1-o;else if(n.i===28)o=.5-.5*Math.sqrt(1-r*r),a=.5+.5*(1-r)**1.25;else if(n.i===29){let f=r>=.1?.36*Math.sqrt(Math.max(0,1-((r-.55)/.45)**2)):-1;a=Math.max(r<.52?.55+.45*Math.sqrt(1-(r/.52)**2):0,f<0?0:.36+f),o=r>.55?.36-f:0}else n.i===Fi&&(l=s*n.w*.5*Math.tan(n.arc*Math.PI/360));let h=Math.max(0,1.2/n.h-(a-o))*.5;return[(t-.5)*n.w,Qe(o-h,a+h,e),l]}function Hr(n,t){let e=_i(6*t,0,6),i=Math.min(5,Math.floor(e)),s=e-i,r=n.r[i],o=n.r[i+1];if(n.i===0||n.i===3||n.i===21)return Qe(r,o,s);let a=(f,p)=>f*p>0?2*f*p/(f+p):0,l=i===0?o-r:a(r-n.r[i-1],o-r),h=i===5?o-r:a(o-r,n.r[i+2]-o);return r+s*(l+s*(3*(o-r)-2*l-h+s*(l+h-2*(o-r))))}function Ld(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,_i(n.w*.166,21,35))+2*n.tapeH+12)}function ki(n,t,e){let i=n.sides,s=t-n.twist/360*tn*(e-.5),r=n.w/2*Hr(n,e);if(i>=3){let o=jc(s+Math.PI/i,tn/i)-Math.PI/i,a=Math.cos(Math.PI/i)/Math.cos(o);n.i===3&&(a*=Math.SQRT2),n.i===1&&(a=Qe(1,a,.72)),r*=a}if(n.ribs){let o=n.ribs*(s+(n.i===19?.3*Math.sin(tn*e):0));r*=n.i===18?1-.2*Math.abs(la(o/tn)-.5):1-(n.i===19?.07:.045)*(1-Math.cos(o))}return n.i!==3&&(n.power===0||n.power===1||n.power===2)&&(r=Qe(Ld(n)/2+4,r,eh(n,e))),r}function Dd(n){let t=0,e=0,i=1/0;for(let s=0;s<=96;s++){let r=ki(n,tn*s/96,0);for(let o=1;o<=90;o++){let a=ki(n,tn*s/96,o/90);t=Math.max(t,Math.abs(a-r)*90/n.h),e=Math.max(e,2*a,2*r),i=Math.min(i,a,r),r=a}}return{slope:Math.round(Math.atan(t)*360/tn),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function qc(n,t,e,i){let s=n.picture===7&&n.photos?.length>1,r=An(n)?e:la(.5+(oh(n,e,i)-.5)*(s?1:n.repeats)),o=Math.floor(r*(t.w-1)),a=Math.floor((1-i)*(t.h-1)),l=(o+a*t.w)*4,h=s?1:n.contrast,f=t.rgba,p=_i(((f[l]*.2126+f[l+1]*.7152+f[l+2]*.0722)/255-.5)*h+.5,0,1);return Qe(.52,p,Math.min(1,Math.min(r,1-r)*60,Math.min(i,1-i)*n.h/2.5))}function sh(n){if(De(n)){let s=4*Math.ceil(n.w/.5/4),r=Math.ceil(n.h/.5);return{cols:s,rows:r,triangles:4*(s*r+s+r)}}let t=n.sides||6,e=Math.ceil(_i(Math.PI*n.w/.95,260,650)/t)*t,i=Math.ceil(_i(n.h/.72,130,340));return{cols:e,rows:i,triangles:4*e*(i+1)}}function Ud(n,t){if(!De(n)&&n.i!==6&&!ca(n.i))throw Error("Use Create shape to make a test shell.");if(!Br(n.i).includes(n.power)||![14,27].includes(n.holder)||da(n))throw Error("Review the lighting fit.");let{cols:e,rows:i,triangles:s}=sh(n),r=new ArrayBuffer(84+50*s),o=new DataView(r);o.setUint32(80,s,!0);let a=84;function l(u){o.setFloat32(a,u,!0),a+=4}function h(u,y,g){let m=y[0]-u[0],C=y[1]-u[1],b=y[2]-u[2],w=g[0]-u[0],R=g[1]-u[1],T=g[2]-u[2],A=C*T-b*R,D=b*w-m*T,z=m*R-C*w,x=Math.hypot(A,D,z);if(!(x>1e-10))throw Error("Degenerate face. Change the outline.");l(A/x),l(D/x),l(z/x);for(let S of[u,y,g])l(S[0]),l(S[1]),l(S[2]);a+=2}if(De(n)){let u=(g,m,C,b)=>{h(g,m,C),h(g,C,b)},y;for(let g=0;g<=i;g++){let m=[];for(let C=0;C<=e;C++){let b=C/e,[w,R,T]=tr(n,b,g/i),A=R*n.h,D=Qe(n.high,n.low,qc(n,t,_i(w/n.w+.5,0,1),R)),z=[w,A,T],x=[w,A,T+D];if(m.push([z,x]),C){let[S,B]=m[C-1];if(g===0&&u(S,z,x,B),g===i&&u(S,B,x,z),g){let[I,L]=y[C-1],[c,v]=y[C];u(L,v,x,B),u(I,S,z,c)}}if(g&&(!C||C===e)){let[S,B]=y[C];C?u(S,z,x,B):u(S,B,x,z)}}y=m}if(a!==r.byteLength)throw Error("Incomplete file.");return r}function f(u){let y=[],g=[],m=u/i,C=m*n.h;for(let b=0;b<e;b++){let w=b/e,R=tn*(w-.5),T=ki(n,R,m),A=Math.sin(R),D=-Math.cos(R),z=T-nh(n,m,qc(n,t,w,m));if(!(z>1))throw Error("Increase the neck diameter.");y.push([A*T,D*T,C]),g.push([A*z,D*z,C])}return[y,g]}function p(u,y){for(let g=0;g<e;g++){let m=(g+1)%e;h(u[g],u[m],y[m]),h(u[g],y[m],y[g])}}let[d,_]=f(0);p(_,d);for(let u=1;u<=i;u++){let[y,g]=f(u);p(d,y),p(g,_),d=y,_=g}if(p(d,_),a!==r.byteLength)throw Error("Incomplete file.");return r}typeof module<"u"&&(module.exports={photoWindow:ih,bedside:ca,isArt:De,gallery:$c,lightCircle:ua,teaSizing:zr,artSize:kr,frameIssue:aa,withLight:th,choiceIssue:Pd,minTray:Qs,syncInsert:wd,throat:Kc,start:Md,analyse:Dd,testSTL:Ud,dimensions:sh,hardware:ha,fitIssue:da,allowed:Br,tilePoint:tr,radius:ki,wall:nh});function Nd(n){if(An(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let s=(i/720-.5)*tn,r=ki(n,s,.5),o=[r*Math.sin(s),-r*Math.cos(s)];e&&(t+=Math.hypot(o[0]-e[0],o[1]-e[1])),e=o}return t}function Fd(n){let t=[],e=(i,s)=>{if(n.i===5){let a=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,s*(n.h-a+a*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(s-.5)*n.h+.061*n.h*Math.sin(tn*i)];let[r,o]=tr(n,i,s);return[r,(o-.5)*n.h]};for(let i=0;i<4;i++)for(let s=0;s<128;s++){let r=s/128;t.push(e(i===0?r:i===1?1:i===2?1-r:0,i===0?0:i===1?r:i===2?1:1-r))}return t}globalThis.LumaGallerySurface={wrapWidth:Nd,outline:Fd,radius:ki,panel:An,tilePoint:tr,isArt:De,photoWindow:ih,BOOK:Fi};var Zc=new WeakMap;function rh(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=Zc.get(n);if(e?.key===t)return e;let i=[0],s=720,r;for(let l=0;l<=s;l++){let h=(l/s-.5)*tn,f=ki(n,h,.5),p=[f*Math.sin(h),-f*Math.cos(h)];r&&i.push(i.at(-1)+Math.hypot(p[0]-r[0],p[1]-r[1])),r=p}let o=i.at(-1),a={key:t,lengths:Float64Array.from(i,l=>l/o),total:o};return Zc.set(n,a),a}function oh(n,t,e){let i=la(t-n.twist/360*(e-.5))*720,s=Math.floor(i),r=rh(n).lengths;return Qe(r[s],r[s+1],i-s)}function kd(n,t,e){let i=rh(n).lengths,s=0,r=720;for(;r-s>1;){let a=s+r>>1;i[a]>t?r=a:s=a}return((s+(t-i[s])/(i[r]-i[s]))/720-.5)*tn+n.twist/360*tn*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:oh,photoAngle:kd});function fa(n,t,{span:e=4,seamWidth:i=0}={}){let s=Array.from(n.v,d=>Math.round(d*1e4)/1e4),r=[];for(let d=0;d<n.t.length;d+=3){let _=n.t[d],u=n.t[d+1],y=n.t[d+2];r.push(_,u,y)}for(let d=0;d<12;d++){let _=new Map,u=(m,C)=>m<C?m+":"+C:C+":"+m,y=(m,C)=>{let b=u(m,C);if(_.has(b))return;let w=s[3*m]-s[3*C],R=s[3*m+1]-s[3*C+1];if(Math.hypot(w,R)>e){let T=s.length/3;s.push((s[3*m]+s[3*C])/2,(s[3*m+1]+s[3*C+1])/2,(s[3*m+2]+s[3*C+2])/2),_.set(b,T)}};for(let m=0;m<r.length;m+=3)y(r[m],r[m+1]),y(r[m+1],r[m+2]),y(r[m+2],r[m]);if(!_.size)break;if(s.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let g=[];for(let m=0;m<r.length;m+=3){let C=r[m],b=r[m+1],w=r[m+2],R=_.get(u(C,b)),T=_.get(u(b,w)),A=_.get(u(w,C)),D=R!==void 0,z=T!==void 0,x=A!==void 0;D&&z&&x?g.push(C,R,A,R,b,T,A,T,w,R,T,A):D&&z?g.push(C,R,w,R,T,w,R,b,T):z&&x?g.push(b,T,C,T,A,C,T,w,A):x&&D?g.push(w,A,b,A,R,b,A,C,R):D?g.push(C,R,w,R,b,w):z?g.push(b,T,C,T,w,C):x?g.push(w,A,b,A,C,b):g.push(C,b,w)}r=g}let o=[],a=new Uint32Array(s.length/3),l=new Map;for(let d=0;d<s.length;d+=3){let _=t(s[d]*(i?1-.02/i:1),s[d+1],s[d+2]),u=_.map(g=>Math.round(g*1e5)).join("/");if(!_.every(Number.isFinite))throw Error("Invalid colour surface.");let y=l.get(u);y===void 0&&(y=o.length/3,l.set(u,y),o.push(..._)),a[d/3]=y}let h=[],f=new Map;for(let d=0;d<r.length;d+=3){let _=a[r[d]],u=a[r[d+1]],y=a[r[d+2]];if(_===u||u===y||_===y)continue;let g=[_,u,y].sort((m,C)=>m-C).join("/");if(f.has(g)){h[f.get(g)]=-1;continue}f.set(g,h.length),h.push(_,u,y)}let p=[];for(let d=0;d<h.length;d+=3)h[d]!==-1&&p.push(h[d],h[d+1],h[d+2]);return{...n,v:Float32Array.from(o),t:Uint32Array.from(p)}}function pa(n){let t=new Float32Array(n.reduce((r,o)=>r+o.v.length,0)),e=new Uint32Array(n.reduce((r,o)=>r+o.t.length,0)),i=0,s=0;for(let r of n){t.set(r.v,i);for(let o of r.t)e[s++]=o+i/3;i+=r.v.length}return{v:t,t:e}}function Vr(n,t,e,i,s,r,o){let a=e,l=1;for(o[t+a]=1;a<i;){let h=Math.min(i,a+r),f=n[t+a],p=a+1,d=-1/0,_=1/0;for(let u=p;u<=h;u++){let y=u-a,g=n[t+u]-f,m=g/y;if(m>=d&&m<=_&&(p=u),d=Math.max(d,(g-s)/y),_=Math.min(_,(g+s)/y),d>_)break}o[t+p]=1,l++,a=p}return l}function ah(n,t,e,i){let{m:s,n:r,doses:o}=n,a=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),h=new Uint8Array(a*l);for(let p=0;p<l;p++)for(let d=0;d<a;d++){let _=3*(p*i*s+d*e),u=o[_+t];u&&(h[p*a+d]=8*((t?o[_]:0)+(t>1?o[_+1]:0))+u)}let f=null;for(let p=0;p<5;p++){let d=h.slice(),_=[];for(let u=0;u<l;u++)for(let y=0;y<a;y++){let g=u*a+y,m=d[g];if(m===0)continue;let C=1;for(;y+C<a&&d[g+C]===m;)C++;let b=C,w=1,R=C;for(let T=1;u+T<l&&d[g+T*a]===m;T++){let A=1;for(;A<C&&d[g+T*a+A]===m;)A++;if(p===0&&A<C)break;C=A;let D=(T+1)*C;(p===1||D>R||D===R&&p===3)&&(b=C,w=T+1,R=D)}if(p===4){for(b=1;y+b<a&&d[g+b]===m;)b++;for(w=1;u+w<l;){let T=g+w*a;if(y&&d[T-1]===m||y+b<a&&d[T+b]===m)break;let A=0;for(;A<b&&d[T+A]===m;)A++;if(A<b)break;w++}}for(let T=0;T<w;T++)d.fill(0,g+T*a,g+T*a+b);_.push(y*e,y+b===a?s:(y+b)*e,u*i,u+w===l?r:(u+w)*i,m)}(f===null||_.length<f.length)&&(f=_)}return f}function Gr(n,t,e,i){let{m:s,n:r,u:o,v:a,z:l}=t,h=n.shape===1,f=s+1,p=o/s,d=Math.max(2,Math.floor(.62/p)),_=.006,u=new Uint8Array(l.length),y=new Int32Array(r+1),g=new Int32Array(r+1),m=B=>h?o*.5*Math.sqrt(Math.max(0,1-(2*B/r-1)**2)):o*.5,C=0;for(let B=0;B<=r;B++){let I=m(B),L=B*f;if(y[B]=C,I<1e-5){g[B]=C++;continue}let c=h?Math.floor((.5-I/o)*s+1e-4):0,v=s-c;if(n.compact){let H=h&&v-c>2?1:0;H&&(u[L+c]=u[L+v]=1,C+=2),C+=Vr(l,L,c+H,v-H,.01,Math.max(1,Math.floor(1.6/p)),u),g[B]=C-1;continue}let F=c,E=0,U=-1/0,M=1/0;u[L+c]=1,C++;for(let H=c+1;H<=v;H++){let j=H-F,Q=l[L+H]-l[L+F],X=Q/j;j>1&&(X<U||X>M||j>d||h&&(H===c+2||H===v))&&(F=H-1,u[L+F]=1,C++,U=-1/0,M=1/0),E=l[L+H]-l[L+F],U=Math.max(U,(E-_)/(H-F)),M=Math.min(M,(E+_)/(H-F))}u[L+v]=1,g[B]=C++}let b=[];for(let B=y[0];B<=g[0];B++)b.push(B);for(let B=1;B<r;B++)b.push(g[B]);for(let B=g[r];B>=y[r];B--)b.push(B);for(let B=r-1;B>0;B--)b.push(y[B]);let w=b.length,R=new Float32Array(3*(C+(i?3:1)*w+1)),T=new Uint32Array(3*(2*C+(i?6:2)*w-2)),A=0,D=0;function z(B,I,L){R[A++]=B,R[A++]=I,R[A++]=e+L}function x(B,I,L){T[D++]=B,T[D++]=I,T[D++]=L}for(let B=0;B<=r;B++){let I=m(B),L=a*(B/r-.5),c=B*f;if(I<1e-5)z(0,L,l[c+(s>>1)]);else for(let M=0;M<=s;M++){if(!u[c+M])continue;let H=Math.max(-I,Math.min(I,(M/s-.5)*o));z(H,L,l[c+M])}if(B===0)continue;let v=y[B-1],F=y[B],E=g[B-1],U=g[B];for(;v<E||F<U;)F===U||v<E&&R[3*(v+1)]-R[3*F]<=R[3*(F+1)]-R[3*v]?(x(v,v+1,F),v++):(x(v,F+1,F),F++)}if(i){let B=0;for(let I of[Math.min(.11,n.band*.25),n.band]){let L=A/3;for(let c=0;c<w;c++){let v=3*b[c];z(R[v]*((o+2*I)/(o+2*B)),R[v+1]*((a+2*I)/(a+2*B)),n.edge)}for(let c=0;c<w;c++){let v=(c+1)%w;x(b[c],L+c,L+v),x(b[c],L+v,b[v])}for(let c=0;c<w;c++)b[c]=L+c;B=I}}let S=A/3;for(let B of b)z(R[3*B],R[3*B+1],0);z(0,0,0);for(let B=0;B<w;B++){let I=(B+1)%w;x(b[B],S+B,S+I),x(b[B],S+I,b[I]),x(S+w,S+I,S+B)}if(A!==R.length||D!==T.length)throw Error("Relief triangulation failed.");return{v:R,t:T}}function lh(n,t,e,i,s){if(t.tube)return Od(n,t,e,i,s);let{w:r,h:o,R:a,circle:l,D:h}=t,f=new Float32Array((e+1)*(i+1));for(let p=0;p<=i;p++){let d=p/i;for(let _=0;_<=e;_++){let u=_/e,y=l?a-Math.hypot((u-.5)*r,(d-.5)*o):Math.min(r*Math.min(u,1-u),o*Math.min(d,1-d));f[p*(e+1)+_]=s(u,d,y)}}return Gr(n,{m:e,n:i,u:r,v:o,z:f},h,!1)}function Od(n,t,e,i,s){let{ri:r,zi:o,h:a}=t,l=i+1,h=new Float32Array(e*l),f=new Uint8Array(h.length),p=new Uint32Array(e+1),d=Math.max(2,Math.floor(.82*i/a)),_=.006,u=0;for(let w=0;w<e;w++){let R=w*l;p[w]=u;let T=0,A=-1/0,D=1/0;f[R]=1,u++,h[R]=n.edge;for(let z=1;z<=i;z++){let x=z/i,S=s(w/e,x,a*Math.min(x,1-x)),B=Math.max(0,a*(1-x)-n.band);if(h[R+z]=z===i?n.edge:Math.min(h[R+z-1]+.92*a/i,Math.max(S,n.edge-.92*B)),n.compact)continue;let I=z-T,L=(h[R+z]-h[R+T])/I;I>1&&(L<A||L>D||I>d)&&(T=z-1,f[R+T]=1,u++,A=-1/0,D=1/0);let c=h[R+z]-h[R+T];A=Math.max(A,(c-_)/(z-T)),D=Math.min(D,(c+_)/(z-T))}n.compact?u+=Vr(h,R,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),f)-1:(f[R+i]=1,u++)}p[e]=u;let y=new Float32Array(3*(u+2*e)),g=new Uint32Array(3*(2*u+4*e)),m=0,C=0,b=(w,R,T)=>{g[C++]=w,g[C++]=R,g[C++]=T};for(let w=0;w<e;w++){let R=2*Math.PI*(w/e-.5),T=Math.sin(R),A=-Math.cos(R);for(let D=0;D<=i;D++)if(f[w*l+D]){let z=r+t.bulge(D/i)+h[w*l+D];y[m++]=z*T,y[m++]=z*A,y[m++]=o+a*D/i}for(let D=0;D<2;D++){let z=3*(u+w+e*D);y[z]=r*T,y[z+1]=r*A,y[z+2]=o+D*a}}for(let w=0;w<e;w++){let R=(w+1)%e,T=p[w+1]-1,A=p[R+1]-1,D=u+w,z=u+R,x=p[w],S=p[R];for(b(x,D,z),b(x,z,S),b(A,z+e,D+e),b(A,D+e,T),b(D,D+e,z),b(z,D+e,z+e);x<T||S<A;)S===A||x<T&&y[3*(x+1)+2]-y[3*S+2]<=y[3*(S+1)+2]-y[3*x+2]?(b(x,S,x+1),x++):(b(x,S,S+1),S++)}if(C!==g.length)throw Error("Sleeve triangulation failed.");return{v:y,t:g}}function Zn(n,t=!1){let e=we(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,s=e.h-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function Wr(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function Bd(n,t,e,i,s){let r=(p,d)=>{let _=!1;for(let u=0,y=n.length-1;u<n.length;y=u++){let[g,m]=n[u],[C,b]=n[y];m>d!=b>d&&p<(C-g)*(d-m)/(b-m)+g&&(_=!_)}return _};if(![[t,e],[i,e],[i,s],[t,s]].every(([p,d])=>r(p,d)))return!1;let o=1e-8,a=t+o,l=i-o,h=e+o,f=s-o;for(let p=0,d=n.length-1;p<n.length;d=p++){let[_,u]=n[d],[y,g]=n[p];if(Math.max(_,y)<=a||Math.min(_,y)>=l||Math.max(u,g)<=h||Math.min(u,g)>=f)continue;let m=0,C=1;for(let[b,w,R,T]of[[_,y,a,l],[u,g,h,f]]){let A=w-b;if(A===0){if(b<=R||b>=T){C=-1;break}}else{let D=(R-b)/A,z=(T-b)/A;m=Math.max(m,Math.min(D,z)),C=Math.min(C,Math.max(D,z))}}if(m<C)return!1}return!0}function ma(n,t,e=!1,i=null){let s=i||Zn(n,e),{m:r,n:o,u:a,v:l}=s,[h,f]=Wr(n,s),p=new Uint8Array(r*o*3),d=t.rgb,_=new Float32Array((r+1)*(o+1));if(!d)throw Error("Choose a colour picture.");let u=Lr(n),{ox:y=0,oy:g=0,full:m=s}=s,C=(t.w-1)/m.m,b=(t.h-1)/m.n,w=Int32Array.from({length:r+1},(D,z)=>3*Math.round((z+y)*C)),R=Int32Array.from({length:o+1},(D,z)=>3*t.w*Math.round((m.n-z-g)*b));for(let D=0;D<=o;D++)for(let z=0;z<=r;z++){let x=R[D]+w[z],S=d[x],B=d[x+1],I=d[x+2],L=(.72*Math.max(S,B,I)+.28*(.2126*S+.7152*B+.0722*I))/255;_[D*(r+1)+z]=n.lo+(n.hi-n.lo)*(1-L)}let T=n.blend??.78;function A(D,z){D+=y,z+=g;let x=n.cluster?2:1,S=Math.imul(Math.floor(D/(h*x))+4099*Math.floor(z/(f*x))+57,73244475);return S=Math.imul(S^S>>>16,73244475),.5+((S>>>0)/4294967296-.5)*T}for(let D=0,z;D<o;D=z){z=D+2*f>o?o:D+f;let x=n.shape===1?(Math.max(Math.abs(D-o/2),Math.abs(z-o/2))*2/o)**2:0;for(let S=0,B;S<r;S=B){if(B=S+2*h>r?r:S+h,n.colourOutline&&!Bd(n.colourOutline,a*(S/r-.5),l*(D/o-.5),a*(B/r-.5),l*(z/o-.5))||n.shape===1&&(Math.max(Math.abs(S-r/2),Math.abs(B-r/2))*2/r)**2+x>1)continue;let I=0,L=0,c=0;for(let H=D;H<=z;H++){let j=H===D||H===z?.5:1;for(let Q=S;Q<=B;Q++){let X=Q===S||Q===B?j*.5:j,nt=R[H]+w[Q];I+=d[nt]*X,L+=d[nt+1]*X,c+=d[nt+2]*X}}let v=1/((B-S)*(z-D));I*=v,L*=v,c*=v;let F=u(I,L,c,A(S,D)),E=F&7,U=F>>3&7,M=F>>6;for(let H=D;H<z;H++)for(let j=S;j<B;j++){let Q=(H*r+j)*3;p[Q]=E,p[Q+1]=U,p[Q+2]=M}}}return{m:r,n:o,u:a,v:l,z:_,doses:p}}function hh(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(o)),h=(l*n.m+a)*3;i[s]=n.doses[h],i[s+1]=n.doses[h+1],i[s+2]=n.doses[h+2];let f=l*(n.m+1)+a,p=r-a,d=o-l,_=n.m+1,u=n.z;return(u[f]*(1-p)+u[f+1]*p)*(1-d)+(u[f+_]*(1-p)+u[f+_+1]*p)*d}function zd(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],o=[];for(let l of[t,t+n.edge])for(let h of[0,s])r.push(-e+h,-i+h,l,e-h,-i+h,l,e-h,i-h,l,-e+h,i-h,l);function a(l,h,f,p){o.push(l,h,f,f,p,l)}for(let l=0;l<4;l++){let h=(l+1)%4;a(l,h,h+8,l+8),a(l+4,l+12,h+12,h+4),a(l,l+4,h+4,h),a(l+8,h+8,h+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(o)}}function ch(n,t,e,i){let{m:s,n:r,u:o,v:a,doses:l}=n,h=t.compact?ah(n,e,...Wr(t,n)):[],f=t.shape===1;if(!t.compact){let y=new Map;for(let g=0;g<r;g++){let m=new Map,C=-1,b=-1;for(let w=0;w<=s;w++){let R=(w+g*s)*3,T=0;if(w<s&&l[R+e]&&(!f||((Math.abs(w+.5-s/2)+.5)*2/s)**2+((Math.abs(g+.5-r/2)+.5)*2/r)**2<=1)&&(T=8*((e?l[R]:0)+(e>1?l[R+1]:0))+l[R+e]),b!==T){if(C>=0&&b>0){let A=(C*(s+1)+w)*64+b,D=y.get(A);D!==void 0?h[D+3]=g+1:(D=h.length,h.push(C,w,g,g+1,b)),m.set(A,D)}b=T,C=w}}y=m}}let p=h.length/5;if(!p)return null;let d=new Float32Array(p*24),_=new Uint32Array(p*36),u=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let y=0;y<p;y++){let g=y*5,m=o*(h[g]/s-.5),C=o*(h[g+1]/s-.5),b=a*(h[g+2]/r-.5),w=a*(h[g+3]/r-.5),R=h[g+4],T=i+.2+(R>>3)*.1,A=T+R%8*.1;d.set([m,b,T,C,b,T,C,w,T,m,w,T,m,b,A,C,b,A,C,w,A,m,w,A],24*y);for(let D=0;D<36;D++)_[y*36+D]=8*y+u[D]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:d,t:_}}function uh(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(zd(n,i));for(let r=0;r<3;r++)if(n.lazy){let o=r;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&s.push({idx:r+1,make:()=>ch(t,n,r,i)})}else{let o=ch(t,n,r,i);o&&s.push(o)}return s}function Bn(n,t=!1){if(n.colour&&!t){let f=Zn(n);return{m:f.m,n:f.n,step:f.u/f.m,limited:!1}}let e=we(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/a)),h=Math.max(16,Math.floor(s/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=h=2*Math.floor(l/2)),{m:l,n:h,step:i/l,limited:a>o+5e-6}}function Xr(n,t,e=!1,i=!0){let{h:s,w:r,R:o,ri:a,D:l,zi:h,circle:f,tube:p,bulge:d}=we(n),{m:_,n:u}=Bn(n,e),y,g,m=0,C=0,b=!!n.colour;if(b&&!e){if(p){let F=we(n),E={...n,shape:0,w:F.lightWidth,h:F.h,vertical:!1,lazy:!1},U=Xr(E,t,!1,i),M=we(E).D,H=(Q,X,nt)=>{let lt=2*Ve*Q/F.lightWidth,mt=F.ri+F.bulge(X/F.h+.5)+nt-M;return[mt*Math.sin(lt),-mt*Math.cos(lt),F.zi+X+F.h/2]},j=U.pieces.map(Q=>fa(Q,H,{seamWidth:F.lightWidth}));return{...U,orient:"z",pieces:j,mono:pa(j)}}let L=ma(n,t),c=Gr(n,L,l,f||!i),v=i?uh(n,L,c,l):[{idx:3,...c}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:c,pieces:v}}let w=b?new Uint8Array((_+1)*(u+1)*3):null,R=(L,c)=>Math.max(0,Math.min(t.w-1,Math.round(L*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-c)*(t.h-1)))),T=b?ma(n,t,!0):null;function A(L,c,v){if(v<=n.band+1e-4)return n.edge;if(b)return hh(T,(L-.5)*(p?we(n).lightWidth:r)/T.u+.5,(c-.5)*s/T.v+.5,w,m);let F=t.p[R(L,c)]/255,E=n.lo+(1-F)*(n.hi-n.lo);return n.edge+(E-n.edge)*Math.min(1,(v-n.band)/(p?.85:Math.max(.115,n.pitch)))}if(!b&&!e&&(n.compact||_*u>36e5)){let L=lh(n,we(n),_,u,A);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:L,pieces:[{idx:3,...L}]}}let D=(L,c,v)=>(y[m++]=L,y[m++]=c,y[m++]=v,m/3-1),z=(L,c,v)=>{g[C++]=L,g[C++]=c,g[C++]=v},x=(L,c,v,F)=>{z(L,v,F),z(L,F,c)},S=[];if(f){let L=Math.ceil(_/2),c=Array.from({length:L},(M,H)=>4*Math.ceil(Ve*(H+1)*.5)),v=c.reduce((M,H)=>M+H,0),F=c[L-1];y=new Float32Array(3*(2+v+F)),g=new Uint32Array(3*(2*v+2*F)),D(0,0,l+A(.5,.5,o));let E=0,U=0;for(let M=0;M<L;M++){let H=m/3,j=o*(M+1)/L,Q=c[M];for(let X=0;X<Q;X++){let nt=2*Ve*X/Q,lt=j*Math.cos(nt),mt=j*Math.sin(nt);D(lt,mt,l+A(lt/r+.5,mt/r+.5,o-j))}if(M){let X=0,nt=0;for(;X<U||nt<Q;)(nt+1)*U<=(X+1)*Q?(z(E+X%U,H+nt%Q,H+(nt+1)%Q),nt++):(z(E+X%U,H+nt%Q,E+(X+1)%U),X++)}else for(let X=0;X<Q;X++)z(0,H+X,H+(X+1)%Q);U=Q,E=H}for(let M=0;M<F;M++)S.push(E+M)}else{let L=p?new Float64Array(_):null,c=p?_:_+1,v=2*(_+u),F=c*(u+1)+(p?2*_:v+1);y=new Float32Array(F*3),g=new Uint32Array(3*(2*_*u+(p?6*_:3*v)));for(let E=0;E<=u;E++)for(let U=0;U<c;U++){let M=U/_,H=E/u;if(p){let j=A(M,H,s*Math.min(H,1-H)),Q=Math.max(0,s*(1-H)-n.band),X=E?Math.min(L[U]+.92*s/u,Math.max(j,n.edge-.92*Q)):n.edge;L[U]=X;let nt=2*Ve*(M-.5),lt=a+d(H)+X;D(lt*Math.sin(nt),-lt*Math.cos(nt),h+H*s)}else D((M-.5)*r,(H-.5)*s,l+A(M,H,Math.min(r*Math.min(M,1-M),s*Math.min(H,1-H))));if(E<u&&U<_){let j=E*c+U,Q=E*c+(U+1)%c;z(j,Q,j+c),z(Q,Q+c,j+c)}}if(p){let E=m/3;for(let U=0;U<2;U++)for(let M=0;M<_;M++){let H=2*Ve*(M/_-.5);D(a*Math.sin(H),-a*Math.cos(H),h+U*s)}for(let U=0;U<_;U++){let M=(U+1)%_,H=E+U,j=E+M;x(U,M,H,j),x(u*_+M,u*_+U,j+_,H+_),z(H,H+_,j),z(j,H+_,j+_)}}else{for(let E=0;E<_;E++)S.push(E);for(let E=0;E<u;E++)S.push(E*c+_);for(let E=_;E>0;E--)S.push(u*c+E);for(let E=u;E>0;E--)S.push(E*c)}}if(!p){let L=m/3;for(let v of S)D(y[3*v],y[3*v+1],l);let c=D(0,0,l);for(let v=0;v<S.length;v++){let F=(v+1)%S.length;x(S[v],S[F],L+v,L+F),z(c,L+F,L+v)}}if(m!==y.length||C!==g.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:y,t:g,ink:w},pieces:[{idx:3,v:y,t:g}]}}function ga(n){let t=Bn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=Bn({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,o=e/(s.m*s.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function Yr(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...er(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var us="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",Oi=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function er(n){let t=we(n);return t.tea?[["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",_n[n.style]],["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?yn:gn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,Oi(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function _a(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape>=2&&n.style===5&&n.grain>0?"normal(auto)":""}function ya(n){return n.shape>=2&&!n.kit&&!!n.mounts&&!n.calibration}function nr(n){let t=we(n),e=Bn(n),i=new Map;if(n.colour){let s=Zn(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${Je[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${On}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${Je[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+zc(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+Me(t.A*2)+" \xD7 "+Me(t.zt+3.75):Me(t.A*2)+" \xD7 "+Me(t.B*2)+" \xD7 "+Me(t.F)} without stand
Pattern   ${_n[n.style]} | ${(t.tube?yn:gn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+Me(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${pi(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape>=2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${_a(n)?"The Simple stand requests "+(n.shape>=2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${ya(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":Oi(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${us}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function dh(n,t,e,i,s){let r=Lr(n)(t,e,i,.5),o=r&7,a=r>>3&7,l=r>>6;return $s(o,a,l,s).map(Bc)}function sr(n){let t=we(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,On],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var ir=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function xa(n,t,e){let i=we(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${Je[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${Je[n.shape]}</h1>${i.tea?"<p>"+On+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:Oi(i.tube)} \u2197</a><p>${us}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${sr(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${ir(o)}</b> \xB7 ${ir(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${er(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${ir(a)}</td><td>${ir(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${ir(t)}</pre></html>`}var is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hd=0,fh=1,Vd=2;var fu=1,Gd=2,ti=3,Ai=0,je=1,ei=2,Ti=0,Cs=1,ph=2,mh=3,gh=4,Wd=5,Yi=100,Xd=101,Yd=102,qd=103,Zd=104,jd=200,$d=201,Kd=202,Jd=203,Ka=204,Ja=205,Qd=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,Qa=0,tl=1,el=2,Ls=3,nl=4,il=5,sl=6,rl=7,pu=0,cf=1,hf=2,Ei=0,uf=1,df=2,ff=3,pf=4,mf=5,gf=6,_f=7;var mu=300,Ds=301,Us=302,ol=303,al=304,Go=306,ll=1e3,ji=1001,cl=1002,bn=1003,yf=1004;var qr=1005;var Ln=1006,va=1007;var $i=1008;var ri=1009,gu=1010,_u=1011,mr=1012,uc=1013,Ki=1014,ni=1015,Mr=1016,dc=1017,fc=1018,Ns=1020,yu=35902,xu=1021,vu=1022,Dn=1023,bu=1024,Mu=1025,Ps=1026,Fs=1027,wu=1028,pc=1029,Su=1030,mc=1031;var gc=1033,go=33776,_o=33777,yo=33778,xo=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37808,yl=37809,xl=37810,vl=37811,bl=37812,Ml=37813,wl=37814,Sl=37815,Tl=37816,El=37817,Al=37818,Cl=37819,Pl=37820,Rl=37821,vo=36492,Il=36494,Ll=36495,Tu=36283,Dl=36284,Ul=36285,Nl=36286;var Mo=2300,Fl=2301,ba=2302,_h=2400,yh=2401,xh=2402;var xf=3200,vf=3201;var Eu=0,bf=1,Hn="",vn="srgb",Ri="srgb-linear",_c="display-p3",Wo="display-p3-linear",wo="linear",xe="srgb",So="rec709",To="p3";var ds=7680;var vh=519,Mf=512,wf=513,Sf=514,Au=515,Tf=516,Ef=517,Af=518,Cf=519,bh=35044;var Mh="300 es",ii=2e3,Eo=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,dr=Math.PI/180,gr=180/Math.PI;function Gs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Ze(n,t,e){return Math.max(t,Math.min(e,n))}function yc(n,t){return(n%t+t)%t}function Pf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Rf(n,t,e){return n!==t?(e-n)/(t-n):0}function fr(n,t,e){return(1-e)*n+e*t}function If(n,t,e,i){return fr(n,t,1-Math.exp(-e*i))}function Lf(n,t=1){return t-Math.abs(yc(n,t*2)-t)}function Df(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Uf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Nf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ff(n,t){return n+Math.random()*(t-n)}function kf(n){return n*(.5-Math.random())}function Of(n){n!==void 0&&(wh=n);let t=wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bf(n){return n*dr}function zf(n){return n*gr}function Hf(n){return(n&n-1)===0&&n!==0}function Vf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),f=o((t+i)/2),p=r((t-i)/2),d=o((t-i)/2),_=r((i-t)/2),u=o((i-t)/2);switch(s){case"XYX":n.set(a*f,l*p,l*d,a*h);break;case"YZY":n.set(l*d,a*f,l*p,a*h);break;case"ZXZ":n.set(l*p,l*d,a*f,a*h);break;case"XZX":n.set(a*f,l*u,l*_,a*h);break;case"YXY":n.set(l*_,a*f,l*u,a*h);break;case"ZYZ":n.set(l*u,l*_,a*f,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Es(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Cu={DEG2RAD:dr,RAD2DEG:gr,generateUUID:Gs,clamp:Ze,euclideanModulo:yc,mapLinear:Pf,inverseLerp:Rf,lerp:fr,damp:If,pingpong:Lf,smoothstep:Df,smootherstep:Uf,randInt:Nf,randFloat:Ff,randFloatSpread:kf,seededRandom:Of,degToRad:Bf,radToDeg:zf,isPowerOfTwo:Hf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Wf,normalize:en,denormalize:Es},te=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],f=i[4],p=i[7],d=i[2],_=i[5],u=i[8],y=s[0],g=s[3],m=s[6],C=s[1],b=s[4],w=s[7],R=s[2],T=s[5],A=s[8];return r[0]=o*y+a*C+l*R,r[3]=o*g+a*b+l*T,r[6]=o*m+a*w+l*A,r[1]=h*y+f*C+p*R,r[4]=h*g+f*b+p*T,r[7]=h*m+f*w+p*A,r[2]=d*y+_*C+u*R,r[5]=d*g+_*b+u*T,r[8]=d*m+_*w+u*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],f=t[8];return e*o*f-e*a*h-i*r*f+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],f=t[8],p=f*o-a*h,d=a*l-f*r,_=h*r-o*l,u=e*p+i*d+s*_;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return t[0]=p*y,t[1]=(s*h-f*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(f*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=_*y,t[7]=(i*l-h*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ma=new oe;function Pu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xf(){let n=Ao("canvas");return n.style.display="block",n}var Sh={};function bo(n){n in Sh||(Sh[n]=!0,console.warn(n))}function Yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Th=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Eh=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rr={[Ri]:{transfer:wo,primaries:So,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[vn]:{transfer:xe,primaries:So,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Wo]:{transfer:wo,primaries:To,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Eh),fromReference:n=>n.applyMatrix3(Th)},[_c]:{transfer:xe,primaries:To,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Eh),fromReference:n=>n.applyMatrix3(Th).convertLinearToSRGB()}},jf=new Set([Ri,Wo]),ue={enabled:!0,_workingColorSpace:Ri,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!jf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=rr[t].toReference,s=rr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return rr[n].primaries},getTransfer:function(n){return n===Hn?wo:rr[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(rr[t].luminanceCoefficients)}};function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fs,kl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Ao("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rs(e[i]/255)*255):e[i]=Rs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sa(s[o].image)):r.push(Sa(s[o]))}else r=Sa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kf=0,pn=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=Ln,o=$i,a=Dn,l=ri,h=n.DEFAULT_ANISOTROPY,f=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Gs(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ll:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ll:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=mu;pn.DEFAULT_ANISOTROPY=1;var fe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],f=l[4],p=l[8],d=l[1],_=l[5],u=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-y)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+y)<.1&&Math.abs(u+g)<.1&&Math.abs(h+_+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,w=(_+1)/2,R=(m+1)/2,T=(f+d)/4,A=(p+y)/4,D=(u+g)/4;return b>w&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=A/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=D/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-u)*(g-u)+(p-y)*(p-y)+(d-f)*(d-f));return Math.abs(C)<.001&&(C=1),this.x=(g-u)/C,this.y=(p-y)/C,this.z=(d-f)/C,this.w=Math.acos((h+_+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends oi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Po=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],f=i[s+2],p=i[s+3],d=r[o+0],_=r[o+1],u=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=f,t[e+3]=p;return}if(a===1){t[e+0]=d,t[e+1]=_,t[e+2]=u,t[e+3]=y;return}if(p!==y||l!==d||h!==_||f!==u){let g=1-a,m=l*d+h*_+f*u+p*y,C=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let R=Math.sqrt(b),T=Math.atan2(R,m*C);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let w=a*C;if(l=l*g+d*w,h=h*g+_*w,f=f*g+u*w,p=p*g+y*w,g===1-a){let R=1/Math.sqrt(l*l+h*h+f*f+p*p);l*=R,h*=R,f*=R,p*=R}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],f=i[s+3],p=r[o],d=r[o+1],_=r[o+2],u=r[o+3];return t[e]=a*u+f*p+l*_-h*d,t[e+1]=l*u+f*d+h*p-a*_,t[e+2]=h*u+f*_+a*d-l*p,t[e+3]=f*u-a*p-l*d-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),f=a(s/2),p=a(r/2),d=l(i/2),_=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=d*f*p+h*_*u,this._y=h*_*p-d*f*u,this._z=h*f*u+d*_*p,this._w=h*f*p-d*_*u;break;case"YXZ":this._x=d*f*p+h*_*u,this._y=h*_*p-d*f*u,this._z=h*f*u-d*_*p,this._w=h*f*p+d*_*u;break;case"ZXY":this._x=d*f*p-h*_*u,this._y=h*_*p+d*f*u,this._z=h*f*u+d*_*p,this._w=h*f*p-d*_*u;break;case"ZYX":this._x=d*f*p-h*_*u,this._y=h*_*p+d*f*u,this._z=h*f*u-d*_*p,this._w=h*f*p+d*_*u;break;case"YZX":this._x=d*f*p+h*_*u,this._y=h*_*p+d*f*u,this._z=h*f*u-d*_*p,this._w=h*f*p-d*_*u;break;case"XZY":this._x=d*f*p-h*_*u,this._y=h*_*p-d*f*u,this._z=h*f*u+d*_*p,this._w=h*f*p+d*_*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],f=e[6],p=e[10],d=i+a+p;if(d>0){let _=.5/Math.sqrt(d+1);this._w=.25/_,this._x=(f-l)*_,this._y=(r-h)*_,this._z=(o-s)*_}else if(i>a&&i>p){let _=2*Math.sqrt(1+i-a-p);this._w=(f-l)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+h)/_}else if(a>p){let _=2*Math.sqrt(1+a-i-p);this._w=(r-h)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(l+f)/_}else{let _=2*Math.sqrt(1+p-i-a);this._w=(o-s)/_,this._x=(r+h)/_,this._y=(l+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,f=e._w;return this._x=i*f+o*a+s*h-r*l,this._y=s*f+o*l+r*a-i*h,this._z=r*f+o*h+i*l-s*a,this._w=o*f-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*i+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,a),p=Math.sin((1-e)*f)/h,d=Math.sin(e*f)/h;return this._w=o*p+this._w*d,this._x=i*p+this._x*d,this._y=s*p+this._y*d,this._z=r*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),f=2*(a*e-r*s),p=2*(r*i-o*e);return this.x=e+l*h+o*p-a*f,this.y=i+l*f+a*h-r*p,this.z=s+l*p+r*f-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new et,Ah=new Un,Vn=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),jr.subVectors(this.max,or),ps.subVectors(t.a,or),ms.subVectors(t.b,or),gs.subVectors(t.c,or),yi.subVectors(ms,ps),xi.subVectors(gs,ms),Bi.subVectors(ps,gs);let e=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Bi.z,Bi.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Bi.z,0,-Bi.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Bi.y,Bi.x,0];return!Ea(e,ps,ms,gs,jr)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,ps,ms,gs,jr))?!1:($r.crossVectors(yi,xi),e=[$r.x,$r.y,$r.z],Ea(e,ps,ms,gs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},jn=[new et,new et,new et,new et,new et,new et,new et,new et],Cn=new et,Zr=new Vn,ps=new et,ms=new et,gs=new et,yi=new et,xi=new et,Bi=new et,or=new et,jr=new et,$r=new et,zi=new et;function Ea(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),h=e.dot(zi),f=i.dot(zi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var Jf=new Vn,ar=new et,Aa=new et,_r=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Aa)),this.expandByPoint(ar.copy(t.center).sub(Aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new et,Ca=new et,Kr=new et,vi=new et,Pa=new et,Jr=new et,Ra=new et,yr=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ca.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Ca);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=vi.dot(this.direction),l=-vi.dot(Kr),h=vi.lengthSq(),f=Math.abs(1-o*o),p,d,_,u;if(f>0)if(p=o*l-a,d=o*a-l,u=r*f,p>=0)if(d>=-u)if(d<=u){let y=1/f;p*=y,d*=y,_=p*(p+o*d+2*a)+d*(o*p+d+2*l)+h}else d=r,p=Math.max(0,-(o*d+a)),_=-p*p+d*(d+2*l)+h;else d=-r,p=Math.max(0,-(o*d+a)),_=-p*p+d*(d+2*l)+h;else d<=-u?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),_=-p*p+d*(d+2*l)+h):d<=u?(p=0,d=Math.min(Math.max(-r,-l),r),_=d*(d+2*l)+h):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),_=-p*p+d*(d+2*l)+h);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),_=-p*p+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ca).addScaledVector(Kr,d),_}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,i,s,r){Pa.subVectors(e,t),Jr.subVectors(i,t),Ra.crossVectors(Pa,Jr);let o=this.direction.dot(Ra),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let l=a*this.direction.dot(Jr.crossVectors(vi,Jr));if(l<0)return null;let h=a*this.direction.dot(Pa.cross(vi));if(h<0||l+h>o)return null;let f=-a*vi.dot(Ra);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,o,a,l,h,f,p,d,_,u,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,f,p,d,_,u,y,g)}set(t,e,i,s,r,o,a,l,h,f,p,d,_,u,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=f,m[10]=p,m[14]=d,m[3]=_,m[7]=u,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*f,_=o*p,u=a*f,y=a*p;e[0]=l*f,e[4]=-l*p,e[8]=h,e[1]=_+u*h,e[5]=d-y*h,e[9]=-a*l,e[2]=y-d*h,e[6]=u+_*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*f,_=l*p,u=h*f,y=h*p;e[0]=d+y*a,e[4]=u*a-_,e[8]=o*h,e[1]=o*p,e[5]=o*f,e[9]=-a,e[2]=_*a-u,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*f,_=l*p,u=h*f,y=h*p;e[0]=d-y*a,e[4]=-o*p,e[8]=u+_*a,e[1]=_+u*a,e[5]=o*f,e[9]=y-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*f,_=o*p,u=a*f,y=a*p;e[0]=l*f,e[4]=u*h-_,e[8]=d*h+y,e[1]=l*p,e[5]=y*h+d,e[9]=_*h-u,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,_=o*h,u=a*l,y=a*h;e[0]=l*f,e[4]=y-d*p,e[8]=u*p+_,e[1]=p,e[5]=o*f,e[9]=-a*f,e[2]=-h*f,e[6]=_*p+u,e[10]=d-y*p}else if(t.order==="XZY"){let d=o*l,_=o*h,u=a*l,y=a*h;e[0]=l*f,e[4]=-p,e[8]=h*f,e[1]=d*p+y,e[5]=o*f,e[9]=_*p-u,e[2]=u*p-_,e[6]=a*f,e[10]=y*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qf,t,tp)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),bi.crossVectors(i,dn),bi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),bi.crossVectors(i,dn)),bi.normalize(),Qr.crossVectors(dn,bi),s[0]=bi.x,s[4]=Qr.x,s[8]=dn.x,s[1]=bi.y,s[5]=Qr.y,s[9]=dn.y,s[2]=bi.z,s[6]=Qr.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],f=i[1],p=i[5],d=i[9],_=i[13],u=i[2],y=i[6],g=i[10],m=i[14],C=i[3],b=i[7],w=i[11],R=i[15],T=s[0],A=s[4],D=s[8],z=s[12],x=s[1],S=s[5],B=s[9],I=s[13],L=s[2],c=s[6],v=s[10],F=s[14],E=s[3],U=s[7],M=s[11],H=s[15];return r[0]=o*T+a*x+l*L+h*E,r[4]=o*A+a*S+l*c+h*U,r[8]=o*D+a*B+l*v+h*M,r[12]=o*z+a*I+l*F+h*H,r[1]=f*T+p*x+d*L+_*E,r[5]=f*A+p*S+d*c+_*U,r[9]=f*D+p*B+d*v+_*M,r[13]=f*z+p*I+d*F+_*H,r[2]=u*T+y*x+g*L+m*E,r[6]=u*A+y*S+g*c+m*U,r[10]=u*D+y*B+g*v+m*M,r[14]=u*z+y*I+g*F+m*H,r[3]=C*T+b*x+w*L+R*E,r[7]=C*A+b*S+w*c+R*U,r[11]=C*D+b*B+w*v+R*M,r[15]=C*z+b*I+w*F+R*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],f=t[2],p=t[6],d=t[10],_=t[14],u=t[3],y=t[7],g=t[11],m=t[15];return u*(+r*l*p-s*h*p-r*a*d+i*h*d+s*a*_-i*l*_)+y*(+e*l*_-e*h*d+r*o*d-s*o*_+s*h*f-r*l*f)+g*(+e*h*p-e*a*_-r*o*p+i*o*_+r*a*f-i*h*f)+m*(-s*a*f-e*l*p+e*a*d+s*o*p-i*o*d+i*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],f=t[8],p=t[9],d=t[10],_=t[11],u=t[12],y=t[13],g=t[14],m=t[15],C=p*g*h-y*d*h+y*l*_-a*g*_-p*l*m+a*d*m,b=u*d*h-f*g*h-u*l*_+o*g*_+f*l*m-o*d*m,w=f*y*h-u*p*h+u*a*_-o*y*_-f*a*m+o*p*m,R=u*p*l-f*y*l-u*a*d+o*y*d+f*a*g-o*p*g,T=e*C+i*b+s*w+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=C*A,t[1]=(y*d*r-p*g*r-y*s*_+i*g*_+p*s*m-i*d*m)*A,t[2]=(a*g*r-y*l*r+y*s*h-i*g*h-a*s*m+i*l*m)*A,t[3]=(p*l*r-a*d*r-p*s*h+i*d*h+a*s*_-i*l*_)*A,t[4]=b*A,t[5]=(f*g*r-u*d*r+u*s*_-e*g*_-f*s*m+e*d*m)*A,t[6]=(u*l*r-o*g*r-u*s*h+e*g*h+o*s*m-e*l*m)*A,t[7]=(o*d*r-f*l*r+f*s*h-e*d*h-o*s*_+e*l*_)*A,t[8]=w*A,t[9]=(u*p*r-f*y*r-u*i*_+e*y*_+f*i*m-e*p*m)*A,t[10]=(o*y*r-u*a*r+u*i*h-e*y*h-o*i*m+e*a*m)*A,t[11]=(f*a*r-o*p*r-f*i*h+e*p*h+o*i*_-e*a*_)*A,t[12]=R*A,t[13]=(f*y*s-u*p*s+u*i*d-e*y*d-f*i*g+e*p*g)*A,t[14]=(u*a*s-o*y*s-u*i*l+e*y*l+o*i*g-e*a*g)*A,t[15]=(o*p*s-f*a*s+f*i*l-e*p*l-o*i*d+e*a*d)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,f=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+i,f*l-s*o,0,h*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,f=o+o,p=a+a,d=r*h,_=r*f,u=r*p,y=o*f,g=o*p,m=a*p,C=l*h,b=l*f,w=l*p,R=i.x,T=i.y,A=i.z;return s[0]=(1-(y+m))*R,s[1]=(_+w)*R,s[2]=(u-b)*R,s[3]=0,s[4]=(_-w)*T,s[5]=(1-(d+m))*T,s[6]=(g+C)*T,s[7]=0,s[8]=(u+b)*A,s[9]=(g-C)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let h=1/r,f=1/o,p=1/a;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=p,Pn.elements[9]*=p,Pn.elements[10]*=p,e.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ii){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),_,u;if(a===ii)_=-(o+r)/(o-r),u=-2*o*r/(o-r);else if(a===Eo)_=-o/(o-r),u=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=u,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ii){let l=this.elements,h=1/(e-t),f=1/(i-s),p=1/(o-r),d=(e+t)*h,_=(i+s)*f,u,y;if(a===ii)u=(o+r)*p,y=-2*p;else if(a===Eo)u=r*p,y=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=y,l[14]=-u,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_s=new et,Pn=new ve,Qf=new et(0,0,0),tp=new et(1,1,1),bi=new et,Qr=new et,dn=new et,Ch=new ve,Ph=new Un,Gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],f=s[9],p=s[2],d=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,_),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ep=0,Rh=new et,ys=new Un,Kn=new ve,to=new et,lr=new et,np=new et,ip=new Un,Ih=new et(1,0,0),Lh=new et(0,1,0),Dh=new et(0,0,1),Uh={type:"added"},sp={type:"removed"},xs={type:"childadded",child:null},Ia={type:"childremoved",child:null},sn=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Gn,i=new Un,s=new et(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new oe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?to.copy(t):to.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(lr,to,this.up):Kn.lookAt(to,lr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(Kn),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let p=l[h];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),f=o(t.images),p=o(t.shapes),d=o(t.skeletons),_=o(t.animations),u=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),_.length>0&&(i.animations=_),u.length>0&&(i.nodes=u)}return i.object=s,i;function o(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new et(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new et,Jn=new et,La=new et,Qn=new et,vs=new et,bs=new et,Nh=new et,Da=new et,Ua=new et,Na=new et,Fa=new fe,ka=new fe,Oa=new fe,qi=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Rn.subVectors(s,e),Jn.subVectors(i,e),La.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Jn),l=Rn.dot(La),h=Jn.dot(Jn),f=Jn.dot(La),p=o*h-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,_=(h*l-a*f)*d,u=(o*f-a*l)*d;return r.set(1-_-u,u,_)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Fa.setScalar(0),ka.setScalar(0),Oa.setScalar(0),Fa.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,i),Oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fa,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Oa,r.z),o}static isFrontFacing(t,e,i,s){return Rn.subVectors(i,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,i),bs.subVectors(r,i),Da.subVectors(t,i);let l=vs.dot(Da),h=bs.dot(Da);if(l<=0&&h<=0)return e.copy(i);Ua.subVectors(t,s);let f=vs.dot(Ua),p=bs.dot(Ua);if(f>=0&&p<=f)return e.copy(s);let d=l*p-f*h;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector(vs,o);Na.subVectors(t,r);let _=vs.dot(Na),u=bs.dot(Na);if(u>=0&&_<=u)return e.copy(r);let y=_*h-l*u;if(y<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(i).addScaledVector(bs,a);let g=f*u-_*p;if(g<=0&&p-f>=0&&_-u>=0)return Nh.subVectors(r,s),a=(p-f)/(p-f+(_-u)),e.copy(s).addScaledVector(Nh,a);let m=1/(g+y+d);return o=y*m,a=d*m,e.copy(i).addScaledVector(vs,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Ba(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=yc(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ba(o,r,t+1/3),this.g=Ba(o,r,t),this.b=Ba(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=Ru[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ue.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ze(qe.r*255,0,255))*65536+Math.round(Ze(qe.g*255,0,255))*256+Math.round(Ze(qe.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,f=(a+o)/2;if(a===o)l=0,h=0;else{let p=o-a;switch(h=f<=.5?p/(o+a):p/(2-o-a),o){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=vn){ue.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(eo);let i=fr(Mi.h,eo.h,e),s=fr(Mi.s,eo.s,e),r=fr(Mi.l,eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new ae;ae.NAMES=Ru;var rp=0,Ji=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Cs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Ja,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Ja&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ci=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new et,no=new te,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Es(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Es(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Es(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Es(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Es(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bh&&(t.usage=this.usage),t}};var Io=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var si=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},op=0,xn=new ve,za=new sn,Ms=new et,fn=new Vn,cr=new Vn,Oe=new et,li=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Lo:Io)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new si(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(fn.min,cr.min),fn.expandByPoint(Oe),Oe.addVectors(fn.max,cr.max),fn.expandByPoint(Oe)):(fn.expandByPoint(cr.min),fn.expandByPoint(cr.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)Oe.fromBufferAttribute(a,h),l&&(Ms.fromBufferAttribute(t,h),Oe.add(Ms)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new et,l[D]=new et;let h=new et,f=new et,p=new et,d=new te,_=new te,u=new te,y=new et,g=new et;function m(D,z,x){h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,z),p.fromBufferAttribute(i,x),d.fromBufferAttribute(r,D),_.fromBufferAttribute(r,z),u.fromBufferAttribute(r,x),f.sub(h),p.sub(h),_.sub(d),u.sub(d);let S=1/(_.x*u.y-u.x*_.y);isFinite(S)&&(y.copy(f).multiplyScalar(u.y).addScaledVector(p,-_.y).multiplyScalar(S),g.copy(p).multiplyScalar(_.x).addScaledVector(f,-u.x).multiplyScalar(S),a[D].add(y),a[z].add(y),a[x].add(y),l[D].add(g),l[z].add(g),l[x].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,z=C.length;D<z;++D){let x=C[D],S=x.start,B=x.count;for(let I=S,L=S+B;I<L;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new et,w=new et,R=new et,T=new et;function A(D){R.fromBufferAttribute(s,D),T.copy(R);let z=a[D];b.copy(z),b.sub(R.multiplyScalar(R.dot(z))).normalize(),w.crossVectors(T,z);let S=w.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,S)}for(let D=0,z=C.length;D<z;++D){let x=C[D],S=x.start,B=x.count;for(let I=S,L=S+B;I<L;I+=3)A(t.getX(I+0)),A(t.getX(I+1)),A(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,_=i.count;d<_;d++)i.setXYZ(d,0,0,0);let s=new et,r=new et,o=new et,a=new et,l=new et,h=new et,f=new et,p=new et;if(t)for(let d=0,_=t.count;d<_;d+=3){let u=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(i,u),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,g),a.add(f),l.add(f),h.add(f),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,_=e.count;d<_;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let h=a.array,f=a.itemSize,p=a.normalized,d=new h.constructor(l.length*f),_=0,u=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?_=l[y]*a.data.stride+a.offset:_=l[y]*f;for(let m=0;m<f;m++)d[u++]=h[_++]}return new Ge(d,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,p=h.length;f<p;f++){let d=h[f],_=t(d,i);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let p=0,d=h.length;p<d;p++){let _=h[p];f.push(_.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],p=r[h];for(let d=0,_=p.length;d<_;d++)f.push(p[d].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,f=o.length;h<f;h++){let p=o[h];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new ve,Hi=new yr,io=new _r,kh=new et,so=new et,ro=new et,oo=new et,Ha=new et,ao=new et,Oh=new et,lo=new et,pe=class extends sn{constructor(t=new li,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let f=a[l],p=r[l];f!==0&&(Ha.fromBufferAttribute(p,t),o?ao.addScaledVector(Ha,f):ao.addScaledVector(Ha.sub(e),f))}e.add(ao)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(io.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(io,kh)===null||Hi.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Fh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,y=d.length;u<y;u++){let g=d[u],m=o[g.materialIndex],C=Math.max(g.start,_.start),b=Math.min(a.count,Math.min(g.start+g.count,_.start+_.count));for(let w=C,R=b;w<R;w+=3){let T=a.getX(w),A=a.getX(w+1),D=a.getX(w+2);s=co(this,m,t,i,h,f,p,T,A,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,_.start),y=Math.min(a.count,_.start+_.count);for(let g=u,m=y;g<m;g+=3){let C=a.getX(g),b=a.getX(g+1),w=a.getX(g+2);s=co(this,o,t,i,h,f,p,C,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,y=d.length;u<y;u++){let g=d[u],m=o[g.materialIndex],C=Math.max(g.start,_.start),b=Math.min(l.count,Math.min(g.start+g.count,_.start+_.count));for(let w=C,R=b;w<R;w+=3){let T=w,A=w+1,D=w+2;s=co(this,m,t,i,h,f,p,T,A,D),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,_.start),y=Math.min(l.count,_.start+_.count);for(let g=u,m=y;g<m;g+=3){let C=g,b=g+1,w=g+2;s=co(this,o,t,i,h,f,p,C,b,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ap(n,t,e,i,s,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ai,a),l===null)return null;lo.copy(a),lo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(lo);return h<e.near||h>e.far?null:{distance:h,point:lo.clone(),object:n}}function co(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,so),n.getVertexPosition(l,ro),n.getVertexPosition(h,oo);let f=ap(n,t,e,i,so,ro,oo,Oh);if(f){let p=new et;qi.getBarycoord(Oh,so,ro,oo,p),s&&(f.uv=qi.getInterpolatedAttribute(s,a,l,h,p,new te)),r&&(f.uv1=qi.getInterpolatedAttribute(r,a,l,h,p,new te)),o&&(f.normal=qi.getInterpolatedAttribute(o,a,l,h,p,new et),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new et,materialIndex:0};qi.getNormal(so,ro,oo,d.normal),f.face=d,f.barycoord=p}return f}var Qi=class n extends li{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],f=[],p=[],d=0,_=0;u("z","y","x",-1,-1,i,e,t,o,r,0),u("z","y","x",1,-1,i,e,-t,o,r,1),u("x","z","y",1,1,t,i,e,s,o,2),u("x","z","y",1,-1,t,i,-e,s,o,3),u("x","y","z",1,-1,t,e,i,s,r,4),u("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new si(h,3)),this.setAttribute("normal",new si(f,3)),this.setAttribute("uv",new si(p,2));function u(y,g,m,C,b,w,R,T,A,D,z){let x=w/A,S=R/D,B=w/2,I=R/2,L=T/2,c=A+1,v=D+1,F=0,E=0,U=new et;for(let M=0;M<v;M++){let H=M*S-I;for(let j=0;j<c;j++){let Q=j*x-B;U[y]=Q*C,U[g]=H*b,U[m]=L,h.push(U.x,U.y,U.z),U[y]=0,U[g]=0,U[m]=T>0?1:-1,f.push(U.x,U.y,U.z),p.push(j/A),p.push(1-M/D),F+=1}}for(let M=0;M<D;M++)for(let H=0;H<A;H++){let j=d+H+c*M,Q=d+H+c*(M+1),X=d+(H+1)+c*(M+1),nt=d+(H+1)+c*M;l.push(j,Q,nt),l.push(Q,X,nt),E+=6}a.addGroup(_,E,z),_+=E,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=ks(n[e]);for(let s in i)t[s]=i[s]}return t}function lp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var cp={clone:ks,merge:nn},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Do=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new et,Bh=new te,zh=new te,ln=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ws=-90,Ss=1,zl=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(ws,Ss,t,e);s.layers=this.layers,this.add(s);let r=new ln(ws,Ss,t,e);r.layers=this.layers,this.add(r);let o=new ln(ws,Ss,t,e);o.layers=this.layers,this.add(o);let a=new ln(ws,Ss,t,e);a.layers=this.layers,this.add(a);let l=new ln(ws,Ss,t,e);l.layers=this.layers,this.add(l);let h=new ln(ws,Ss,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,f]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(p,d,_),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Uo=class extends pn{constructor(t,e,i,s,r,o,a,l,h,f){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,i,s,r,o,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Ti});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=Ln),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Va=new et,dp=new et,fp=new oe,In=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Va.subVectors(i,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Va),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Va).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new _r,ho=new et,xr=class{constructor(t=new In,e=new In,i=new In,s=new In,r=new In,o=new In){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],f=s[5],p=s[6],d=s[7],_=s[8],u=s[9],y=s[10],g=s[11],m=s[12],C=s[13],b=s[14],w=s[15];if(i[0].setComponents(l-r,d-h,g-_,w-m).normalize(),i[1].setComponents(l+r,d+h,g+_,w+m).normalize(),i[2].setComponents(l+o,d+f,g+u,w+C).normalize(),i[3].setComponents(l-o,d-f,g-u,w-C).normalize(),i[4].setComponents(l-a,d-p,g-y,w-b).normalize(),e===ii)i[5].setComponents(l+a,d+p,g+y,w+b).normalize();else if(e===Eo)i[5].setComponents(a,p,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function pp(n){let t=new WeakMap;function e(a,l){let h=a.array,f=a.usage,p=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,f),a.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,h){let f=l.array,p=l.updateRanges;if(n.bindBuffer(h,a),p.length===0)n.bufferSubData(h,0,f);else{p.sort((_,u)=>_.start-u.start);let d=0;for(let _=1;_<p.length;_++){let u=p[d],y=p[_];y.start<=u.start+u.count+1?u.count=Math.max(u.count,y.start+y.count-u.start):(++d,p[d]=y)}p.length=d+1;for(let _=0,u=p.length;_<u;_++){let y=p[_];n.bufferSubData(h,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Os=class n extends li{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,f=l+1,p=t/a,d=e/l,_=[],u=[],y=[],g=[];for(let m=0;m<f;m++){let C=m*d-o;for(let b=0;b<h;b++){let w=b*p-r;u.push(w,-C,0),y.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let C=0;C<a;C++){let b=C+h*m,w=C+h*(m+1),R=C+1+h*(m+1),T=C+1+h*m;_.push(b,w,T),_.push(w,R,T)}this.setIndex(_),this.setAttribute("position",new si(u,3)),this.setAttribute("normal",new si(y,3)),this.setAttribute("uv",new si(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`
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
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:yp,alphatest_fragment:xp,alphatest_pars_fragment:vp,aomap_fragment:bp,aomap_pars_fragment:Mp,batching_pars_vertex:wp,batching_vertex:Sp,begin_vertex:Tp,beginnormal_vertex:Ep,bsdfs:Ap,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Lp,clipping_planes_vertex:Dp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:kp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:Yp,envmap_fragment:qp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:jp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:am,envmap_vertex:Kp,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:dm,lights_physical_pars_fragment:fm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:vm,map_fragment:bm,map_pars_fragment:Mm,map_particle_fragment:wm,map_particle_pars_fragment:Sm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Am,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:Ym,dithering_pars_fragment:qm,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Km,shadowmap_vertex:Jm,shadowmask_pars_fragment:Qm,skinbase_vertex:tg,skinning_pars_vertex:eg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:lg,transmission_pars_fragment:cg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:dg,worldpos_vertex:fg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:_g,cube_vert:yg,cube_frag:xg,depth_vert:vg,depth_frag:bg,distanceRGBA_vert:Mg,distanceRGBA_frag:wg,equirect_vert:Sg,equirect_frag:Tg,linedashed_vert:Eg,linedashed_frag:Ag,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Rg,meshlambert_frag:Ig,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Fg,meshphong_frag:kg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Gg,shadow_vert:Wg,shadow_frag:Xg,sprite_vert:Yg,sprite_frag:qg},It={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},zn={basic:{uniforms:nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ae(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:nn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:nn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ae(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:nn([It.points,It.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:nn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:nn([It.common,It.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:nn([It.sprite,It.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:nn([It.common,It.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:nn([It.lights,It.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};zn.physical={uniforms:nn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var uo={r:0,b:0,g:0},Gi=new Gn,Zg=new ve;function jg(n,t,e,i,s,r,o){let a=new ae(0),l=r===!0?0:1,h,f,p=null,d=0,_=null;function u(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?e:t).get(b)),b}function y(C){let b=!1,w=u(C);w===null?m(a,l):w&&w.isColor&&(m(w,1),b=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(C,b){let w=u(b);w&&(w.isCubeTexture||w.mapping===Go)?(f===void 0&&(f=new pe(new Qi(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ks(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Gi.copy(b.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Gi)),f.material.toneMapped=ue.getTransfer(w.colorSpace)!==xe,(p!==w||d!==w.version||_!==n.toneMapping)&&(f.material.needsUpdate=!0,p=w,d=w.version,_=n.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new pe(new Os(2,2),new Wn({name:"BackgroundMaterial",uniforms:ks(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=ue.getTransfer(w.colorSpace)!==xe,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||d!==w.version||_!==n.toneMapping)&&(h.material.needsUpdate=!0,p=w,d=w.version,_=n.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null))}function m(C,b){C.getRGB(uo,Iu(n)),i.buffers.color.setClear(uo.r,uo.g,uo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(C,b=1){a.set(C),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,m(a,l)},render:y,addToRenderList:g}}function $g(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(x,S,B,I,L){let c=!1,v=p(I,B,S);r!==v&&(r=v,h(r.object)),c=_(x,I,B,L),c&&u(x,I,B,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(c||o)&&(o=!1,w(x,S,B,I),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function h(x){return n.bindVertexArray(x)}function f(x){return n.deleteVertexArray(x)}function p(x,S,B){let I=B.wireframe===!0,L=i[x.id];L===void 0&&(L={},i[x.id]=L);let c=L[S.id];c===void 0&&(c={},L[S.id]=c);let v=c[I];return v===void 0&&(v=d(l()),c[I]=v),v}function d(x){let S=[],B=[],I=[];for(let L=0;L<e;L++)S[L]=0,B[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:B,attributeDivisors:I,object:x,attributes:{},index:null}}function _(x,S,B,I){let L=r.attributes,c=S.attributes,v=0,F=B.getAttributes();for(let E in F)if(F[E].location>=0){let M=L[E],H=c[E];if(H===void 0&&(E==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),E==="instanceColor"&&x.instanceColor&&(H=x.instanceColor)),M===void 0||M.attribute!==H||H&&M.data!==H.data)return!0;v++}return r.attributesNum!==v||r.index!==I}function u(x,S,B,I){let L={},c=S.attributes,v=0,F=B.getAttributes();for(let E in F)if(F[E].location>=0){let M=c[E];M===void 0&&(E==="instanceMatrix"&&x.instanceMatrix&&(M=x.instanceMatrix),E==="instanceColor"&&x.instanceColor&&(M=x.instanceColor));let H={};H.attribute=M,M&&M.data&&(H.data=M.data),L[E]=H,v++}r.attributes=L,r.attributesNum=v,r.index=I}function y(){let x=r.newAttributes;for(let S=0,B=x.length;S<B;S++)x[S]=0}function g(x){m(x,0)}function m(x,S){let B=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;B[x]=1,I[x]===0&&(n.enableVertexAttribArray(x),I[x]=1),L[x]!==S&&(n.vertexAttribDivisor(x,S),L[x]=S)}function C(){let x=r.newAttributes,S=r.enabledAttributes;for(let B=0,I=S.length;B<I;B++)S[B]!==x[B]&&(n.disableVertexAttribArray(B),S[B]=0)}function b(x,S,B,I,L,c,v){v===!0?n.vertexAttribIPointer(x,S,B,L,c):n.vertexAttribPointer(x,S,B,I,L,c)}function w(x,S,B,I){y();let L=I.attributes,c=B.getAttributes(),v=S.defaultAttributeValues;for(let F in c){let E=c[F];if(E.location>=0){let U=L[F];if(U===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(U=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(U=x.instanceColor)),U!==void 0){let M=U.normalized,H=U.itemSize,j=t.get(U);if(j===void 0)continue;let Q=j.buffer,X=j.type,nt=j.bytesPerElement,lt=X===n.INT||X===n.UNSIGNED_INT||U.gpuType===uc;if(U.isInterleavedBufferAttribute){let mt=U.data,gt=mt.stride,St=U.offset;if(mt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<E.locationSize;Bt++)m(E.location+Bt,mt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<E.locationSize;Bt++)g(E.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Bt=0;Bt<E.locationSize;Bt++)b(E.location+Bt,H/E.locationSize,X,M,gt*nt,(St+H/E.locationSize*Bt)*nt,lt)}else{if(U.isInstancedBufferAttribute){for(let mt=0;mt<E.locationSize;mt++)m(E.location+mt,U.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let mt=0;mt<E.locationSize;mt++)g(E.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let mt=0;mt<E.locationSize;mt++)b(E.location+mt,H/E.locationSize,X,M,H*nt,H/E.locationSize*mt*nt,lt)}}else if(v!==void 0){let M=v[F];if(M!==void 0)switch(M.length){case 2:n.vertexAttrib2fv(E.location,M);break;case 3:n.vertexAttrib3fv(E.location,M);break;case 4:n.vertexAttrib4fv(E.location,M);break;default:n.vertexAttrib1fv(E.location,M)}}}}C()}function R(){D();for(let x in i){let S=i[x];for(let B in S){let I=S[B];for(let L in I)f(I[L].object),delete I[L];delete S[B]}delete i[x]}}function T(x){if(i[x.id]===void 0)return;let S=i[x.id];for(let B in S){let I=S[B];for(let L in I)f(I[L].object),delete I[L];delete S[B]}delete i[x.id]}function A(x){for(let S in i){let B=i[S];if(B[x.id]===void 0)continue;let I=B[x.id];for(let L in I)f(I[L].object),delete I[L];delete B[x.id]}}function D(){z(),o=!0,r!==s&&(r=s,h(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:z,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:C}}function Kg(n,t,e){let i;function s(h){i=h}function r(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function o(h,f,p){p!==0&&(n.drawArraysInstanced(i,h,f,p),e.update(f,i,p))}function a(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,p);let _=0;for(let u=0;u<p;u++)_+=f[u];e.update(_,i,1)}function l(h,f,p,d){if(p===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let u=0;u<h.length;u++)o(h[u],f[u],d[u]);else{_.multiDrawArraysInstancedWEBGL(i,h,0,f,0,d,0,p);let u=0;for(let y=0;y<p;y++)u+=f[y];for(let y=0;y<d.length;y++)e.update(u,i,d[y])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Dn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let D=A===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ri&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ni&&!D)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let p=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=u>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:p,reverseDepthBuffer:d,maxTextures:_,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:R,maxSamples:T}}function Qg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new In,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let _=p.length!==0||d||i!==0||s;return s=d,i=p.length,_},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=f(p,d,0)},this.setState=function(p,d,_){let u=p.clippingPlanes,y=p.clipIntersection,g=p.clipShadows,m=n.get(p);if(!s||u===null||u.length===0||r&&!g)r?f(null):h();else{let C=r?0:i,b=C*4,w=m.clippingState||null;l.value=w,w=f(u,d,b,_);for(let R=0;R!==b;++R)w[R]=e[R];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,d,_,u){let y=p!==null?p.length:0,g=null;if(y!==0){if(g=l.value,u!==!0||g===null){let m=_+y*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,w=_;b!==y;++b,w+=4)o.copy(p[b]).applyMatrix4(C,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function t0(n){let t=new WeakMap;function e(o,a){return a===ol?o.mapping=Ds:a===al&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ol||a===al)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Hl(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Bs=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},As=4,Hh=[.125,.215,.35,.446,.526,.582],Zi=20,Ga=new Bs,Vh=new ae,Wa=null,Xa=0,Ya=0,qa=!1,Xi=(1+Math.sqrt(5))/2,Ts=1/Xi,Gh=[new et(-Xi,Ts,0),new et(Xi,Ts,0),new et(-Ts,0,Xi),new et(Ts,0,Xi),new et(0,Xi,-Ts),new et(0,Xi,Ts),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,Xa,Ya),this._renderer.xr.enabled=qa,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Mr,format:Dn,colorSpace:Ri,depthBuffer:!1},s=Wh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e0(r)),this._blurMaterial=n0(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,i,s){let a=new ln(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Vh),f.toneMapping=Ei,f.autoClear=!1;let _=new Ci({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),u=new pe(new Qi,_),y=!1,g=t.background;g?g.isColor&&(_.color.copy(g),t.background=null,y=!0):(_.color.copy(Vh),y=!0);for(let m=0;m<6;m++){let C=m%3;C===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):C===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let b=this._cubeSize;fo(s,C*b,m>2?b:0,b,b),f.setRenderTarget(s),y&&f.render(u,a),f.render(t,a)}u.geometry.dispose(),u.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ga)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gh[(s-r-1)%Gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new pe(this._lodPlanes[s],h),d=h.uniforms,_=this._sizeLods[i]-1,u=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Zi-1),y=r/u,g=isFinite(r)?1+Math.floor(f*y):Zi;g>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zi}`);let m=[],C=0;for(let A=0;A<Zi;++A){let D=A/y,z=Math.exp(-D*D/2);m.push(z),A===0?C+=z:A<g&&(C+=2*z)}for(let A=0;A<m.length;A++)m[A]=m[A]/C;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=u,d.mipInt.value=b-i;let w=this._sizeLods[s],R=3*w*(s>b-As?s-b+As:0),T=4*(this._cubeSize-w);fo(e,R,T,3*w,2*w),l.setRenderTarget(e),l.render(p,Ga)}};function e0(n){let t=[],e=[],i=[],s=n,r=n-As+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-As?l=Hh[o-n+As-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),f=-h,p=1+h,d=[f,f,p,f,p,p,f,f,p,p,f,p],_=6,u=6,y=3,g=2,m=1,C=new Float32Array(y*u*_),b=new Float32Array(g*u*_),w=new Float32Array(m*u*_);for(let T=0;T<_;T++){let A=T%3*2/3-1,D=T>2?0:-1,z=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];C.set(z,y*u*T),b.set(d,g*u*T);let x=[T,T,T,T,T,T];w.set(x,m*u*T)}let R=new li;R.setAttribute("position",new Ge(C,y)),R.setAttribute("uv",new Ge(b,g)),R.setAttribute("faceIndex",new Ge(w,m)),t.push(R),s>As&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wh(n,t,e){let i=new ai(n,t,e);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function n0(n,t,e){let i=new Float32Array(Zi),s=new et(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Xh(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Yh(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function i0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===ol||l===al,f=l===Ds||l===Us;if(h||f){let p=t.get(a),d=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zs(n)),p=h?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let _=a.image;return h&&_&&_.height>0||f&&_&&s(_)?(e===null&&(e=new zs(n)),p=h?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let l=0,h=6;for(let f=0;f<h;f++)a[f]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function s0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function r0(n,t,e,i){let s={},r=new WeakMap;function o(p){let d=p.target;d.index!==null&&t.remove(d.index);for(let u in d.attributes)t.remove(d.attributes[u]);for(let u in d.morphAttributes){let y=d.morphAttributes[u];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(p,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(p){let d=p.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER);let _=p.morphAttributes;for(let u in _){let y=_[u];for(let g=0,m=y.length;g<m;g++)t.update(y[g],n.ARRAY_BUFFER)}}function h(p){let d=[],_=p.index,u=p.attributes.position,y=0;if(_!==null){let C=_.array;y=_.version;for(let b=0,w=C.length;b<w;b+=3){let R=C[b+0],T=C[b+1],A=C[b+2];d.push(R,T,T,A,A,R)}}else if(u!==void 0){let C=u.array;y=u.version;for(let b=0,w=C.length/3-1;b<w;b+=3){let R=b+0,T=b+1,A=b+2;d.push(R,T,T,A,A,R)}}else return;let g=new(Pu(d)?Lo:Io)(d,1);g.version=y;let m=r.get(p);m&&t.remove(m),r.set(p,g)}function f(p){let d=r.get(p);if(d){let _=p.index;_!==null&&d.version<_.version&&h(p)}else h(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:f}}function o0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,_){n.drawElements(i,_,r,d*o),e.update(_,i,1)}function h(d,_,u){u!==0&&(n.drawElementsInstanced(i,_,r,d*o,u),e.update(_,i,u))}function f(d,_,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,d,0,u);let g=0;for(let m=0;m<u;m++)g+=_[m];e.update(g,i,1)}function p(d,_,u,y){if(u===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/o,_[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(i,_,0,r,d,0,y,0,u);let m=0;for(let C=0;C<u;C++)m+=_[C];for(let C=0;C<y.length;C++)e.update(m,i,y[C])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function a0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function l0(n,t,e){let i=new WeakMap,s=new fe;function r(o,a,l){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==p){let z=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let _=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],b=0;_===!0&&(b=1),u===!0&&(b=2),y===!0&&(b=3);let w=a.attributes.position.count*b,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*R*4*p),A=new Po(T,w,R,p);A.type=ni,A.needsUpdate=!0;let D=b*4;for(let x=0;x<p;x++){let S=g[x],B=m[x],I=C[x],L=w*R*4*x;for(let c=0;c<S.count;c++){let v=c*D;_===!0&&(s.fromBufferAttribute(S,c),T[L+v+0]=s.x,T[L+v+1]=s.y,T[L+v+2]=s.z,T[L+v+3]=0),u===!0&&(s.fromBufferAttribute(B,c),T[L+v+4]=s.x,T[L+v+5]=s.y,T[L+v+6]=s.z,T[L+v+7]=0),y===!0&&(s.fromBufferAttribute(I,c),T[L+v+8]=s.x,T[L+v+9]=s.y,T[L+v+10]=s.z,T[L+v+11]=I.itemSize===4?s.w:1)}}d={count:p,texture:A,size:new te(w,R)},i.set(a,d),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let _=0;for(let y=0;y<h.length;y++)_+=h[y];let u=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",u),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function c0(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,f=l.geometry,p=t.get(l,f);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return p}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var No=class extends pn{constructor(t,e,i,s,r,o,a,l,h,f=Ps){if(f!==Ps&&f!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ps&&(i=Ki),i===void 0&&f===Fs&&(i=Ns),super(null,s,r,o,a,l,f,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Du=new pn,qh=new No(1,1),Uu=new Po,Nu=new Bl,Fu=new Uo,Zh=[],jh=[],$h=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Xo(n,t){let e=jh[t];e===void 0&&(e=new Int32Array(t),jh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function f0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function p0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Jh.set(i),n.uniformMatrix2fv(this.addr,!1,Jh),Ne(e,i)}}function m0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),Ne(e,i)}}function g0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;$h.set(i),n.uniformMatrix4fv(this.addr,!1,$h),Ne(e,i)}}function _0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function b0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function M0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function T0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qh.compareFunction=Au,r=qh):r=Du,e.setTexture2D(t||r,s)}function E0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Nu,s)}function A0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Fu,s)}function C0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Uu,s)}function P0(n){switch(n){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return y0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return b0;case 36294:return M0;case 36295:return w0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return C0}}function R0(n,t){n.uniform1fv(this.addr,t)}function I0(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function L0(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function D0(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function U0(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function N0(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F0(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k0(n,t){n.uniform1iv(this.addr,t)}function O0(n,t){n.uniform2iv(this.addr,t)}function B0(n,t){n.uniform3iv(this.addr,t)}function z0(n,t){n.uniform4iv(this.addr,t)}function H0(n,t){n.uniform1uiv(this.addr,t)}function V0(n,t){n.uniform2uiv(this.addr,t)}function G0(n,t){n.uniform3uiv(this.addr,t)}function W0(n,t){n.uniform4uiv(this.addr,t)}function X0(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Du,r[o])}function Y0(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nu,r[o])}function q0(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Fu,r[o])}function Z0(n,t,e){let i=this.cache,s=t.length,r=Xo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uu,r[o])}function j0(n){switch(n){case 5126:return R0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return k0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Z0}}var Vl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=P0(e.type)}},Gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j0(e.type)}},Wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Za=/(\w+)(\])?(\[|\.)?/g;function Qh(n,t){n.seq.push(t),n.map[t.id]=t}function $0(n,t,e){let i=n.name,s=i.length;for(Za.lastIndex=0;;){let r=Za.exec(i),o=Za.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Qh(e,h===void 0?new Vl(a,n,t):new Gl(a,n,t));break}else{let p=e.map[a];p===void 0&&(p=new Wl(a),Qh(e,p)),e=p}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function tu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K0=37297,J0=0;function Q0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function t_(n){let t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(n),i;switch(t===e?i="":t===To&&e===So?i="LinearDisplayP3ToLinearSRGB":t===So&&e===To&&(i="LinearSRGBToLinearDisplayP3"),n){case Ri:case Wo:return[i,"LinearTransferOETF"];case vn:case _c:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function eu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Q0(n.getShaderSource(t),o)}else return s}function e_(n,t){let e=t_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function n_(n,t){let e;switch(t){case uf:e="Linear";break;case df:e="Reinhard";break;case ff:e="Cineon";break;case pf:e="ACESFilmic";break;case gf:e="AgX";break;case _f:e="Neutral";break;case mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var po=new et;function i_(){ue.getLuminanceCoefficients(po);let n=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function r_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function o_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ur(n){return n!==""}function nu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function iu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(n){return n.replace(a_,c_)}var l_=new Map;function c_(n,t){let e=re[t];if(e===void 0){let i=l_.get(t);if(i!==void 0)e=re[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xl(e)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(n){return n.replace(h_,u_)}function u_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ru(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function d_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function f_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function m_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case pu:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case hf:t="ENVMAP_BLENDING_ADD";break}return t}function g_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function __(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),h=f_(e),f=p_(e),p=m_(e),d=g_(e),_=s_(e),u=r_(r),y=s.createProgram(),g,m,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ur).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(g=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?re.tonemapping_pars_fragment:"",e.toneMapping!==Ei?n_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),i_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=Xl(o),o=nu(o,e),o=iu(o,e),a=Xl(a),a=nu(a,e),a=iu(a,e),o=su(o),a=su(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=C+g+o,w=C+m+a,R=tu(s,s.VERTEX_SHADER,b),T=tu(s,s.FRAGMENT_SHADER,w);s.attachShader(y,R),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(S){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(y).trim(),I=s.getShaderInfoLog(R).trim(),L=s.getShaderInfoLog(T).trim(),c=!0,v=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(c=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,R,T);else{let F=eu(s,R,"vertex"),E=eu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+B+`
`+F+`
`+E)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||L==="")&&(v=!1);v&&(S.diagnostics={runnable:c,programLog:B,vertexShader:{log:I,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(R),s.deleteShader(T),D=new Is(s,y),z=o_(s,y)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let z;this.getAttributes=function(){return z===void 0&&A(this),z};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,K0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=T,this}var y_=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ql(t),e.set(t,i)),i}},ql=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function x_(n,t,e,i,s,r,o){let a=new Ro,l=new Yl,h=new Set,f=[],p=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,_=s.vertexTextures,u=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return h.add(x),x===0?"uv":`uv${x}`}function m(x,S,B,I,L){let c=I.fog,v=L.geometry,F=x.isMeshStandardMaterial?I.environment:null,E=(x.isMeshStandardMaterial?e:t).get(x.envMap||F),U=E&&E.mapping===Go?E.image.height:null,M=y[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let H=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,j=H!==void 0?H.length:0,Q=0;v.morphAttributes.position!==void 0&&(Q=1),v.morphAttributes.normal!==void 0&&(Q=2),v.morphAttributes.color!==void 0&&(Q=3);let X,nt,lt,mt;if(M){let Et=zn[M];X=Et.vertexShader,nt=Et.fragmentShader}else X=x.vertexShader,nt=x.fragmentShader,l.update(x),lt=l.getVertexShaderID(x),mt=l.getFragmentShaderID(x);let gt=n.getRenderTarget(),St=L.isInstancedMesh===!0,Bt=L.isBatchedMesh===!0,Ct=!!x.map,Pt=!!x.matcap,G=!!E,ie=!!x.aoMap,zt=!!x.lightMap,Dt=!!x.bumpMap,Lt=!!x.normalMap,Qt=!!x.displacementMap,Gt=!!x.emissiveMap,O=!!x.metalnessMap,P=!!x.roughnessMap,$=x.anisotropy>0,at=x.clearcoat>0,st=x.dispersion>0,it=x.iridescence>0,ft=x.sheen>0,pt=x.transmission>0,ut=$&&!!x.anisotropyMap,xt=at&&!!x.clearcoatMap,ct=at&&!!x.clearcoatNormalMap,_t=at&&!!x.clearcoatRoughnessMap,Ut=it&&!!x.iridescenceMap,Ft=it&&!!x.iridescenceThicknessMap,At=ft&&!!x.sheenColorMap,Jt=ft&&!!x.sheenRoughnessMap,qt=!!x.specularMap,Ot=!!x.specularColorMap,Y=!!x.specularIntensityMap,Tt=pt&&!!x.transmissionMap,K=pt&&!!x.thicknessMap,rt=!!x.gradientMap,dt=!!x.alphaMap,yt=x.alphaTest>0,kt=!!x.alphaHash,ee=!!x.extensions,jt=Ei;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(jt=n.toneMapping);let Mt={shaderID:M,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:nt,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:Bt,batchingColor:Bt&&L._colorsTexture!==null,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Ri,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Pt,envMap:G,envMapMode:G&&E.mapping,envMapCubeUVHeight:U,aoMap:ie,lightMap:zt,bumpMap:Dt,normalMap:Lt,displacementMap:_&&Qt,emissiveMap:Gt,normalMapObjectSpace:Lt&&x.normalMapType===bf,normalMapTangentSpace:Lt&&x.normalMapType===Eu,metalnessMap:O,roughnessMap:P,anisotropy:$,anisotropyMap:ut,clearcoat:at,clearcoatMap:xt,clearcoatNormalMap:ct,clearcoatRoughnessMap:_t,dispersion:st,iridescence:it,iridescenceMap:Ut,iridescenceThicknessMap:Ft,sheen:ft,sheenColorMap:At,sheenRoughnessMap:Jt,specularMap:qt,specularColorMap:Ot,specularIntensityMap:Y,transmission:pt,transmissionMap:Tt,thicknessMap:K,gradientMap:rt,opaque:x.transparent===!1&&x.blending===Cs&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:yt,alphaHash:kt,combine:x.combine,mapUv:Ct&&g(x.map.channel),aoMapUv:ie&&g(x.aoMap.channel),lightMapUv:zt&&g(x.lightMap.channel),bumpMapUv:Dt&&g(x.bumpMap.channel),normalMapUv:Lt&&g(x.normalMap.channel),displacementMapUv:Qt&&g(x.displacementMap.channel),emissiveMapUv:Gt&&g(x.emissiveMap.channel),metalnessMapUv:O&&g(x.metalnessMap.channel),roughnessMapUv:P&&g(x.roughnessMap.channel),anisotropyMapUv:ut&&g(x.anisotropyMap.channel),clearcoatMapUv:xt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&g(x.sheenRoughnessMap.channel),specularMapUv:qt&&g(x.specularMap.channel),specularColorMapUv:Ot&&g(x.specularColorMap.channel),specularIntensityMapUv:Y&&g(x.specularIntensityMap.channel),transmissionMapUv:Tt&&g(x.transmissionMap.channel),thicknessMapUv:K&&g(x.thicknessMap.channel),alphaMapUv:dt&&g(x.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(Lt||$),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!v.attributes.uv&&(Ct||dt),fog:!!c,useFog:x.fog===!0,fogExp2:!!c&&c.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ue.getTransfer(x.map.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ei,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Mt.vertexUv1s=h.has(1),Mt.vertexUv2s=h.has(2),Mt.vertexUv3s=h.has(3),h.clear(),Mt}function C(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)S.push(B),S.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(b(S,x),w(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function b(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function w(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),x.push(a.mask)}function R(x){let S=y[x.type],B;if(S){let I=zn[S];B=cp.clone(I.uniforms)}else B=x.uniforms;return B}function T(x,S){let B;for(let I=0,L=f.length;I<L;I++){let c=f[I];if(c.cacheKey===S){B=c,++B.usedTimes;break}}return B===void 0&&(B=new __(n,S,x,r),f.push(B)),B}function A(x){if(--x.usedTimes===0){let S=f.indexOf(x);f[S]=f[f.length-1],f.pop(),x.destroy()}}function D(x){l.remove(x)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:C,getUniforms:R,acquireProgram:T,releaseProgram:A,releaseShaderCache:D,programs:f,dispose:z}}function v_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function b_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ou(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function au(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p,d,_,u,y,g){let m=n[t];return m===void 0?(m={id:p.id,object:p,geometry:d,material:_,groupOrder:u,renderOrder:p.renderOrder,z:y,group:g},n[t]=m):(m.id=p.id,m.object=p,m.geometry=d,m.material=_,m.groupOrder=u,m.renderOrder=p.renderOrder,m.z=y,m.group=g),t++,m}function a(p,d,_,u,y,g){let m=o(p,d,_,u,y,g);_.transmission>0?i.push(m):_.transparent===!0?s.push(m):e.push(m)}function l(p,d,_,u,y,g){let m=o(p,d,_,u,y,g);_.transmission>0?i.unshift(m):_.transparent===!0?s.unshift(m):e.unshift(m)}function h(p,d){e.length>1&&e.sort(p||b_),i.length>1&&i.sort(d||ou),s.length>1&&s.sort(d||ou)}function f(){for(let p=t,d=n.length;p<d;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:h}}function M_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new au,n.set(i,[o])):s>=r.length?(o=new au,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function w_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new et,color:new ae};break;case"SpotLight":e={position:new et,direction:new et,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function S_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T_=0;function E_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A_(n){let t=new w_,e=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new et);let s=new et,r=new ve,o=new ve;function a(h){let f=0,p=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let _=0,u=0,y=0,g=0,m=0,C=0,b=0,w=0,R=0,T=0,A=0;h.sort(E_);for(let z=0,x=h.length;z<x;z++){let S=h[z],B=S.color,I=S.intensity,L=S.distance,c=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)f+=B.r*I,p+=B.g*I,d+=B.b*I;else if(S.isLightProbe){for(let v=0;v<9;v++)i.probe[v].addScaledVector(S.sh.coefficients[v],I);A++}else if(S.isDirectionalLight){let v=t.get(S);if(v.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let F=S.shadow,E=e.get(S);E.shadowIntensity=F.intensity,E.shadowBias=F.bias,E.shadowNormalBias=F.normalBias,E.shadowRadius=F.radius,E.shadowMapSize=F.mapSize,i.directionalShadow[_]=E,i.directionalShadowMap[_]=c,i.directionalShadowMatrix[_]=S.shadow.matrix,C++}i.directional[_]=v,_++}else if(S.isSpotLight){let v=t.get(S);v.position.setFromMatrixPosition(S.matrixWorld),v.color.copy(B).multiplyScalar(I),v.distance=L,v.coneCos=Math.cos(S.angle),v.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),v.decay=S.decay,i.spot[y]=v;let F=S.shadow;if(S.map&&(i.spotLightMap[R]=S.map,R++,F.updateMatrices(S),S.castShadow&&T++),i.spotLightMatrix[y]=F.matrix,S.castShadow){let E=e.get(S);E.shadowIntensity=F.intensity,E.shadowBias=F.bias,E.shadowNormalBias=F.normalBias,E.shadowRadius=F.radius,E.shadowMapSize=F.mapSize,i.spotShadow[y]=E,i.spotShadowMap[y]=c,w++}y++}else if(S.isRectAreaLight){let v=t.get(S);v.color.copy(B).multiplyScalar(I),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),i.rectArea[g]=v,g++}else if(S.isPointLight){let v=t.get(S);if(v.color.copy(S.color).multiplyScalar(S.intensity),v.distance=S.distance,v.decay=S.decay,S.castShadow){let F=S.shadow,E=e.get(S);E.shadowIntensity=F.intensity,E.shadowBias=F.bias,E.shadowNormalBias=F.normalBias,E.shadowRadius=F.radius,E.shadowMapSize=F.mapSize,E.shadowCameraNear=F.camera.near,E.shadowCameraFar=F.camera.far,i.pointShadow[u]=E,i.pointShadowMap[u]=c,i.pointShadowMatrix[u]=S.shadow.matrix,b++}i.point[u]=v,u++}else if(S.isHemisphereLight){let v=t.get(S);v.skyColor.copy(S.color).multiplyScalar(I),v.groundColor.copy(S.groundColor).multiplyScalar(I),i.hemi[m]=v,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==_||D.pointLength!==u||D.spotLength!==y||D.rectAreaLength!==g||D.hemiLength!==m||D.numDirectionalShadows!==C||D.numPointShadows!==b||D.numSpotShadows!==w||D.numSpotMaps!==R||D.numLightProbes!==A)&&(i.directional.length=_,i.spot.length=y,i.rectArea.length=g,i.point.length=u,i.hemi.length=m,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,D.directionalLength=_,D.pointLength=u,D.spotLength=y,D.rectAreaLength=g,D.hemiLength=m,D.numDirectionalShadows=C,D.numPointShadows=b,D.numSpotShadows=w,D.numSpotMaps=R,D.numLightProbes=A,i.version=T_++)}function l(h,f){let p=0,d=0,_=0,u=0,y=0,g=f.matrixWorldInverse;for(let m=0,C=h.length;m<C;m++){let b=h[m];if(b.isDirectionalLight){let w=i.directional[p];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),_++}else if(b.isRectAreaLight){let w=i.rectArea[u];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),u++}else if(b.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=i.hemi[y];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:i}}function lu(n){let t=new A_(n),e=[],i=[];function s(f){h.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lu(n),t.set(s,[a])):r>=o.length?(a=new lu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zl=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;function I_(n,t,e){let i=new xr,s=new te,r=new te,o=new fe,a=new Zl({depthPacking:vf}),l=new jl,h={},f=e.maxTextureSize,p={[Ai]:je,[je]:Ai,[ei]:ei},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:P_,fragmentShader:R_}),_=d.clone();_.defines.HORIZONTAL_PASS=1;let u=new li;u.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pe(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let m=this.type;this.render=function(T,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let z=n.getRenderTarget(),x=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ti),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=m!==ti&&this.type===ti,L=m===ti&&this.type!==ti;for(let c=0,v=T.length;c<v;c++){let F=T[c],E=F.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let U=E.getFrameExtents();if(s.multiply(U),r.copy(E.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,E.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,E.mapSize.y=r.y)),E.map===null||I===!0||L===!0){let H=this.type!==ti?{minFilter:bn,magFilter:bn}:{};E.map!==null&&E.map.dispose(),E.map=new ai(s.x,s.y,H),E.map.texture.name=F.name+".shadowMap",E.camera.updateProjectionMatrix()}n.setRenderTarget(E.map),n.clear();let M=E.getViewportCount();for(let H=0;H<M;H++){let j=E.getViewport(H);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o),E.updateMatrices(F,H),i=E.getFrustum(),w(A,D,E.camera,F,this.type)}E.isPointLightShadow!==!0&&this.type===ti&&C(E,D),E.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(z,x,S)};function C(T,A){let D=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ai(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,D,d,y,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value=T.mapSize,_.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,D,_,y,null)}function b(T,A,D,z){let x=null,S=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)x=S;else if(x=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=x.uuid,I=A.uuid,L=h[B];L===void 0&&(L={},h[B]=L);let c=L[I];c===void 0&&(c=x.clone(),L[I]=c,A.addEventListener("dispose",R)),x=c}if(x.visible=A.visible,x.wireframe=A.wireframe,z===ti?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:p[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=n.properties.get(x);B.light=D}return x}function w(T,A,D,z,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let I=t.update(T),L=T.material;if(Array.isArray(L)){let c=I.groups;for(let v=0,F=c.length;v<F;v++){let E=c[v],U=L[E.materialIndex];if(U&&U.visible){let M=b(T,U,z,x);T.onBeforeShadow(n,T,A,D,I,M,E),n.renderBufferDirect(D,null,I,M,T,E),T.onAfterShadow(n,T,A,D,I,M,E)}}}else if(L.visible){let c=b(T,L,z,x);T.onBeforeShadow(n,T,A,D,I,c,null),n.renderBufferDirect(D,null,I,c,T,null),T.onAfterShadow(n,T,A,D,I,c,null)}}let B=T.children;for(let I=0,L=B.length;I<L;I++)w(B[I],A,D,z,x)}function R(T){T.target.removeEventListener("dispose",R);for(let D in h){let z=h[D],x=T.target.uuid;x in z&&(z[x].dispose(),delete z[x])}}}var L_={[Qa]:tl,[el]:sl,[nl]:rl,[Ls]:il,[tl]:Qa,[sl]:el,[rl]:nl,[il]:Ls};function D_(n){function t(){let Y=!1,Tt=new fe,K=null,rt=new fe(0,0,0,0);return{setMask:function(dt){K!==dt&&!Y&&(n.colorMask(dt,dt,dt,dt),K=dt)},setLocked:function(dt){Y=dt},setClear:function(dt,yt,kt,ee,jt){jt===!0&&(dt*=ee,yt*=ee,kt*=ee),Tt.set(dt,yt,kt,ee),rt.equals(Tt)===!1&&(n.clearColor(dt,yt,kt,ee),rt.copy(Tt))},reset:function(){Y=!1,K=null,rt.set(-1,0,0,0)}}}function e(){let Y=!1,Tt=!1,K=null,rt=null,dt=null;return{setReversed:function(yt){Tt=yt},setTest:function(yt){yt?lt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(yt){K!==yt&&!Y&&(n.depthMask(yt),K=yt)},setFunc:function(yt){if(Tt&&(yt=L_[yt]),rt!==yt){switch(yt){case Qa:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case sl:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=yt}},setLocked:function(yt){Y=yt},setClear:function(yt){dt!==yt&&(n.clearDepth(yt),dt=yt)},reset:function(){Y=!1,K=null,rt=null,dt=null}}}function i(){let Y=!1,Tt=null,K=null,rt=null,dt=null,yt=null,kt=null,ee=null,jt=null;return{setTest:function(Mt){Y||(Mt?lt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(Mt){Tt!==Mt&&!Y&&(n.stencilMask(Mt),Tt=Mt)},setFunc:function(Mt,Et,Ee){(K!==Mt||rt!==Et||dt!==Ee)&&(n.stencilFunc(Mt,Et,Ee),K=Mt,rt=Et,dt=Ee)},setOp:function(Mt,Et,Ee){(yt!==Mt||kt!==Et||ee!==Ee)&&(n.stencilOp(Mt,Et,Ee),yt=Mt,kt=Et,ee=Ee)},setLocked:function(Mt){Y=Mt},setClear:function(Mt){jt!==Mt&&(n.clearStencil(Mt),jt=Mt)},reset:function(){Y=!1,Tt=null,K=null,rt=null,dt=null,yt=null,kt=null,ee=null,jt=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,d=[],_=null,u=!1,y=null,g=null,m=null,C=null,b=null,w=null,R=null,T=new ae(0,0,0),A=0,D=!1,z=null,x=null,S=null,B=null,I=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),c=!1,v=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(v=parseFloat(/^WebGL (\d)/.exec(F)[1]),c=v>=1):F.indexOf("OpenGL ES")!==-1&&(v=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),c=v>=2);let E=null,U={},M=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),j=new fe().fromArray(M),Q=new fe().fromArray(H);function X(Y,Tt,K,rt){let dt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(Y,yt),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<K;kt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(Tt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return yt}let nt={};nt[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(n.DEPTH_TEST),r.setFunc(Ls),zt(!1),Dt(fh),lt(n.CULL_FACE),G(Ti);function lt(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function mt(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function gt(Y,Tt){return f[Y]!==Tt?(n.bindFramebuffer(Y,Tt),f[Y]=Tt,Y===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Tt),Y===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function St(Y,Tt){let K=d,rt=!1;if(Y){K=p.get(Tt),K===void 0&&(K=[],p.set(Tt,K));let dt=Y.textures;if(K.length!==dt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,kt=dt.length;yt<kt;yt++)K[yt]=n.COLOR_ATTACHMENT0+yt;K.length=dt.length,rt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,rt=!0);rt&&n.drawBuffers(K)}function Bt(Y){return _!==Y?(n.useProgram(Y),_=Y,!0):!1}let Ct={[Yi]:n.FUNC_ADD,[Xd]:n.FUNC_SUBTRACT,[Yd]:n.FUNC_REVERSE_SUBTRACT};Ct[qd]=n.MIN,Ct[Zd]=n.MAX;let Pt={[jd]:n.ZERO,[$d]:n.ONE,[Kd]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[sf]:n.SRC_ALPHA_SATURATE,[ef]:n.DST_COLOR,[Qd]:n.DST_ALPHA,[Jd]:n.ONE_MINUS_SRC_COLOR,[Ja]:n.ONE_MINUS_SRC_ALPHA,[nf]:n.ONE_MINUS_DST_COLOR,[tf]:n.ONE_MINUS_DST_ALPHA,[rf]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[af]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function G(Y,Tt,K,rt,dt,yt,kt,ee,jt,Mt){if(Y===Ti){u===!0&&(mt(n.BLEND),u=!1);return}if(u===!1&&(lt(n.BLEND),u=!0),Y!==Wd){if(Y!==y||Mt!==D){if((g!==Yi||b!==Yi)&&(n.blendEquation(n.FUNC_ADD),g=Yi,b=Yi),Mt)switch(Y){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ph:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}m=null,C=null,w=null,R=null,T.set(0,0,0),A=0,y=Y,D=Mt}return}dt=dt||Tt,yt=yt||K,kt=kt||rt,(Tt!==g||dt!==b)&&(n.blendEquationSeparate(Ct[Tt],Ct[dt]),g=Tt,b=dt),(K!==m||rt!==C||yt!==w||kt!==R)&&(n.blendFuncSeparate(Pt[K],Pt[rt],Pt[yt],Pt[kt]),m=K,C=rt,w=yt,R=kt),(ee.equals(T)===!1||jt!==A)&&(n.blendColor(ee.r,ee.g,ee.b,jt),T.copy(ee),A=jt),y=Y,D=!1}function ie(Y,Tt){Y.side===ei?mt(n.CULL_FACE):lt(n.CULL_FACE);let K=Y.side===je;Tt&&(K=!K),zt(K),Y.blending===Cs&&Y.transparent===!1?G(Ti):G(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let rt=Y.stencilWrite;o.setTest(rt),rt&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Qt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(Y){z!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),z=Y)}function Dt(Y){Y!==Hd?(lt(n.CULL_FACE),Y!==x&&(Y===fh?n.cullFace(n.BACK):Y===Vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),x=Y}function Lt(Y){Y!==S&&(c&&n.lineWidth(Y),S=Y)}function Qt(Y,Tt,K){Y?(lt(n.POLYGON_OFFSET_FILL),(B!==Tt||I!==K)&&(n.polygonOffset(Tt,K),B=Tt,I=K)):mt(n.POLYGON_OFFSET_FILL)}function Gt(Y){Y?lt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function O(Y){Y===void 0&&(Y=n.TEXTURE0+L-1),E!==Y&&(n.activeTexture(Y),E=Y)}function P(Y,Tt,K){K===void 0&&(E===null?K=n.TEXTURE0+L-1:K=E);let rt=U[K];rt===void 0&&(rt={type:void 0,texture:void 0},U[K]=rt),(rt.type!==Y||rt.texture!==Tt)&&(E!==K&&(n.activeTexture(K),E=K),n.bindTexture(Y,Tt||nt[Y]),rt.type=Y,rt.texture=Tt)}function $(){let Y=U[E];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function it(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ft(Y){j.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function At(Y){Q.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),Q.copy(Y))}function Jt(Y,Tt){let K=l.get(Tt);K===void 0&&(K=new WeakMap,l.set(Tt,K));let rt=K.get(Y);rt===void 0&&(rt=n.getUniformBlockIndex(Tt,Y.name),K.set(Y,rt))}function qt(Y,Tt){let rt=l.get(Tt).get(Y);a.get(Tt)!==rt&&(n.uniformBlockBinding(Tt,rt,Y.__bindingPointIndex),a.set(Tt,rt))}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},E=null,U={},f={},p=new WeakMap,d=[],_=null,u=!1,y=null,g=null,m=null,C=null,b=null,w=null,R=null,T=new ae(0,0,0),A=0,D=!1,z=null,x=null,S=null,B=null,I=null,j.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:lt,disable:mt,bindFramebuffer:gt,drawBuffers:St,useProgram:Bt,setBlending:G,setMaterial:ie,setFlipSided:zt,setCullFace:Dt,setLineWidth:Lt,setPolygonOffset:Qt,setScissorTest:Gt,activeTexture:O,bindTexture:P,unbindTexture:$,compressedTexImage2D:at,compressedTexImage3D:st,texImage2D:_t,texImage3D:Ut,updateUBOMapping:Jt,uniformBlockBinding:qt,texStorage2D:xt,texStorage3D:ct,texSubImage2D:it,texSubImage3D:ft,compressedTexSubImage2D:pt,compressedTexSubImage3D:ut,scissor:Ft,viewport:At,reset:Ot}}function cu(n,t,e,i){let s=U_(i);switch(e){case xu:return n*t;case bu:return n*t;case Mu:return n*t*2;case wu:return n*t/s.components*s.byteLength;case pc:return n*t/s.components*s.byteLength;case Su:return n*t*2/s.components*s.byteLength;case mc:return n*t*2/s.components*s.byteLength;case vu:return n*t*3/s.components*s.byteLength;case Dn:return n*t*4/s.components*s.byteLength;case gc:return n*t*4/s.components*s.byteLength;case go:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yo:case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:case fl:return Math.max(n,16)*Math.max(t,8)/4;case hl:case dl:return Math.max(n,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vo:case Il:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tu:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ul:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U_(n){switch(n){case ri:case gu:return{byteLength:1,components:1};case mr:case _u:case Mr:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Ki:case uc:case ni:return{byteLength:4,components:1};case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function N_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new te,f=new WeakMap,p,d=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(O,P){return _?new OffscreenCanvas(O,P):Ao("canvas")}function y(O,P,$){let at=1,st=Gt(O);if((st.width>$||st.height>$)&&(at=$/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let it=Math.floor(at*st.width),ft=Math.floor(at*st.height);p===void 0&&(p=u(it,ft));let pt=P?u(it,ft):p;return pt.width=it,pt.height=ft,pt.getContext("2d").drawImage(O,0,0,it,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+it+"x"+ft+")."),pt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),O;return O}function g(O){return O.generateMipmaps&&O.minFilter!==bn&&O.minFilter!==Ln}function m(O){n.generateMipmap(O)}function C(O,P,$,at,st=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let it=P;if(P===n.RED&&($===n.FLOAT&&(it=n.R32F),$===n.HALF_FLOAT&&(it=n.R16F),$===n.UNSIGNED_BYTE&&(it=n.R8)),P===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.R8UI),$===n.UNSIGNED_SHORT&&(it=n.R16UI),$===n.UNSIGNED_INT&&(it=n.R32UI),$===n.BYTE&&(it=n.R8I),$===n.SHORT&&(it=n.R16I),$===n.INT&&(it=n.R32I)),P===n.RG&&($===n.FLOAT&&(it=n.RG32F),$===n.HALF_FLOAT&&(it=n.RG16F),$===n.UNSIGNED_BYTE&&(it=n.RG8)),P===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RG8UI),$===n.UNSIGNED_SHORT&&(it=n.RG16UI),$===n.UNSIGNED_INT&&(it=n.RG32UI),$===n.BYTE&&(it=n.RG8I),$===n.SHORT&&(it=n.RG16I),$===n.INT&&(it=n.RG32I)),P===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RGB8UI),$===n.UNSIGNED_SHORT&&(it=n.RGB16UI),$===n.UNSIGNED_INT&&(it=n.RGB32UI),$===n.BYTE&&(it=n.RGB8I),$===n.SHORT&&(it=n.RGB16I),$===n.INT&&(it=n.RGB32I)),P===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),$===n.UNSIGNED_INT&&(it=n.RGBA32UI),$===n.BYTE&&(it=n.RGBA8I),$===n.SHORT&&(it=n.RGBA16I),$===n.INT&&(it=n.RGBA32I)),P===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),P===n.RGBA){let ft=st?wo:ue.getTransfer(at);$===n.FLOAT&&(it=n.RGBA32F),$===n.HALF_FLOAT&&(it=n.RGBA16F),$===n.UNSIGNED_BYTE&&(it=ft===xe?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(O,P){let $;return O?P===null||P===Ki||P===Ns?$=n.DEPTH24_STENCIL8:P===ni?$=n.DEPTH32F_STENCIL8:P===mr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ki||P===Ns?$=n.DEPTH_COMPONENT24:P===ni?$=n.DEPTH_COMPONENT32F:P===mr&&($=n.DEPTH_COMPONENT16),$}function w(O,P){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==bn&&O.minFilter!==Ln?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function R(O){let P=O.target;P.removeEventListener("dispose",R),A(P),P.isVideoTexture&&f.delete(P)}function T(O){let P=O.target;P.removeEventListener("dispose",T),z(P)}function A(O){let P=i.get(O);if(P.__webglInit===void 0)return;let $=O.source,at=d.get($);if(at){let st=at[P.__cacheKey];st.usedTimes--,st.usedTimes===0&&D(O),Object.keys(at).length===0&&d.delete($)}i.remove(O)}function D(O){let P=i.get(O);n.deleteTexture(P.__webglTexture);let $=O.source,at=d.get($);delete at[P.__cacheKey],o.memory.textures--}function z(O){let P=i.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let st=0;st<P.__webglFramebuffer[at].length;st++)n.deleteFramebuffer(P.__webglFramebuffer[at][st]);else n.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)n.deleteFramebuffer(P.__webglFramebuffer[at]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let $=O.textures;for(let at=0,st=$.length;at<st;at++){let it=i.get($[at]);it.__webglTexture&&(n.deleteTexture(it.__webglTexture),o.memory.textures--),i.remove($[at])}i.remove(O)}let x=0;function S(){x=0}function B(){let O=x;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),x+=1,O}function I(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function L(O,P){let $=i.get(O);if(O.isVideoTexture&&Lt(O),O.isRenderTargetTexture===!1&&O.version>0&&$.__version!==O.version){let at=O.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q($,O,P);return}}e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+P)}function c(O,P){let $=i.get(O);if(O.version>0&&$.__version!==O.version){Q($,O,P);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+P)}function v(O,P){let $=i.get(O);if(O.version>0&&$.__version!==O.version){Q($,O,P);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+P)}function F(O,P){let $=i.get(O);if(O.version>0&&$.__version!==O.version){X($,O,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+P)}let E={[ll]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[cl]:n.MIRRORED_REPEAT},U={[bn]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[qr]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[va]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},M={[Mf]:n.NEVER,[Cf]:n.ALWAYS,[wf]:n.LESS,[Au]:n.LEQUAL,[Sf]:n.EQUAL,[Af]:n.GEQUAL,[Tf]:n.GREATER,[Ef]:n.NOTEQUAL};function H(O,P){if(P.type===ni&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Ln||P.magFilter===va||P.magFilter===qr||P.magFilter===$i||P.minFilter===Ln||P.minFilter===va||P.minFilter===qr||P.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,E[P.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,E[P.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,E[P.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,U[P.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,U[P.minFilter]),P.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,M[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===bn||P.minFilter!==qr&&P.minFilter!==$i||P.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function j(O,P){let $=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",R));let at=P.source,st=d.get(at);st===void 0&&(st={},d.set(at,st));let it=I(P);if(it!==O.__cacheKey){st[it]===void 0&&(st[it]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),st[it].usedTimes++;let ft=st[O.__cacheKey];ft!==void 0&&(st[O.__cacheKey].usedTimes--,ft.usedTimes===0&&D(P)),O.__cacheKey=it,O.__webglTexture=st[it].texture}return $}function Q(O,P,$){let at=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=n.TEXTURE_3D);let st=j(O,P),it=P.source;e.bindTexture(at,O.__webglTexture,n.TEXTURE0+$);let ft=i.get(it);if(it.version!==ft.__version||st===!0){e.activeTexture(n.TEXTURE0+$);let pt=ue.getPrimaries(ue.workingColorSpace),ut=P.colorSpace===Hn?null:ue.getPrimaries(P.colorSpace),xt=P.colorSpace===Hn||pt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ct=y(P.image,!1,s.maxTextureSize);ct=Qt(P,ct);let _t=r.convert(P.format,P.colorSpace),Ut=r.convert(P.type),Ft=C(P.internalFormat,_t,Ut,P.colorSpace,P.isVideoTexture);H(at,P);let At,Jt=P.mipmaps,qt=P.isVideoTexture!==!0,Ot=ft.__version===void 0||st===!0,Y=it.dataReady,Tt=w(P,ct);if(P.isDepthTexture)Ft=b(P.format===Fs,P.type),Ot&&(qt?e.texStorage2D(n.TEXTURE_2D,1,Ft,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ft,ct.width,ct.height,0,_t,Ut,null));else if(P.isDataTexture)if(Jt.length>0){qt&&Ot&&e.texStorage2D(n.TEXTURE_2D,Tt,Ft,Jt[0].width,Jt[0].height);for(let K=0,rt=Jt.length;K<rt;K++)At=Jt[K],qt?Y&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,_t,Ut,At.data):e.texImage2D(n.TEXTURE_2D,K,Ft,At.width,At.height,0,_t,Ut,At.data);P.generateMipmaps=!1}else qt?(Ot&&e.texStorage2D(n.TEXTURE_2D,Tt,Ft,ct.width,ct.height),Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,_t,Ut,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,ct.width,ct.height,0,_t,Ut,ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){qt&&Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ft,Jt[0].width,Jt[0].height,ct.depth);for(let K=0,rt=Jt.length;K<rt;K++)if(At=Jt[K],P.format!==Dn)if(_t!==null)if(qt){if(Y)if(P.layerUpdates.size>0){let dt=cu(At.width,At.height,P.format,P.type);for(let yt of P.layerUpdates){let kt=At.data.subarray(yt*dt/At.data.BYTES_PER_ELEMENT,(yt+1)*dt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,yt,At.width,At.height,1,_t,kt,0,0)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ct.depth,_t,At.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Ft,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ct.depth,_t,Ut,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,Ft,At.width,At.height,ct.depth,0,_t,Ut,At.data)}else{qt&&Ot&&e.texStorage2D(n.TEXTURE_2D,Tt,Ft,Jt[0].width,Jt[0].height);for(let K=0,rt=Jt.length;K<rt;K++)At=Jt[K],P.format!==Dn?_t!==null?qt?Y&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,_t,At.data):e.compressedTexImage2D(n.TEXTURE_2D,K,Ft,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?Y&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,At.width,At.height,_t,Ut,At.data):e.texImage2D(n.TEXTURE_2D,K,Ft,At.width,At.height,0,_t,Ut,At.data)}else if(P.isDataArrayTexture)if(qt){if(Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ft,ct.width,ct.height,ct.depth),Y)if(P.layerUpdates.size>0){let K=cu(ct.width,ct.height,P.format,P.type);for(let rt of P.layerUpdates){let dt=ct.data.subarray(rt*K/ct.data.BYTES_PER_ELEMENT,(rt+1)*K/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,_t,Ut,dt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,_t,Ut,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,ct.width,ct.height,ct.depth,0,_t,Ut,ct.data);else if(P.isData3DTexture)qt?(Ot&&e.texStorage3D(n.TEXTURE_3D,Tt,Ft,ct.width,ct.height,ct.depth),Y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,_t,Ut,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,ct.width,ct.height,ct.depth,0,_t,Ut,ct.data);else if(P.isFramebufferTexture){if(Ot)if(qt)e.texStorage2D(n.TEXTURE_2D,Tt,Ft,ct.width,ct.height);else{let K=ct.width,rt=ct.height;for(let dt=0;dt<Tt;dt++)e.texImage2D(n.TEXTURE_2D,dt,Ft,K,rt,0,_t,Ut,null),K>>=1,rt>>=1}}else if(Jt.length>0){if(qt&&Ot){let K=Gt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Ft,K.width,K.height)}for(let K=0,rt=Jt.length;K<rt;K++)At=Jt[K],qt?Y&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t,Ut,At):e.texImage2D(n.TEXTURE_2D,K,Ft,_t,Ut,At);P.generateMipmaps=!1}else if(qt){if(Ot){let K=Gt(ct);e.texStorage2D(n.TEXTURE_2D,Tt,Ft,K.width,K.height)}Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ut,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ft,_t,Ut,ct);g(P)&&m(at),ft.__version=it.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function X(O,P,$){if(P.image.length!==6)return;let at=j(O,P),st=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+$);let it=i.get(st);if(st.version!==it.__version||at===!0){e.activeTexture(n.TEXTURE0+$);let ft=ue.getPrimaries(ue.workingColorSpace),pt=P.colorSpace===Hn?null:ue.getPrimaries(P.colorSpace),ut=P.colorSpace===Hn||ft===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let xt=P.isCompressedTexture||P.image[0].isCompressedTexture,ct=P.image[0]&&P.image[0].isDataTexture,_t=[];for(let rt=0;rt<6;rt++)!xt&&!ct?_t[rt]=y(P.image[rt],!0,s.maxCubemapSize):_t[rt]=ct?P.image[rt].image:P.image[rt],_t[rt]=Qt(P,_t[rt]);let Ut=_t[0],Ft=r.convert(P.format,P.colorSpace),At=r.convert(P.type),Jt=C(P.internalFormat,Ft,At,P.colorSpace),qt=P.isVideoTexture!==!0,Ot=it.__version===void 0||at===!0,Y=st.dataReady,Tt=w(P,Ut);H(n.TEXTURE_CUBE_MAP,P);let K;if(xt){qt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Jt,Ut.width,Ut.height);for(let rt=0;rt<6;rt++){K=_t[rt].mipmaps;for(let dt=0;dt<K.length;dt++){let yt=K[dt];P.format!==Dn?Ft!==null?qt?Y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt,0,0,yt.width,yt.height,Ft,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt,Jt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt,0,0,yt.width,yt.height,Ft,At,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt,Jt,yt.width,yt.height,0,Ft,At,yt.data)}}}else{if(K=P.mipmaps,qt&&Ot){K.length>0&&Tt++;let rt=Gt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){qt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,_t[rt].width,_t[rt].height,Ft,At,_t[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,_t[rt].width,_t[rt].height,0,Ft,At,_t[rt].data);for(let dt=0;dt<K.length;dt++){let kt=K[dt].image[rt].image;qt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt+1,0,0,kt.width,kt.height,Ft,At,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt+1,Jt,kt.width,kt.height,0,Ft,At,kt.data)}}else{qt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ft,At,_t[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Jt,Ft,At,_t[rt]);for(let dt=0;dt<K.length;dt++){let yt=K[dt];qt?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt+1,0,0,Ft,At,yt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,dt+1,Jt,Ft,At,yt.image[rt])}}}g(P)&&m(n.TEXTURE_CUBE_MAP),it.__version=st.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function nt(O,P,$,at,st,it){let ft=r.convert($.format,$.colorSpace),pt=r.convert($.type),ut=C($.internalFormat,ft,pt,$.colorSpace);if(!i.get(P).__hasExternalTextures){let ct=Math.max(1,P.width>>it),_t=Math.max(1,P.height>>it);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,it,ut,ct,_t,P.depth,0,ft,pt,null):e.texImage2D(st,it,ut,ct,_t,0,ft,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,st,i.get($).__webglTexture,0,zt(P)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,st,i.get($).__webglTexture,it),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(O,P,$){if(n.bindRenderbuffer(n.RENDERBUFFER,O),P.depthBuffer){let at=P.depthTexture,st=at&&at.isDepthTexture?at.type:null,it=b(P.stencilBuffer,st),ft=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=zt(P);Dt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,it,P.width,P.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,it,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,it,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,O)}else{let at=P.textures;for(let st=0;st<at.length;st++){let it=at[st],ft=r.convert(it.format,it.colorSpace),pt=r.convert(it.type),ut=C(it.internalFormat,ft,pt,it.colorSpace),xt=zt(P);$&&Dt(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,ut,P.width,P.height):Dt(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,ut,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ut,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),L(P.depthTexture,0);let at=i.get(P.depthTexture).__webglTexture,st=zt(P);if(P.depthTexture.format===Ps)Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(P.depthTexture.format===Fs)Dt(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function gt(O){let P=i.get(O),$=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let at=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){let st=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),P.__depthDisposeCallback=st}P.__boundDepthTexture=at}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");mt(P.__webglFramebuffer,O)}else if($){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=n.createRenderbuffer(),lt(P.__webglDepthbuffer[at],O,!1);else{let st=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=P.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,it)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),lt(P.__webglDepthbuffer,O,!1);else{let at=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(O,P,$){let at=i.get(O);P!==void 0&&nt(at.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&gt(O)}function Bt(O){let P=O.texture,$=i.get(O),at=i.get(P);O.addEventListener("dispose",T);let st=O.textures,it=O.isWebGLCubeRenderTarget===!0,ft=st.length>1;if(ft||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=P.version,o.memory.textures++),it){$.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer[pt]=[];for(let ut=0;ut<P.mipmaps.length;ut++)$.__webglFramebuffer[pt][ut]=n.createFramebuffer()}else $.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer=[];for(let pt=0;pt<P.mipmaps.length;pt++)$.__webglFramebuffer[pt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ft)for(let pt=0,ut=st.length;pt<ut;pt++){let xt=i.get(st[pt]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&Dt(O)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pt=0;pt<st.length;pt++){let ut=st[pt];$.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[pt]);let xt=r.convert(ut.format,ut.colorSpace),ct=r.convert(ut.type),_t=C(ut.internalFormat,xt,ct,ut.colorSpace,O.isXRRenderTarget===!0),Ut=zt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,_t,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,$.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),lt($.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(it){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),H(n.TEXTURE_CUBE_MAP,P);for(let pt=0;pt<6;pt++)if(P.mipmaps&&P.mipmaps.length>0)for(let ut=0;ut<P.mipmaps.length;ut++)nt($.__webglFramebuffer[pt][ut],O,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,ut);else nt($.__webglFramebuffer[pt],O,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(P)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){for(let pt=0,ut=st.length;pt<ut;pt++){let xt=st[pt],ct=i.get(xt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),H(n.TEXTURE_2D,xt),nt($.__webglFramebuffer,O,xt,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),g(xt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,at.__webglTexture),H(pt,P),P.mipmaps&&P.mipmaps.length>0)for(let ut=0;ut<P.mipmaps.length;ut++)nt($.__webglFramebuffer[ut],O,P,n.COLOR_ATTACHMENT0,pt,ut);else nt($.__webglFramebuffer,O,P,n.COLOR_ATTACHMENT0,pt,0);g(P)&&m(pt),e.unbindTexture()}O.depthBuffer&&gt(O)}function Ct(O){let P=O.textures;for(let $=0,at=P.length;$<at;$++){let st=P[$];if(g(st)){let it=O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ft=i.get(st).__webglTexture;e.bindTexture(it,ft),m(it),e.unbindTexture()}}}let Pt=[],G=[];function ie(O){if(O.samples>0){if(Dt(O)===!1){let P=O.textures,$=O.width,at=O.height,st=n.COLOR_BUFFER_BIT,it=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(O),pt=P.length>1;if(pt)for(let ut=0;ut<P.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<P.length;ut++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let xt=i.get(P[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,$,at,0,0,$,at,st,n.NEAREST),l===!0&&(Pt.length=0,G.length=0,Pt.push(n.COLOR_ATTACHMENT0+ut),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Pt.push(it),G.push(it),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let ut=0;ut<P.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let xt=i.get(P[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let P=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function zt(O){return Math.min(s.maxSamples,O.samples)}function Dt(O){let P=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Lt(O){let P=o.render.frame;f.get(O)!==P&&(f.set(O,P),O.update())}function Qt(O,P){let $=O.colorSpace,at=O.format,st=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||$!==Ri&&$!==Hn&&(ue.getTransfer($)===xe?(at!==Dn||st!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),P}function Gt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=S,this.setTexture2D=L,this.setTexture2DArray=c,this.setTexture3D=v,this.setTextureCube=F,this.rebindTextures=St,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Dt}function F_(n,t){function e(i,s=Hn){let r,o=ue.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gu)return n.BYTE;if(i===_u)return n.SHORT;if(i===mr)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===xu)return n.ALPHA;if(i===vu)return n.RGB;if(i===Dn)return n.RGBA;if(i===bu)return n.LUMINANCE;if(i===Mu)return n.LUMINANCE_ALPHA;if(i===Ps)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===Su)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===go||i===_o||i===yo||i===xo)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===ul||i===dl||i===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pl||i===ml)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_l||i===yl||i===xl||i===vl||i===bl||i===Ml||i===wl||i===Sl||i===Tl||i===El||i===Al||i===Cl||i===Pl||i===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vo||i===Il||i===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vo)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tu||i===Dl||i===Ul||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $l=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Si=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k_={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(h,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=f.position.distanceTo(p.position),_=.02,u=.005;h.inputState.pinching&&d>_+u?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=_-u&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Wn({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,f=null,p=null,d=null,_=null,u=null,y=new Kl,g=e.getContextAttributes(),m=null,C=null,b=[],w=[],R=new te,T=null,A=new ln;A.layers.enable(1),A.viewport=new fe;let D=new ln;D.layers.enable(2),D.viewport=new fe;let z=[A,D],x=new $l;x.layers.enable(1),x.layers.enable(2);let S=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=b[X];return nt===void 0&&(nt=new pr,b[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=b[X];return nt===void 0&&(nt=new pr,b[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=b[X];return nt===void 0&&(nt=new pr,b[X]=nt),nt.getHandSpace()};function I(X){let nt=w.indexOf(X.inputSource);if(nt===-1)return;let lt=b[nt];lt!==void 0&&(lt.update(X.inputSource,X.frame,h||o),lt.dispatchEvent({type:X.type,data:X.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",c);for(let X=0;X<b.length;X++){let nt=w[X];nt!==null&&(w[X]=null,b[X].disconnect(nt))}S=null,B=null,y.reset(),t.setRenderTarget(m),_=null,d=null,p=null,s=null,C=null,Q.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return d!==null?d:_},this.getBinding=function(){return p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",c),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new ai(_.framebufferWidth,_.framebufferHeight,{format:Dn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,lt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Fs:Ps,lt=g.stencil?Ns:Ki);let gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};p=new XRWebGLBinding(s,e),d=p.createProjectionLayer(gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new ai(d.textureWidth,d.textureHeight,{format:Dn,type:ri,depthTexture:new No(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function c(X){for(let nt=0;nt<X.removed.length;nt++){let lt=X.removed[nt],mt=w.indexOf(lt);mt>=0&&(w[mt]=null,b[mt].disconnect(lt))}for(let nt=0;nt<X.added.length;nt++){let lt=X.added[nt],mt=w.indexOf(lt);if(mt===-1){for(let St=0;St<b.length;St++)if(St>=w.length){w.push(lt),mt=St;break}else if(w[St]===null){w[St]=lt,mt=St;break}if(mt===-1)break}let gt=b[mt];gt&&gt.connect(lt)}}let v=new et,F=new et;function E(X,nt,lt){v.setFromMatrixPosition(nt.matrixWorld),F.setFromMatrixPosition(lt.matrixWorld);let mt=v.distanceTo(F),gt=nt.projectionMatrix.elements,St=lt.projectionMatrix.elements,Bt=gt[14]/(gt[10]-1),Ct=gt[14]/(gt[10]+1),Pt=(gt[9]+1)/gt[5],G=(gt[9]-1)/gt[5],ie=(gt[8]-1)/gt[0],zt=(St[8]+1)/St[0],Dt=Bt*ie,Lt=Bt*zt,Qt=mt/(-ie+zt),Gt=Qt*-ie;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Gt),X.translateZ(Qt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),gt[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let O=Bt+Qt,P=Ct+Qt,$=Dt-Gt,at=Lt+(mt-Gt),st=Pt*Ct/P*O,it=G*Ct/P*O;X.projectionMatrix.makePerspective($,at,st,it,O,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function U(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,lt=X.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(lt=y.depthFar)),x.near=D.near=A.near=nt,x.far=D.far=A.far=lt,(S!==x.near||B!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,B=x.far);let mt=X.parent,gt=x.cameras;U(x,mt);for(let St=0;St<gt.length;St++)U(gt[St],mt);gt.length===2?E(x,A,D):x.projectionMatrix.copy(A.projectionMatrix),M(X,x,mt)};function M(X,nt,lt){lt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&_===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let H=null;function j(X,nt){if(f=nt.getViewerPose(h||o),u=nt,f!==null){let lt=f.views;_!==null&&(t.setRenderTargetFramebuffer(C,_.framebuffer),t.setRenderTarget(C));let mt=!1;lt.length!==x.cameras.length&&(x.cameras.length=0,mt=!0);for(let St=0;St<lt.length;St++){let Bt=lt[St],Ct=null;if(_!==null)Ct=_.getViewport(Bt);else{let G=p.getViewSubImage(d,Bt);Ct=G.viewport,St===0&&(t.setRenderTargetTextures(C,G.colorTexture,d.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(C))}let Pt=z[St];Pt===void 0&&(Pt=new ln,Pt.layers.enable(St),Pt.viewport=new fe,z[St]=Pt),Pt.matrix.fromArray(Bt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Bt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),St===0&&(x.matrix.copy(Pt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),mt===!0&&x.cameras.push(Pt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let St=p.getDepthInformation(lt[0]);St&&St.isValid&&St.texture&&y.init(t,St,s.renderState)}}for(let lt=0;lt<b.length;lt++){let mt=w[lt],gt=b[lt];mt!==null&&gt!==void 0&&gt.update(mt,nt,h||o)}H&&H(X,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),u=null}let Q=new Lu;Q.setAnimationLoop(j),this.setAnimationLoop=function(X){H=X},this.dispose=function(){}}},Wi=new Gn,z_=new ve;function H_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Iu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,C,b,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&_(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,C,b):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let C=t.get(m),b=C.envMap,w=C.envMapRotation;b&&(g.envMap.value=b,Wi.copy(w),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(Wi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,C,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*C,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function _(g,m,C){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let C=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,b){let w=b.program;i.uniformBlockBinding(C,w)}function h(C,b){let w=s[C.id];w===void 0&&(u(C),w=f(C),s[C.id]=w,C.addEventListener("dispose",g));let R=b.program;i.updateUBOMapping(C,R);let T=t.render.frame;r[C.id]!==T&&(d(C),r[C.id]=T)}function f(C){let b=p();C.__bindingPointIndex=b;let w=n.createBuffer(),R=C.__size,T=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function p(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let b=s[C.id],w=C.uniforms,R=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,A=w.length;T<A;T++){let D=Array.isArray(w[T])?w[T]:[w[T]];for(let z=0,x=D.length;z<x;z++){let S=D[z];if(_(S,T,z,R)===!0){let B=S.__offset,I=Array.isArray(S.value)?S.value:[S.value],L=0;for(let c=0;c<I.length;c++){let v=I[c],F=y(v);typeof v=="number"||typeof v=="boolean"?(S.__data[0]=v,n.bufferSubData(n.UNIFORM_BUFFER,B+L,S.__data)):v.isMatrix3?(S.__data[0]=v.elements[0],S.__data[1]=v.elements[1],S.__data[2]=v.elements[2],S.__data[3]=0,S.__data[4]=v.elements[3],S.__data[5]=v.elements[4],S.__data[6]=v.elements[5],S.__data[7]=0,S.__data[8]=v.elements[6],S.__data[9]=v.elements[7],S.__data[10]=v.elements[8],S.__data[11]=0):(v.toArray(S.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(C,b,w,R){let T=C.value,A=b+"_"+w;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{let D=R[A];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return R[A]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function u(C){let b=C.uniforms,w=0,R=16;for(let A=0,D=b.length;A<D;A++){let z=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,S=z.length;x<S;x++){let B=z[x],I=Array.isArray(B.value)?B.value:[B.value];for(let L=0,c=I.length;L<c;L++){let v=I[L],F=y(v),E=w%R,U=E%F.boundary,M=E+U;w+=U,M!==0&&R-M<F.storage&&(w+=R-M),B.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=w,w+=F.storage}}}let T=w%R;return T>0&&(w+=R-T),C.__size=w,C.__cache={},this}function y(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function g(C){let b=C.target;b.removeEventListener("dispose",g);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Fo=class{constructor(t={}){let{canvas:e=Xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),u=new Int32Array(4),y=null,g=null,m=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=Ei,this.toneMappingExposure=1;let b=this,w=!1,R=0,T=0,A=null,D=-1,z=null,x=new fe,S=new fe,B=null,I=new ae(0),L=0,c=e.width,v=e.height,F=1,E=null,U=null,M=new fe(0,0,c,v),H=new fe(0,0,c,v),j=!1,Q=new xr,X=!1,nt=!1,lt=new ve,mt=new ve,gt=new et,St=new fe,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Pt(){return A===null?F:1}let G=i;function ie(k,q){return e.getContext(k,q)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){let q="webgl2";if(G=ie(q,k),G===null)throw ie(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let zt,Dt,Lt,Qt,Gt,O,P,$,at,st,it,ft,pt,ut,xt,ct,_t,Ut,Ft,At,Jt,qt,Ot,Y;function Tt(){zt=new s0(G),zt.init(),qt=new F_(G,zt),Dt=new Jg(G,zt,t,qt),Lt=new D_(G),Dt.reverseDepthBuffer&&Lt.buffers.depth.setReversed(!0),Qt=new a0(G),Gt=new v_,O=new N_(G,zt,Lt,Gt,Dt,qt,Qt),P=new t0(b),$=new i0(b),at=new pp(G),Ot=new $g(G,at),st=new r0(G,at,Qt,Ot),it=new c0(G,st,at,Qt),Ft=new l0(G,Dt,O),ct=new Qg(Gt),ft=new x_(b,P,$,zt,Dt,Ot,ct),pt=new H_(b,Gt),ut=new M_,xt=new C_(zt),Ut=new jg(b,P,$,Lt,it,d,l),_t=new I_(b,it,Dt),Y=new V_(G,Qt,Dt,Lt),At=new Kg(G,zt,Qt),Jt=new o0(G,zt,Qt),Qt.programs=ft.programs,b.capabilities=Dt,b.extensions=zt,b.properties=Gt,b.renderLists=ut,b.shadowMap=_t,b.state=Lt,b.info=Qt}Tt();let K=new Jl(b,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let k=zt.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=zt.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(k){k!==void 0&&(F=k,this.setSize(c,v,!1))},this.getSize=function(k){return k.set(c,v)},this.setSize=function(k,q,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}c=k,v=q,e.width=Math.floor(k*F),e.height=Math.floor(q*F),Z===!0&&(e.style.width=k+"px",e.style.height=q+"px"),this.setViewport(0,0,k,q)},this.getDrawingBufferSize=function(k){return k.set(c*F,v*F).floor()},this.setDrawingBufferSize=function(k,q,Z){c=k,v=q,F=Z,e.width=Math.floor(k*Z),e.height=Math.floor(q*Z),this.setViewport(0,0,k,q)},this.getCurrentViewport=function(k){return k.copy(x)},this.getViewport=function(k){return k.copy(M)},this.setViewport=function(k,q,Z,ot){k.isVector4?M.set(k.x,k.y,k.z,k.w):M.set(k,q,Z,ot),Lt.viewport(x.copy(M).multiplyScalar(F).round())},this.getScissor=function(k){return k.copy(H)},this.setScissor=function(k,q,Z,ot){k.isVector4?H.set(k.x,k.y,k.z,k.w):H.set(k,q,Z,ot),Lt.scissor(S.copy(H).multiplyScalar(F).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(k){Lt.setScissorTest(j=k)},this.setOpaqueSort=function(k){E=k},this.setTransparentSort=function(k){U=k},this.getClearColor=function(k){return k.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(k=!0,q=!0,Z=!0){let ot=0;if(k){let J=!1;if(A!==null){let wt=A.texture.format;J=wt===gc||wt===mc||wt===pc}if(J){let wt=A.texture.type,Nt=wt===ri||wt===Ki||wt===mr||wt===Ns||wt===dc||wt===fc,Ht=Ut.getClearColor(),Wt=Ut.getClearAlpha(),$t=Ht.r,Kt=Ht.g,Yt=Ht.b;Nt?(_[0]=$t,_[1]=Kt,_[2]=Yt,_[3]=Wt,G.clearBufferuiv(G.COLOR,0,_)):(u[0]=$t,u[1]=Kt,u[2]=Yt,u[3]=Wt,G.clearBufferiv(G.COLOR,0,u))}else ot|=G.COLOR_BUFFER_BIT}q&&(ot|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Z&&(ot|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ut.dispose(),xt.dispose(),Gt.dispose(),P.dispose(),$.dispose(),it.dispose(),Ot.dispose(),Y.dispose(),ft.dispose(),K.dispose(),K.removeEventListener("sessionstart",$e),K.removeEventListener("sessionend",hn),We.stop()};function rt(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let k=Qt.autoReset,q=_t.enabled,Z=_t.autoUpdate,ot=_t.needsUpdate,J=_t.type;Tt(),Qt.autoReset=k,_t.enabled=q,_t.autoUpdate=Z,_t.needsUpdate=ot,_t.type=J}function yt(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function kt(k){let q=k.target;q.removeEventListener("dispose",kt),ee(q)}function ee(k){jt(k),Gt.remove(k)}function jt(k){let q=Gt.get(k).programs;q!==void 0&&(q.forEach(function(Z){ft.releaseProgram(Z)}),k.isShaderMaterial&&ft.releaseShaderCache(k))}this.renderBufferDirect=function(k,q,Z,ot,J,wt){q===null&&(q=Bt);let Nt=J.isMesh&&J.matrixWorld.determinant()<0,Ht=$o(k,q,Z,ot,J);Lt.setMaterial(ot,Nt);let Wt=Z.index,$t=1;if(ot.wireframe===!0){if(Wt=st.getWireframeAttribute(Z),Wt===void 0)return;$t=2}let Kt=Z.drawRange,Yt=Z.attributes.position,he=Kt.start*$t,ge=(Kt.start+Kt.count)*$t;wt!==null&&(he=Math.max(he,wt.start*$t),ge=Math.min(ge,(wt.start+wt.count)*$t)),Wt!==null?(he=Math.max(he,0),ge=Math.min(ge,Wt.count)):Yt!=null&&(he=Math.max(he,0),ge=Math.min(ge,Yt.count));let be=ge-he;if(be<0||be===1/0)return;Ot.setup(J,ot,Ht,Z,Wt);let Be,se=At;if(Wt!==null&&(Be=at.get(Wt),se=Jt,se.setIndex(Be)),J.isMesh)ot.wireframe===!0?(Lt.setLineWidth(ot.wireframeLinewidth*Pt()),se.setMode(G.LINES)):se.setMode(G.TRIANGLES);else if(J.isLine){let Vt=ot.linewidth;Vt===void 0&&(Vt=1),Lt.setLineWidth(Vt*Pt()),J.isLineSegments?se.setMode(G.LINES):J.isLineLoop?se.setMode(G.LINE_LOOP):se.setMode(G.LINE_STRIP)}else J.isPoints?se.setMode(G.POINTS):J.isSprite&&se.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)se.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))se.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Vt=J._multiDrawStarts,Pe=J._multiDrawCounts,le=J._multiDrawCount,ze=Wt?at.get(Wt).bytesPerElement:1,ci=Gt.get(ot).currentProgram.getUniforms();for(let ke=0;ke<le;ke++)ci.setValue(G,"_gl_DrawID",ke),se.render(Vt[ke]/ze,Pe[ke])}else if(J.isInstancedMesh)se.renderInstances(he,be,J.count);else if(Z.isInstancedBufferGeometry){let Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,Vt);se.renderInstances(he,be,Pe)}else se.render(he,be)};function Mt(k,q,Z){k.transparent===!0&&k.side===ei&&k.forceSinglePass===!1?(k.side=je,k.needsUpdate=!0,as(k,q,Z),k.side=Ai,k.needsUpdate=!0,as(k,q,Z),k.side=ei):as(k,q,Z)}this.compile=function(k,q,Z=null){Z===null&&(Z=k),g=xt.get(Z),g.init(q),C.push(g),Z.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),k!==Z&&k.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))}),g.setupLights();let ot=new Set;return k.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let wt=J.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){let Ht=wt[Nt];Mt(Ht,Z,J),ot.add(Ht)}else Mt(wt,Z,J),ot.add(wt)}),C.pop(),g=null,ot},this.compileAsync=function(k,q,Z=null){let ot=this.compile(k,q,Z);return new Promise(J=>{function wt(){if(ot.forEach(function(Nt){Gt.get(Nt).currentProgram.isReady()&&ot.delete(Nt)}),ot.size===0){J(k);return}setTimeout(wt,10)}zt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Et=null;function Ee(k){Et&&Et(k)}function $e(){We.stop()}function hn(){We.start()}let We=new Lu;We.setAnimationLoop(Ee),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(k){Et=k,K.setAnimationLoop(k),k===null?We.stop():We.start()},K.addEventListener("sessionstart",$e),K.addEventListener("sessionend",hn),this.render=function(k,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(q),q=K.getCamera()),k.isScene===!0&&k.onBeforeRender(b,k,q,A),g=xt.get(k,C.length),g.init(q),C.push(g),mt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Q.setFromProjectionMatrix(mt),nt=this.localClippingEnabled,X=ct.init(this.clippingPlanes,nt),y=ut.get(k,m.length),y.init(),m.push(y),K.enabled===!0&&K.isPresenting===!0){let wt=b.xr.getDepthSensingMesh();wt!==null&&Ii(wt,q,-1/0,b.sortObjects)}Ii(k,q,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(E,U),Ct=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ct&&Ut.addToRenderList(y,k),this.info.render.frame++,X===!0&&ct.beginShadows();let Z=g.state.shadowsArray;_t.render(Z,k,q),X===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=y.opaque,J=y.transmissive;if(g.setupLights(),q.isArrayCamera){let wt=q.cameras;if(J.length>0)for(let Nt=0,Ht=wt.length;Nt<Ht;Nt++){let Wt=wt[Nt];Li(ot,J,k,Wt)}Ct&&Ut.render(k);for(let Nt=0,Ht=wt.length;Nt<Ht;Nt++){let Wt=wt[Nt];wn(y,k,Wt,Wt.viewport)}}else J.length>0&&Li(ot,J,k,q),Ct&&Ut.render(k),wn(y,k,q);A!==null&&(O.updateMultisampleRenderTarget(A),O.updateRenderTargetMipmap(A)),k.isScene===!0&&k.onAfterRender(b,k,q),Ot.resetDefaultState(),D=-1,z=null,C.pop(),C.length>0?(g=C[C.length-1],X===!0&&ct.setGlobalState(b.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Ii(k,q,Z,ot){if(k.visible===!1)return;if(k.layers.test(q.layers)){if(k.isGroup)Z=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(q);else if(k.isLight)g.pushLight(k),k.castShadow&&g.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||Q.intersectsSprite(k)){ot&&St.setFromMatrixPosition(k.matrixWorld).applyMatrix4(mt);let Nt=it.update(k),Ht=k.material;Ht.visible&&y.push(k,Nt,Ht,Z,St.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||Q.intersectsObject(k))){let Nt=it.update(k),Ht=k.material;if(ot&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),St.copy(k.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),St.copy(Nt.boundingSphere.center)),St.applyMatrix4(k.matrixWorld).applyMatrix4(mt)),Array.isArray(Ht)){let Wt=Nt.groups;for(let $t=0,Kt=Wt.length;$t<Kt;$t++){let Yt=Wt[$t],he=Ht[Yt.materialIndex];he&&he.visible&&y.push(k,Nt,he,Z,St.z,Yt)}}else Ht.visible&&y.push(k,Nt,Ht,Z,St.z,null)}}let wt=k.children;for(let Nt=0,Ht=wt.length;Nt<Ht;Nt++)Ii(wt[Nt],q,Z,ot)}function wn(k,q,Z,ot){let J=k.opaque,wt=k.transmissive,Nt=k.transparent;g.setupLightsView(Z),X===!0&&ct.setGlobalState(b.clippingPlanes,Z),ot&&Lt.viewport(x.copy(ot)),J.length>0&&os(J,q,Z),wt.length>0&&os(wt,q,Z),Nt.length>0&&os(Nt,q,Z),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Li(k,q,Z,ot){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ot.id]===void 0&&(g.state.transmissionRenderTarget[ot.id]=new ai(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Mr:ri,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let wt=g.state.transmissionRenderTarget[ot.id],Nt=ot.viewport||x;wt.setSize(Nt.z,Nt.w);let Ht=b.getRenderTarget();b.setRenderTarget(wt),b.getClearColor(I),L=b.getClearAlpha(),L<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&Ut.render(Z);let Wt=b.toneMapping;b.toneMapping=Ei;let $t=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),g.setupLightsView(ot),X===!0&&ct.setGlobalState(b.clippingPlanes,ot),os(k,Z,ot),O.updateMultisampleRenderTarget(wt),O.updateRenderTargetMipmap(wt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Yt=0,he=q.length;Yt<he;Yt++){let ge=q[Yt],be=ge.object,Be=ge.geometry,se=ge.material,Vt=ge.group;if(se.side===ei&&be.layers.test(ot.layers)){let Pe=se.side;se.side=je,se.needsUpdate=!0,Ys(be,Z,ot,Be,se,Vt),se.side=Pe,se.needsUpdate=!0,Kt=!0}}Kt===!0&&(O.updateMultisampleRenderTarget(wt),O.updateRenderTargetMipmap(wt))}b.setRenderTarget(Ht),b.setClearColor(I,L),$t!==void 0&&(ot.viewport=$t),b.toneMapping=Wt}function os(k,q,Z){let ot=q.isScene===!0?q.overrideMaterial:null;for(let J=0,wt=k.length;J<wt;J++){let Nt=k[J],Ht=Nt.object,Wt=Nt.geometry,$t=ot===null?Nt.material:ot,Kt=Nt.group;Ht.layers.test(Z.layers)&&Ys(Ht,q,Z,Wt,$t,Kt)}}function Ys(k,q,Z,ot,J,wt){k.onBeforeRender(b,q,Z,ot,J,wt),k.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),J.onBeforeRender(b,q,Z,ot,k,wt),J.transparent===!0&&J.side===ei&&J.forceSinglePass===!1?(J.side=je,J.needsUpdate=!0,b.renderBufferDirect(Z,q,ot,J,k,wt),J.side=Ai,J.needsUpdate=!0,b.renderBufferDirect(Z,q,ot,J,k,wt),J.side=ei):b.renderBufferDirect(Z,q,ot,J,k,wt),k.onAfterRender(b,q,Z,ot,J,wt)}function as(k,q,Z){q.isScene!==!0&&(q=Bt);let ot=Gt.get(k),J=g.state.lights,wt=g.state.shadowsArray,Nt=J.state.version,Ht=ft.getParameters(k,J.state,wt,q,Z),Wt=ft.getProgramCacheKey(Ht),$t=ot.programs;ot.environment=k.isMeshStandardMaterial?q.environment:null,ot.fog=q.fog,ot.envMap=(k.isMeshStandardMaterial?$:P).get(k.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&k.envMap===null?q.environmentRotation:k.envMapRotation,$t===void 0&&(k.addEventListener("dispose",kt),$t=new Map,ot.programs=$t);let Kt=$t.get(Wt);if(Kt!==void 0){if(ot.currentProgram===Kt&&ot.lightsStateVersion===Nt)return Di(k,Ht),Kt}else Ht.uniforms=ft.getUniforms(k),k.onBeforeCompile(Ht,b),Kt=ft.acquireProgram(Ht,Wt),$t.set(Wt,Kt),ot.uniforms=Ht.uniforms;let Yt=ot.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Yt.clippingPlanes=ct.uniform),Di(k,Ht),ot.needsLights=Tr(k),ot.lightsStateVersion=Nt,ot.needsLights&&(Yt.ambientLightColor.value=J.state.ambient,Yt.lightProbe.value=J.state.probe,Yt.directionalLights.value=J.state.directional,Yt.directionalLightShadows.value=J.state.directionalShadow,Yt.spotLights.value=J.state.spot,Yt.spotLightShadows.value=J.state.spotShadow,Yt.rectAreaLights.value=J.state.rectArea,Yt.ltc_1.value=J.state.rectAreaLTC1,Yt.ltc_2.value=J.state.rectAreaLTC2,Yt.pointLights.value=J.state.point,Yt.pointLightShadows.value=J.state.pointShadow,Yt.hemisphereLights.value=J.state.hemi,Yt.directionalShadowMap.value=J.state.directionalShadowMap,Yt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Yt.spotShadowMap.value=J.state.spotShadowMap,Yt.spotLightMatrix.value=J.state.spotLightMatrix,Yt.spotLightMap.value=J.state.spotLightMap,Yt.pointShadowMap.value=J.state.pointShadowMap,Yt.pointShadowMatrix.value=J.state.pointShadowMatrix),ot.currentProgram=Kt,ot.uniformsList=null,Kt}function Sr(k){if(k.uniformsList===null){let q=k.currentProgram.getUniforms();k.uniformsList=Is.seqWithValue(q.seq,k.uniforms)}return k.uniformsList}function Di(k,q){let Z=Gt.get(k);Z.outputColorSpace=q.outputColorSpace,Z.batching=q.batching,Z.batchingColor=q.batchingColor,Z.instancing=q.instancing,Z.instancingColor=q.instancingColor,Z.instancingMorph=q.instancingMorph,Z.skinning=q.skinning,Z.morphTargets=q.morphTargets,Z.morphNormals=q.morphNormals,Z.morphColors=q.morphColors,Z.morphTargetsCount=q.morphTargetsCount,Z.numClippingPlanes=q.numClippingPlanes,Z.numIntersection=q.numClipIntersection,Z.vertexAlphas=q.vertexAlphas,Z.vertexTangents=q.vertexTangents,Z.toneMapping=q.toneMapping}function $o(k,q,Z,ot,J){q.isScene!==!0&&(q=Bt),O.resetTextureUnits();let wt=q.fog,Nt=ot.isMeshStandardMaterial?q.environment:null,Ht=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ri,Wt=(ot.isMeshStandardMaterial?$:P).get(ot.envMap||Nt),$t=ot.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Kt=!!Z.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Yt=!!Z.morphAttributes.position,he=!!Z.morphAttributes.normal,ge=!!Z.morphAttributes.color,be=Ei;ot.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(be=b.toneMapping);let Be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,se=Be!==void 0?Be.length:0,Vt=Gt.get(ot),Pe=g.state.lights;if(X===!0&&(nt===!0||k!==z)){let rn=k===z&&ot.id===D;ct.setState(ot,k,rn)}let le=!1;ot.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Pe.state.version||Vt.outputColorSpace!==Ht||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==Wt||ot.fog===!0&&Vt.fog!==wt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ct.numPlanes||Vt.numIntersection!==ct.numIntersection)||Vt.vertexAlphas!==$t||Vt.vertexTangents!==Kt||Vt.morphTargets!==Yt||Vt.morphNormals!==he||Vt.morphColors!==ge||Vt.toneMapping!==be||Vt.morphTargetsCount!==se)&&(le=!0):(le=!0,Vt.__version=ot.version);let ze=Vt.currentProgram;le===!0&&(ze=as(ot,q,J));let ci=!1,ke=!1,Sn=!1,ce=ze.getUniforms(),mn=Vt.uniforms;if(Lt.useProgram(ze.program)&&(ci=!0,ke=!0,Sn=!0),ot.id!==D&&(D=ot.id,ke=!0),ci||z!==k){Dt.reverseDepthBuffer?(lt.copy(k.projectionMatrix),qf(lt),Zf(lt),ce.setValue(G,"projectionMatrix",lt)):ce.setValue(G,"projectionMatrix",k.projectionMatrix),ce.setValue(G,"viewMatrix",k.matrixWorldInverse);let rn=ce.map.cameraPosition;rn!==void 0&&rn.setValue(G,gt.setFromMatrixPosition(k.matrixWorld)),Dt.logarithmicDepthBuffer&&ce.setValue(G,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ce.setValue(G,"isOrthographic",k.isOrthographicCamera===!0),z!==k&&(z=k,ke=!0,Sn=!0)}if(J.isSkinnedMesh){ce.setOptional(G,J,"bindMatrix"),ce.setOptional(G,J,"bindMatrixInverse");let rn=J.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),ce.setValue(G,"boneTexture",rn.boneTexture,O))}J.isBatchedMesh&&(ce.setOptional(G,J,"batchingTexture"),ce.setValue(G,"batchingTexture",J._matricesTexture,O),ce.setOptional(G,J,"batchingIdTexture"),ce.setValue(G,"batchingIdTexture",J._indirectTexture,O),ce.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&ce.setValue(G,"batchingColorTexture",J._colorsTexture,O));let hi=Z.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&Ft.update(J,Z,ze),(ke||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,ce.setValue(G,"receiveShadow",J.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(mn.envMap.value=Wt,mn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&q.environment!==null&&(mn.envMapIntensity.value=q.environmentIntensity),ke&&(ce.setValue(G,"toneMappingExposure",b.toneMappingExposure),Vt.needsLights&&Ko(mn,Sn),wt&&ot.fog===!0&&pt.refreshFogUniforms(mn,wt),pt.refreshMaterialUniforms(mn,ot,F,v,g.state.transmissionRenderTarget[k.id]),Is.upload(G,Sr(Vt),mn,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Is.upload(G,Sr(Vt),mn,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ce.setValue(G,"center",J.center),ce.setValue(G,"modelViewMatrix",J.modelViewMatrix),ce.setValue(G,"normalMatrix",J.normalMatrix),ce.setValue(G,"modelMatrix",J.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let rn=ot.uniformsGroups;for(let Xn=0,Er=rn.length;Xn<Er;Xn++){let _e=rn[Xn];Y.update(_e,ze),Y.bind(_e,ze)}}return ze}function Ko(k,q){k.ambientLightColor.needsUpdate=q,k.lightProbe.needsUpdate=q,k.directionalLights.needsUpdate=q,k.directionalLightShadows.needsUpdate=q,k.pointLights.needsUpdate=q,k.pointLightShadows.needsUpdate=q,k.spotLights.needsUpdate=q,k.spotLightShadows.needsUpdate=q,k.rectAreaLights.needsUpdate=q,k.hemisphereLights.needsUpdate=q}function Tr(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(k,q,Z){Gt.get(k.texture).__webglTexture=q,Gt.get(k.depthTexture).__webglTexture=Z;let ot=Gt.get(k);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=Z===void 0,ot.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,q){let Z=Gt.get(k);Z.__webglFramebuffer=q,Z.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(k,q=0,Z=0){A=k,R=q,T=Z;let ot=!0,J=null,wt=!1,Nt=!1;if(k){let Wt=Gt.get(k);if(Wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(G.FRAMEBUFFER,null),ot=!1;else if(Wt.__webglFramebuffer===void 0)O.setupRenderTarget(k);else if(Wt.__hasExternalTextures)O.rebindTextures(k,Gt.get(k.texture).__webglTexture,Gt.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Yt=k.depthTexture;if(Wt.__boundDepthTexture!==Yt){if(Yt!==null&&Gt.has(Yt)&&(k.width!==Yt.image.width||k.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(k)}}let $t=k.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);let Kt=Gt.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(Kt[q])?J=Kt[q][Z]:J=Kt[q],wt=!0):k.samples>0&&O.useMultisampledRTT(k)===!1?J=Gt.get(k).__webglMultisampledFramebuffer:Array.isArray(Kt)?J=Kt[Z]:J=Kt,x.copy(k.viewport),S.copy(k.scissor),B=k.scissorTest}else x.copy(M).multiplyScalar(F).floor(),S.copy(H).multiplyScalar(F).floor(),B=j;if(Lt.bindFramebuffer(G.FRAMEBUFFER,J)&&ot&&Lt.drawBuffers(k,J),Lt.viewport(x),Lt.scissor(S),Lt.setScissorTest(B),wt){let Wt=Gt.get(k.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Wt.__webglTexture,Z)}else if(Nt){let Wt=Gt.get(k.texture),$t=q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Wt.__webglTexture,Z||0,$t)}D=-1},this.readRenderTargetPixels=function(k,q,Z,ot,J,wt,Nt){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Gt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){Lt.bindFramebuffer(G.FRAMEBUFFER,Ht);try{let Wt=k.texture,$t=Wt.format,Kt=Wt.type;if(!Dt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=k.width-ot&&Z>=0&&Z<=k.height-J&&G.readPixels(q,Z,ot,J,qt.convert($t),qt.convert(Kt),wt)}finally{let Wt=A!==null?Gt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(G.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(k,q,Z,ot,J,wt,Nt){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Gt.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){let Wt=k.texture,$t=Wt.format,Kt=Wt.type;if(!Dt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=k.width-ot&&Z>=0&&Z<=k.height-J){Lt.bindFramebuffer(G.FRAMEBUFFER,Ht);let Yt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Yt),G.bufferData(G.PIXEL_PACK_BUFFER,wt.byteLength,G.STREAM_READ),G.readPixels(q,Z,ot,J,qt.convert($t),qt.convert(Kt),0);let he=A!==null?Gt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(G.FRAMEBUFFER,he);let ge=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Yf(G,ge,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Yt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,wt),G.deleteBuffer(Yt),G.deleteSync(ge),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,q=null,Z=0){k.isTexture!==!0&&(bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,k=arguments[1]);let ot=Math.pow(2,-Z),J=Math.floor(k.image.width*ot),wt=Math.floor(k.image.height*ot),Nt=q!==null?q.x:0,Ht=q!==null?q.y:0;O.setTexture2D(k,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Nt,Ht,J,wt),Lt.unbindTexture()},this.copyTextureToTexture=function(k,q,Z=null,ot=null,J=0){k.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,k=arguments[1],q=arguments[2],J=arguments[3]||0,Z=null);let wt,Nt,Ht,Wt,$t,Kt;Z!==null?(wt=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,Ht=Z.min.x,Wt=Z.min.y):(wt=k.image.width,Nt=k.image.height,Ht=0,Wt=0),ot!==null?($t=ot.x,Kt=ot.y):($t=0,Kt=0);let Yt=qt.convert(q.format),he=qt.convert(q.type);O.setTexture2D(q,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let ge=G.getParameter(G.UNPACK_ROW_LENGTH),be=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Be=G.getParameter(G.UNPACK_SKIP_PIXELS),se=G.getParameter(G.UNPACK_SKIP_ROWS),Vt=G.getParameter(G.UNPACK_SKIP_IMAGES),Pe=k.isCompressedTexture?k.mipmaps[J]:k.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Pe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ht),G.pixelStorei(G.UNPACK_SKIP_ROWS,Wt),k.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,J,$t,Kt,wt,Nt,Yt,he,Pe.data):k.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,J,$t,Kt,Pe.width,Pe.height,Yt,Pe.data):G.texSubImage2D(G.TEXTURE_2D,J,$t,Kt,wt,Nt,Yt,he,Pe),G.pixelStorei(G.UNPACK_ROW_LENGTH,ge),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,be),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Be),G.pixelStorei(G.UNPACK_SKIP_ROWS,se),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Vt),J===0&&q.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Lt.unbindTexture()},this.copyTextureToTexture3D=function(k,q,Z=null,ot=null,J=0){k.isTexture!==!0&&(bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,ot=arguments[1]||null,k=arguments[2],q=arguments[3],J=arguments[4]||0);let wt,Nt,Ht,Wt,$t,Kt,Yt,he,ge,be=k.isCompressedTexture?k.mipmaps[J]:k.image;Z!==null?(wt=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,Ht=Z.max.z-Z.min.z,Wt=Z.min.x,$t=Z.min.y,Kt=Z.min.z):(wt=be.width,Nt=be.height,Ht=be.depth,Wt=0,$t=0,Kt=0),ot!==null?(Yt=ot.x,he=ot.y,ge=ot.z):(Yt=0,he=0,ge=0);let Be=qt.convert(q.format),se=qt.convert(q.type),Vt;if(q.isData3DTexture)O.setTexture3D(q,0),Vt=G.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)O.setTexture2DArray(q,0),Vt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let Pe=G.getParameter(G.UNPACK_ROW_LENGTH),le=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ze=G.getParameter(G.UNPACK_SKIP_PIXELS),ci=G.getParameter(G.UNPACK_SKIP_ROWS),ke=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,be.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,be.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Wt),G.pixelStorei(G.UNPACK_SKIP_ROWS,$t),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt),k.isDataTexture||k.isData3DTexture?G.texSubImage3D(Vt,J,Yt,he,ge,wt,Nt,Ht,Be,se,be.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,J,Yt,he,ge,wt,Nt,Ht,Be,be.data):G.texSubImage3D(Vt,J,Yt,he,ge,wt,Nt,Ht,Be,se,be),G.pixelStorei(G.UNPACK_ROW_LENGTH,Pe),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,le),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ze),G.pixelStorei(G.UNPACK_SKIP_ROWS,ci),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ke),J===0&&q.generateMipmaps&&G.generateMipmap(Vt),Lt.unbindTexture()},this.initRenderTarget=function(k){Gt.get(k).__webglFramebuffer===void 0&&O.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?O.setTextureCube(k,0):k.isData3DTexture?O.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?O.setTexture2DArray(k,0):O.setTexture2D(k,0),Lt.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,Lt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===_c?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===Wo?"display-p3":"srgb"}};var Hs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ts=class extends pn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function mo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function G_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ql=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=t,a=2*e-i;break;case xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*i-e;break;case xh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,f=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,_=this._weightNext,u=(i-e)/(s-e),y=u*u,g=y*u,m=-d*g+2*d*y-d*u,C=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*u+1,b=(-1-_)*g+(1.5+_)*y+.5*u,w=_*g-_*y;for(let R=0;R!==a;++R)r[R]=m*o[f+R]+C*o[h+R]+b*o[l+R]+w*o[p+R];return r}},tc=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,f=(i-e)/(s-e),p=1-f;for(let d=0;d!==a;++d)r[d]=o[h+d]*p+o[l+d]*f;return r}},ec=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&G_(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],f=t[a+1];if(h!==f&&(a!==1||h!==t[0]))if(s)l=!0;else{let p=a*i,d=p-i,_=p+i;for(let u=0;u!==i;++u){let y=e[p+u];if(y!==e[d+u]||y!==e[_+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*i,d=o*i;for(let _=0;_!==i;++_)e[d+_]=e[p+_]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Fl;var es=class extends Nn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Mo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Nn{};nc.prototype.ValueTypeName="color";var ic=class extends Nn{};ic.prototype.ValueTypeName="number";var sc=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let f=h+a;h!==f;h+=4)Un.slerpFlat(r,0,o,h-a,o,h,l);return r}},ko=class extends Nn{InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Nn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Mo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Nn{};rc.prototype.ValueTypeName="vector";var oc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return h.push(f,p),this},this.removeHandler=function(f){let p=h.indexOf(f);return p!==-1&&h.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=h.length;p<d;p+=2){let _=h[p],u=h[p+1];if(_.global&&(_.lastIndex=0),_.test(f))return u}return null}}},W_=new oc,ac=class{constructor(t){this.manager=t!==void 0?t:W_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Oo=class extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ja=new ve,hu=new et,uu=new et,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var du=new ve,hr=new et,$a=new et,lc=class extends Bo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new te(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new et(1,0,0),new et(-1,0,0),new et(0,0,1),new et(0,0,-1),new et(0,1,0),new et(0,-1,0)],this._cubeUps=[new et(0,1,0),new et(0,1,0),new et(0,1,0),new et(0,1,0),new et(0,0,1),new et(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),i.position.copy(hr),$a.copy(i.position),$a.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt($a),i.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),du.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du)}},zo=class extends vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},cc=class extends Bo{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new cc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vc="\\[\\]\\.:\\/",X_=new RegExp("["+vc+"]","g"),bc="[^"+vc+"]",Y_="[^"+vc.replace("\\.","")+"]",q_=/((?:WC+[\/:])*)/.source.replace("WC",bc),Z_=/(WCOD+)?/.source.replace("WCOD",Y_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),$_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),K_=new RegExp("^"+q_+Z_+j_+$_+"$"),J_=["material","materials","bones","map"],hc=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X_,"")}static parseTrackName(t){let e=K_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=hc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var br=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vo=class extends oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function Ou(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,o=0,a=new WeakMap;function l(f,p){let d=Math.min(1.35,devicePixelRatio||1,1024/Math.max(f,p));e=n.width=Math.max(1,Math.round(d*f)),i=n.height=Math.max(1,Math.round(d*p)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function h(f,p){o||(o=requestAnimationFrame(()=>{if(o=0,!s)return;let d=s.data;d.fill(0),r.fill(1/0),f.updateMatrixWorld(!0),p.updateMatrixWorld(!0);let _=new ve().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);f.traverse(u=>{if(!u.isMesh||!u.userData.zone)return;let y=u.geometry,g=u.material,m=y.attributes.position.array,C=y.index.array,b=y.attributes.color?.array,w=y.attributes.uv?.array,R=new ve().multiplyMatrices(_,u.matrixWorld).elements,T=new Float32Array(m.length),A;if(w&&g.map){let x=g.map.image;a.has(x)||a.set(x,x.getContext("2d").getImageData(0,0,x.width,x.height)),A=a.get(x)}let D=g.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),z=g.userData.flux;for(let x=0;x<m.length;x+=3){let S=m[x],B=m[x+1],I=m[x+2];T[x]=(R[0]*S+R[4]*B+R[8]*I+R[12]+1)*e*.5,T[x+1]=(1-R[1]*S-R[5]*B-R[9]*I-R[13])*i*.5,T[x+2]=(R[2]*S+R[6]*B+R[10]*I+R[14])*p.far*i*p.zoom/(2*(p.top-p.bottom))}for(let x=0;x<C.length;x+=3){let S=3*C[x],B=3*C[x+1],I=3*C[x+2],L=T[S],c=T[S+1],v=T[S+2],F=T[B]-L,E=T[B+1]-c,U=T[B+2]-v,M=T[I]-L,H=T[I+1]-c,j=T[I+2]-v,Q=F*H-E*M;if(Q>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(L,T[B],T[I])-.5)),nt=Math.min(e-1,Math.floor(Math.max(L,T[B],T[I])-.5)),lt=Math.max(0,Math.ceil(Math.min(c,T[B+1],T[I+1])-.5)),mt=Math.min(i-1,Math.floor(Math.max(c,T[B+1],T[I+1])-.5));if(X>nt||lt>mt)continue;let gt=E*j-U*H,St=U*M-F*j,Bt=Math.sqrt(gt*gt+St*St+Q*Q),Ct=Math.max(0,(-.42*gt-.67*St-.6*Q)/Bt),Pt=z?z*(.65-.35*Q/Bt):.63+.49*Ct,G=D[0]*Pt,ie=D[1]*Pt,zt=D[2]*Pt;for(let Dt=lt;Dt<=mt;Dt++)for(let Lt=X;Lt<=nt;Lt++){let Qt=Lt+.5-L,Gt=Dt+.5-c,O=(Qt*H-Gt*M)/Q,P=(Gt*F-Qt*E)/Q,$=1-O-P;if(O<-1e-5||P<-1e-5||$<-1e-5)continue;let at=Dt*e+Lt,st=v+U*O+j*P;if(st>=r[at])continue;r[at]=st;let it=4*at;if(b)for(let ft=0;ft<3;ft++)d[it+ft]=255*Math.sqrt(Math.max(0,Pt*($*b[S+ft]+O*b[B+ft]+P*b[I+ft])));else if(A){let ft=2*C[x],pt=2*C[x+1],ut=2*C[x+2],xt=Math.min(A.width-1,Math.max(0,Math.floor(A.width*(w[ft]*$+w[pt]*O+w[ut]*P)))),_t=4*(Math.min(A.height-1,Math.max(0,Math.floor(A.height*(1-w[ft+1]*$-w[pt+1]*O-w[ut+1]*P))))*A.width+xt);for(let Ut=0;Ut<3;Ut++)d[it+Ut]=Pt*A.data[_t+Ut]}else d[it]=G,d[it+1]=ie,d[it+2]=zt;d[it+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:h,setPixelRatio(){}}}function Q_(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=r*r,a=0;for(let h=0;h<=48;h++)for(let f=0;f<=48;f++){let p=(h/48-.5)*t.h,d=(f/48-.5)*t.w,_=n.kit===2?1/(1+(.25*d*d+(p+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(p+t.h/2)**2:d*d+p*p)/1600):0;if(t.route.runs)_=globalThis.Wind.flux(t.route,d,p,o);else for(let u=1;u<t.route.points.length;u++){let[y,g,m,C]=t.route.points[u],b=t.route.points[u-1],w=Math.hypot(y-b[0],g-b[1],m-b[2]),R=2*t.rt*Math.sin((Math.PI*2*f/48-1.5*Math.PI-C)*.5),T=9+n.tape*.5+m-h/48*t.h,A=o+R*R+T*T;_+=w/(A*Math.sqrt(A))}a=Math.max(a,_),s[f+49*h]=_}let l=.61/Math.max(1e-5,a);return(h,f,p)=>{let d=t.tube?Math.atan2(h,-f)/(2*Math.PI)+.5:h/t.w+.5,_=t.tube?(p-t.zi)/t.h:f/t.h+.5,u=Math.min(48-1e-5,Math.max(0,d*48)),y=Math.min(48-1e-5,Math.max(0,_*48)),g=u|0,m=y|0,C=49*m+g;return u-=g,y-=m,(.39+l*((1-y)*((1-u)*s[C]+u*s[C+1])+y*((1-u)*s[C+49]+u*s[C+49+1])))*n.exposure}}function Bu(n,t,e,i){let s=new Float32Array(n.v.length);for(let r=0,o=0;r<s.length;r+=3,o++){let a=n.th[o];if(i)s.set($s(0,0,0,Math.max(.003,.62*t.exposure*Math.exp(-1.55*(a-1)))),r);else{let l=.74+.18*Math.max(0,Math.min(1,(t.hi-a)/(t.hi-t.lo)));s[r]=l*e.r,s[r+1]=l*e.g,s[r+2]=l*e.b}}return s}function zu(n,t,e,i,s){let r=n.v,o=new Float32Array(r.length),a=s?Q_(t,e):null;for(let l=0;l<r.length;l+=3){let h=r[l],f=r[l+1],p=r[l+2],d=e.tube?Math.hypot(h,f)-e.ri-e.bulge((p-e.zi)/e.h):p-e.D,_=n.ink?.[l]||0,u=n.ink?.[l+1]||0,y=n.ink?.[l+2]||0;if(s){let g=Math.max(.2,d-.1*(_+u+y)),m=t.colour?2.16:1.55,C=a(h,f,p)*Math.exp(-m*(g-1)-.132*(_+u+y)),b=Math.max(.003,C),w=$s(_,u,y,b);o.set(w,l)}else{let g=.74+.18*Math.max(0,Math.min(1,(t.hi-d)/(t.hi-t.lo)));o[l]=g*i.r*Math.exp(-.06*_),o[l+1]=g*i.g*Math.exp(-.06*u),o[l+2]=g*i.b*Math.exp(-.06*y)}}if(s&&t.scatter>0){let l=new Float32Array(o.length),h=new Uint16Array(o.length/3),f=n.t;for(let p=0;p<2;p++){l.fill(0),h.fill(0);for(let d=0;d<f.length;d+=3){let _=f[d],u=f[d+1],y=f[d+2];if(!(!e.tube&&(r[3*_+2]<=e.D+.01||r[3*u+2]<=e.D+.01||r[3*y+2]<=e.D+.01))){h[_]+=2,h[u]+=2,h[y]+=2;for(let g=0;g<3;g++){let m=3*_+g,C=3*u+g,b=3*y+g;l[m]+=o[C]+o[b],l[C]+=o[m]+o[b],l[b]+=o[m]+o[C]}}}for(let d=0;d<o.length;d++)h[d/3|0]&&(o[d]+=t.scatter*(l[d]/h[d/3|0]-o[d]))}}return o}var Hu={type:"change"},wc={type:"start"},Gu={type:"end"},Yo=new yr,Vu=new In,ty=Math.cos(70*Cu.DEG2RAD),Fe=new et,cn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mc=1e-6,qo=class extends Vo{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new et,this.cursor=new et,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new et,this._lastQuaternion=new Un,this._lastTargetPosition=new et,this._quat=new Un().setFromUnitVectors(t.up,new et(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new br,this._sphericalDelta=new br,this._scale=1,this._panOffset=new et,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new et,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ny.bind(this),this._onPointerDown=ey.bind(this),this._onPointerUp=iy.bind(this),this._onContextMenu=hy.bind(this),this._onMouseWheel=oy.bind(this),this._onKeyDown=ay.bind(this),this._onTouchStart=ly.bind(this),this._onTouchMove=cy.bind(this),this._onMouseDown=sy.bind(this),this._onMouseMove=ry.bind(this),this._interceptControlDown=uy.bind(this),this._interceptControlUp=dy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hu),this.update(),this.state=me.NONE}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=cn:i>Math.PI&&(i-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Fe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new et(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new et(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Yo.origin.copy(this.object.position),Yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yo.direction))<ty?this.object.lookAt(this.target):(Vu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yo.intersectPlane(Vu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mc||this._lastTargetPosition.distanceToSquared(this.target)>Mc?(this.dispatchEvent(Hu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?cn/60*this.autoRotateSpeed*t:cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new te,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ey(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function ny(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function iy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gu),this.state=me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function sy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case is.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case is.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wc)}function ry(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function oy(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(wc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Gu))}function ay(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function ly(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wc)}function cy(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function hy(n){this.enabled!==!1&&n.preventDefault()}function uy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zo=class extends Hs{constructor(){super();let t=new Qi;t.deleteAttribute("uv");let e=new Pi({side:je}),i=new Pi,s=new zo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new pe(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new pe(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new pe(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new pe(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let f=new pe(t,i);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let p=new pe(t,i);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let d=new pe(t,Xs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let _=new pe(t,Xs(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let u=new pe(t,Xs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let y=new pe(t,Xs(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let g=new pe(t,Xs(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new pe(t,Xs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Xs(n){let t=new Ci;return t.color.setScalar(n),t}var{sin:Mn,cos:Sc,abs:Wu}=Math,fy=0,wr=new Float32Array(65536),Tc=1124;for(let n=0;n<65536;n++)Tc=Math.imul(Tc,1664525)+1013904223>>>0,wr[n]=Tc/2147483648-1;function Ce(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(wr[s&65535]*(1-n)+wr[s+1&65535]*n)*(1-t)+(wr[s+257&65535]*(1-n)+wr[s+258&65535]*n)*t}var Ec=n=>Math.max(0,Math.min(n,1));function Xu(n,t){return Ce(n*.065,t*.065)+.47*Ce(.16*n,.16*t)+.21*Ce(n*.36,t*.36)+.1*Ce(n*.86,t*.86)+.05*Ce(n*1.65,t*1.65)+.03*Ce(n*4.9,t*4.9)}function Yu(n,t){let e=t+1.39*Ce(n/61,t/13)+.52*Ce(n/24,t/8)+.22*Ce(n/9.6,t/5),i=e+.09*Ce(n/6,e/2)+.55*Mn(n/26+t*.32),s=Ce(n*.039,i*.74),r=Ce(n*.12,i*4.8),o=Ce(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*Mn(n*.025))/2.7,h=a*a+l*l,f=.8*Math.exp(-h)*Mn(l*2),p=i*3.47+f*4.6+.43*s+1.7*Ce(n*.015,i*.28),d=Ec(Mn(p)*.5+.5),_=Math.max(0,Ce(n*.2,i*6.48)-.32);return .99+.24*Ce(n/50,e*.28)+.12*s+.115*r+.065*o+.044*Mn(p*4.74)-.19*d**6+.1*Mn(p)-.44*_-.17*Math.exp(-h*3)+.09*Mn(9*h)*Math.exp(-h)}function qu(n,t,e,i,s){let r=e*.034+i*.021,o=.86+.19*Mn(r*1.92)+.14*Mn(r*4.32+1.3)+.25*Math.pow(Math.max(0,Sc(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,Mn(r*3.25)),8),a=.85+.26*Sc(2*s+.2)+.27*Math.pow(Math.max(0,Sc(4*s-2)),6);return .04+(.076*Ce(n*.013,t*9)+.052*Ce(n*.19,t*13)+.025*Ce(n*.31,t*6))+(fy===1?.37*o+.63*a:o)}function Zu(n,t,e){let i=n+.26*t,s=t-.27*n,r=Xu(i*.38+12,s*.38+5),o=Xu(i,s)*.62+r*.78,a=Wu(Mn((i+.83*s)*.105+o+Ce(n*.027,t*.024+5))),l=Wu(Mn((i-.56*s)*.144+o*1.6-.41)),h=Ec(.65+.6*Ce(i*.04,s*.053)),f=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*h,p=Ec(.58+.47*Ce(i*.026,s*.031+62))*Math.exp(-a*4);return e===0?1+.047*r+.055*o-f-.13*p:1+.16*r+.16*o+4.4*f+.7*p}var jo=n=>n.shape<2&&n.vertical;var rs=(...n)=>new et(...n),py=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function ju(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new Fo({canvas:e,context:s,...i}):Ou(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new Hs,a=new Bs(-1,1,1,-1,.1,9e3),l=new Si,h=new qo(a,e);if(h.enablePan=!1,h.minZoom=.42,h.maxZoom=9,h.zoomSpeed=.8,o.add(l),s){let S=new zs(r),B=new Zo;o.environment=S.fromScene(B,.03).texture,o.environmentIntensity=.46,B.dispose(),S.dispose()}o.add(new Oo(16776437,13754592,.91));for(let[S,B,I]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let L=new Ho(I,B);L.position.set(...S),o.add(L)}function f(){let S=document.createElement("canvas");S.width=S.height=256;let B=S.getContext("2d"),I=B.createRadialGradient(128,128,0,128,128,128);for(let[c,v]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])I.addColorStop(c,"rgba(22,39,42,"+v+")");B.fillStyle=I,B.fillRect(0,0,256,256);let L=new pe(new Os(1,1),new Ci({transparent:!0,map:new ts(S),depthWrite:!1,opacity:.77}));return o.add(L),L.rotation.x=-Math.PI*.5,L}let p=f(),d=0,_,u,y,g,m=null,C="",b=null;function w(){r.render(o,a)}h.addEventListener("change",w);function R(){let S=[_.style,_.marble,u.w,u.h,u.round,an(_)[0]].join();if(C===S)return m;m?.dispose(),C=S;let B=document.createElement("canvas"),I=B.width=640,L=B.height=640,c=B.getContext("2d"),v=c.createImageData(I,L),F=new ae(an(_)[0]).convertLinearToSRGB().toArray();for(let E=0;E<L;E++)for(let U=0;U<I;U++){let M=4*(U+E*I),H=u.A*(U/I*2-1),j=u.B*(1-E/L*2),Q=H,X=j;u.round?(Q=Math.atan2(j,H)*u.A,X=u.A-Math.hypot(H,j)):u.A-Math.abs(H)<u.B-Math.abs(j)?(Q=j,X=u.A-Math.abs(H)):X=u.B-Math.abs(j);let nt=_.style===3?Yu(Q,X):_.style===4?qu(Q,X,H,j,0):Zu(H,j,_.marble);for(let lt=0;lt<3;lt++)v.data[M+lt]=255*F[lt]*nt;v.data[M+3]=255}return c.putImageData(v,0,0),m=new ts(B),m.colorSpace=vn,m.anisotropy=4,m}function T(S,B,I,L={}){let c=new li,v=S.v,F=an(_);c.setAttribute("position",new Ge(v,3)),c.setIndex(new Ge(S.t,1)),c.computeVertexNormals();let E;if(B==="picture"){let M=y&&d!==8,H=S.th?Bu(S,_,new ae("#ffffff"),M):zu(S,_,u,new ae("#ffffff"),M);if(M&&_.glow===1)for(let j=0;j<H.length;j+=3)H[j+1]*=.94,H[j+2]*=.8;c.setAttribute("color",new Ge(H,3)),E=new Pi({vertexColors:!0,color:M?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:M?.1:.22}),E.userData.flux=M?.15+.085*_.dimmer:0,E.customProgramCacheKey=()=>String(E.userData.flux),M&&(E.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(_.dimmer||10)).toFixed(3)};`)})}else{let M=!u.tea&&_.style>=3&&S.idx===0&&!_.monoView,H={color:F[S.idx]||8556690,flatShading:B!=="picture",roughness:M&&_.style===4?.36:.57,metalness:M&&_.style===4?.52:.075,...L};if(M){let j=new Float32Array(v.length/3*2);for(let Q=0,X=0;Q<v.length;Q+=3,X+=2)j[X]=.5+.5*v[Q]/u.A,j[X+1]=.5+.5*(B==="foot"&&!u.tube?v[Q+2]-22:v[Q+1])/u.B;c.setAttribute("uv",new Ge(j,2)),H.map=R(),H.color=16777215}E=new Pi(H)}let U=new pe(c,E);return U.userData={zone:B,name:I},l.add(U),U}function A(S){for(let B of[...l.children])(!S||S(B))&&(l.remove(B),B.geometry.dispose(),B.material.dispose())}function D(S,B,I,L,c,v=!0){if(_=S,u=we(_),y=L,d=I,g=B,A(),u.fan){l.rotation.x=0,o.environmentIntensity=d===7&&!y?.19:.46;for(let M of Nc(_,c,d===7?1.6:3.2))if(!(d===7&&M.zone!=="picture"))for(let H of M.pieces){let j=T(H,M.zone,M.name);d===6&&(M.zone==="rear"&&(j.position.z=-46),M.zone==="foot"&&(j.position.y=-34))}let U=new Vn().setFromObject(l,!0);b={center:U.getCenter(rs()),size:U.getSize(rs())},p.visible=d===0||d===1,p.position.set(b.center.x,U.min.y-.4,b.center.z),p.scale.set(b.size.x*1.3,Math.max(b.size.z,60)*1.9,1),v?x():w();return}l.rotation.x=u.tube||d===8&&!jo(_)?-Math.PI/2:0,o.environmentIntensity=d===7&&!y||d===8?.19:.46;let F=[null,null,null,["rear","foot","light"],u.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][d];u.tea&&d===4&&(F=["foot"]);for(let U of B.parts)if(!(U.zone==="locks"||F&&!F.includes(U.zone)))for(let M of U.pieces)T(M,U.zone,U.name);if((!F||F.includes("picture"))&&T(Xr(_,c,!0).mono,"picture","Lithophane"),d===8&&jo(_))for(let U of B.ribs||[])T(U,"rib",U.name,{color:14982472,metalness:.1});for(let U of B.refs){let M=U.name==="LED tape";if(U.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(d)&&T(U,"guide",U.name,{color:U.c,emissive:U.c,emissiveIntensity:.31});continue}(d===6||d===3||d===4||U.name==="LED tea light"&&d!==7&&d!==8)&&T(U,M?"strip":"kit",U.name,U.name==="LED tea light"?{color:15985366,...y?{emissive:16756294,emissiveIntensity:.035*_.dimmer}:{}}:{color:U.c,...M&&y?{emissive:16756294,emissiveIntensity:.054*_.dimmer}:{}})}if(d===6)for(let U of l.children){let M=U.userData.zone;u.tube?(U.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[M],M==="diffuser"&&(U.position.x=u.A*2.35),M==="picture"&&(U.position.x=u.A*4.64)):(U.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[M],M==="foot"&&(U.position.y=-38))}let E=new Vn().setFromObject(l,!0);b={center:E.getCenter(rs()),size:E.getSize(rs())},p.visible=d===9||d===8||d===0||d===1||d===2||d===5,p.position.set(b.center.x,E.min.y-.4,b.center.z),p.scale.set(b.size.x*1.72,b.size.z*1.94,1),v?x():w()}function z(){let S=t.clientWidth,B=t.clientHeight;if(!S||!B||(r.setSize(S,B,!1),!b))return;let{size:I}=b,L=a.position.clone().sub(h.target).normalize(),c=rs().crossVectors(a.up,L).normalize(),v=rs().crossVectors(L,c);function F(U){return Math.abs(U.x)*I.x+Math.abs(U.y)*I.y+Math.abs(U.z)*I.z}let E=Math.max(F(v)/(.86*B),F(c)/(.86*S))*B/2;a.left=-E*S/B,a.right=E*S/B,a.top=E,a.bottom=-E,a.updateProjectionMatrix(),w()}function x(){if(!b)return;a.zoom=1;let S=d===9?u.tube?[.48,.29,1]:[.42,.39,1]:d===8?jo(_)?[1,.58,.9]:[.6,1,.84]:u.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][d]:py[d];h.target.copy(b.center),a.position.copy(b.center).addScaledVector(rs(...S).normalize(),1200),h.update(),z()}new ResizeObserver(z).observe(t),n("home").onclick=x;for(let[S,B]of[["plus",1.22],["minus",1/1.22]])n(S).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*B)),a.updateProjectionMatrix(),w()};return{show:D,home:x}}function $u(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),o=i.height=Math.round(t*s),a=i.getContext("2d",{willReadFrequently:!0});if(e){let u=Math.max(r/e.width,o/e.height);a.drawImage(e,(r-u*e.width)/2,(o-u*e.height)/2,u*e.width,u*e.height);let y=a.getImageData(0,0,r,o),g=y.data;for(let m=0;m<g.length;m+=4){let C=g[m]*.21+g[m+1]*.72+g[m+2]*.07;g[m]=g[m+1]=g[m+2]=C}a.putImageData(y,0,0)}else{let g=function(L,c,v,F,E,U=1){a.strokeStyle=E,a.lineWidth=U,a.beginPath(),a.moveTo(L,c),a.lineTo(v,F),a.stroke()},m=function(L,c){a.fillStyle=c,a.beginPath();for(let v of L)a.lineTo(...v);a.closePath(),a.fill()},C=function(L,c,v,F){a.fillStyle=F,a.beginPath(),a.arc(L,c,v,0,Math.PI*2),a.fill()},x=function(L,c,v,F){let E=[[L,c-v]];for(let U of[-1,1]){let M=[];for(let H=0;H<16;H++){let j=(H+1)/17;M.push([L+v*U*(.015+.108*j)*(.6+.65*y()),c-v*(1-j)],[L+v*U*(.009+.046*j),c-v*(1-j+.022)])}U>0&&M.reverse(),E.push(...M)}m(E,F),g(L,c-v*.47,L,c+1,F,Math.max(1,v*.019))},S=function(L,c,v,F){let E=L.map(([M,H])=>[M*r,H*o]),U=[];for(let M=1;M<E.length;M++){let[H,j]=E[M-1],[Q,X]=E[M];for(let nt=H;nt<Q;nt+=1.75){let lt=(nt-H)/(Q-H),mt=j+(X-j)*lt+o*(.003*Math.sin(.06*nt)+.0025*Math.cos(.102*nt)+.0035*(y()-.5)+.0045*Math.sin(.031*nt))*Math.sin(Math.PI*lt);U.push([nt,mt])}}if(m([...U,[r+2,w],[-2,w]],b(c)),v)for(let[M,H]of U){let j=Math.sin(M*.025)*.018+.019,Q=(j+y()*.026)*o,X=Q*(.55+.6*Math.sin(M*.033));H<w-.13*o&&m([[M-1,H],[M+2,H],[M+X,H+Q]],"rgba(255,255,255,"+(.4*y()+.16)+")")}if(F)for(let[M,H]of U)y()<.7&&x(M,H+5,F*o*(.17+.83*y()**2),b(c))};var h=g,f=m,p=C,d=x,_=S;let u=18042,y=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,b=L=>"rgb("+L+","+L+","+L+")",w=.673*o,R=r*.634,T=.3*o,A=.184*Math.min(r,o),D=a.createLinearGradient(0,0,0,w);for(let[L,c]of[[0,131],[.32,213],[.74,251],[1,185]])D.addColorStop(L,b(c));a.fillStyle=D,a.fillRect(0,0,r,o);let z=a.createRadialGradient(R,T,A*.92,R,T,2.1*A);z.addColorStop(0,"#fff7"),z.addColorStop(1,"#fff0"),a.fillStyle=z,a.fillRect(0,0,r,o),C(R,T,A,"white");for(let L=0;L<96;L++){let c=y()*r,v=y()*.22*o;C(c,v,.4+y()*1.6,"#ffffffaa")}for(let L=0;L<16;L++){let c=y()*r-.1*r,v=(.06+.34*y())*o,F=r*(.06+y()*.36);m([[c,v],[c+F*.55,v-o*.0035],[c+F,v+2],[c+F*.38,v+3]],"#ffffff4a")}for(let L=0;L<6;L++){let c=r*(.18+L*.041),v=o*(.205-.028*Math.sin(L*1.25)-L*.008),F=(.007+y()*.006)*r;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(c-F,v-.55*F),a.quadraticCurveTo(c-.2*F,v-.4*F,c,v),a.quadraticCurveTo(c+.3*F,v-.55*F,c+F,v-.45*F),a.stroke()}S([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),S([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),S([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),S([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),S([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),S([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let B=document.createElement("canvas");B.width=r,B.height=o,B.getContext("2d").drawImage(i,0,0);for(let L=Math.floor(w);L<o;L+=2){let c=L-w,v=c/(o-w);a.drawImage(B,0,w-c*.86,r,2,(y()-.5)*v*28,L,r,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*v)+")",a.fillRect(0,L,r,2);for(let E=0;E<7;E++){let U=y()*r;g(U,L,U+y()*r*.14,L,"#ffffff42",1+y())}let F=(.11+.42*v)*r*y()**2;g(R-F*.5+(y()-.5)*r*.08,L,R+F*.47,L,"#ffffffaa",y()*2)}for(let L of[0,1]){let c=L*r,v=L?-1:1,F=L?.94:.87;m([[c,o*F],[c+v*r*.42,o],[c,o]],"#292929");for(let E=0;E<74;E++){let U=y()**2*.42;x(c+v*U*r,o*(F+(1-F)*U/.42)+.026*o,(.1+.36*y()**3)*o*(1-U/.42),b(26+Math.round(y()*22)))}}let I=a.createLinearGradient(0,o*.8,0,o);I.addColorStop(0,"#12121200"),I.addColorStop(1,"#12121299"),a.fillStyle=I,a.fillRect(0,.8*o,r,o*.2)}let l=new ts(i);return l.anisotropy=4,l.colorSpace=Hn,l}function Ku(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(N,V)=>'<button class="secondary" id="'+N+'">'+V+"</button>",o=(N,V)=>'<button class="primary full" id="'+N+'">'+V+"</button>";function a(){let N=ga(c),V=N.optimum.toFixed(2),W=c.pitch===N.optimum,tt=N.mb>=1e3?(N.mb/1e3).toFixed(2)+" GB":N.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(N.heavy?"warn":"")+'"><div class="between"><b>'+N.level+"</b>"+(W?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+V+" mm</button>")+"</div><p>"+V+" mm is suggested for this nozzle and picture type. "+(N.ratio>1.01?N.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(N.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+jt("Dense surface STL",tt)+jt("Working memory scale",N.mem>=1e3?(N.mem/1e3).toFixed(2)+" GB":N.mem+" MB")+Et("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(M.tea?On:us)+"</p></div>";function h(){let N=sr(c),V=e.filter(Boolean).length;return Mt("Assembly checklist","Exploded \u2197","explode")+Et("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+V*10+'%"></div></div>'+jt("Completed",V+" / 10")+'<div class="buildlist">'+N.map(([W,tt,ht],bt)=>'<div class="step '+(i===bt?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+bt+'" aria-label="Complete '+W+'" '+(e[bt]?"checked":"")+'><button data-step="'+bt+'"><span>'+String(bt+1).padStart(2,"0")+"</span> "+W+"</button></div>"+(i===bt?"<p>"+ht+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+yt(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+er(c).map(([,W,tt,ht])=>"<p><b>"+W+" \xD7 "+tt+"</b><br>"+ht+"</p>").join("")+"</details>"+jt("Lighting",globalThis.Wind.label(M.route))+l()}function f(N,V,W=!0){clearTimeout(Bt);let tt=u("task");tt.hidden=!1,u("job").textContent=N,u("bar").value=V,u("percentage").textContent=V+"%",u("cancel").hidden=!W,V===100&&(Bt=setTimeout(()=>tt.hidden=!0,2500))}function p(N,V){Lt(N,V),f("Download ready \xB7 "+(V.size>999999?(V.size/1e6).toFixed(2)+" MB":Math.ceil(V.size/1e3)+" KB"),100,!1)}let d=()=>new Promise(N=>requestAnimationFrame(()=>setTimeout(N,0)));async function _(N){if(gt)return;let V=gt={terminate(){}};pt(),f("Preparing download",10);try{if(await d(),gt!==V)return;let W=Je[c.shape],tt,ht=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(N){case"getParts":tt=[W+"_Parts.csv",ht?ht.table(Yr(c)):Yr(c),"text/csv;charset=utf-8"];break;case"getManual":tt=[W+"_Build_Guide.html",ht?ht.page(xa(c,nr(c),e)):xa(c,nr(c),e),"text/html;charset=utf-8"];break;case"notes2":tt=[W+"_Assembly.txt",ht?ht.doc(nr(c)):nr(c),"text/plain;charset=utf-8"];break}if(f("Preparing "+tt[0],85),await d(),gt!==V)return;xt(),p(tt[0],new Blob([tt[1]],{type:tt[2]}))}catch(W){xt(),Dt(W.message)}}let u=N=>n.getElementById(N),y=u("panel"),g=(N,V,W)=>Math.max(V,Math.min(N,W)),m=N=>N?" selected":"",C=N=>N?' class="active" aria-pressed="true"':' aria-pressed="false"',b=N=>JSON.parse(JSON.stringify(N)),w=()=>b(Yn),R=!1,T=LumaPhoto.session,A=T.photos,D=T.active;function z(){if(c.photoEdits?.[D]){for(let N of ie)c.photoEdits[D][N]=c[N];T.edits[D]=LumaPhoto.fromDIY(c.photoEdits[D])}T.active=D,T.layout=c.photoLayout}function x(){c.photoEdits?.[D]&&Object.assign(c,c.photoEdits[D])}function S(){A=T.photos,D=Math.min(T.active,Math.max(0,A.length-1)),c.photoLayout=T.layout,c.photoEdits=T.edits.map(LumaPhoto.toDIY),A.length&&(j=A[D].img,Q=A[D].src,R=!1,x())}function B(){!A.length||!M||(LumaPhoto.adapt(M.lightWidth,M.lightHeight),c.photoLayout=T.layout,c.photoEdits=T.edits.map(LumaPhoto.toDIY),D=Math.min(T.active,A.length-1),j=A[D].img,Q=A[D].src,x())}function I(){return LumaPhoto.layoutControls(A.length,c.photoLayout,D)}function L(N){if(A.length){if(N==="clear"){LumaPhoto.clearSession(),A=T.photos,D=0,c.photoEdits=[],R=!1,Q="",Ar(),Z(),ft();return}if(z(),N==="remove")A.splice(D,1),T.edits.splice(D,1),D=Math.min(D,A.length-1);else{let V=D+(N==="earlier"?-1:1);if(V<0||V>=A.length)return;[A[V],A[D]]=[A[D],A[V]],[T.edits[V],T.edits[D]]=[T.edits[D],T.edits[V]],D=V}T.active=D,A.length?(c.photoEdits=T.edits.map(LumaPhoto.toDIY),j=A[D].img,Q=A[D].src,x()):(LumaPhoto.clearSession(),D=0,Q="",Ar()),Z(),ft()}}let c=w(),v=0,F=0,E=!0,U=null,M,H,j,Q="",X={},nt="",lt=!1,mt,gt,St,Bt,Ct=0;try{H=ju(u)}catch(N){u("alert").textContent="The 3D preview could not start in this browser. File exports still work.",u("alert").hidden=!1,console.warn(N)}let Pt={...Dc,...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,N])=>N.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},G={glow:[0,1],photoLayout:[0,1,2],standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2,3,4],fanTip:[0,1,2,3],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},ie=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],zt=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function Dt(N,V=!1){u("toast").hidden=!N,u("toast").firstElementChild.textContent=N,u("cancel").hidden=!V,V||setTimeout(()=>u("toast").hidden=!0,4700)}function Lt(N,V){let W=document.createElement("a");W.href=URL.createObjectURL(V),W.download=N,document.body.appendChild(W),W.click(),W.remove(),setTimeout(()=>URL.revokeObjectURL(W.href),9e4)}function Qt(){if(lt||!U?.parts?.length)return null;let N=[1/0,1/0,1/0],V=[-1/0,-1/0,-1/0];for(let W of U.parts)for(let{v:tt,t:ht}of W.pieces){let bt=0;for(let Rt of ht)Rt>=bt&&(bt=Rt+1);let Xt=tt.length/bt;for(let Rt=0;Rt<bt;Rt++)for(let Zt=0;Zt<3;Zt++){let ye=tt[Rt*Xt+Zt];ye<N[Zt]&&(N[Zt]=ye),ye>V[Zt]&&(V[Zt]=ye)}}return V.map((W,tt)=>W-N[tt])}let Gt=()=>({p:c,d:M,size:M.fan?[M.fan.width,M.fan.height,M.fan.thick]:Qt(),housing:Y(),busy:!!gt,problem:!lt&&!!(nt||U?.issues?.length)}),O=t?()=>t(Gt()):sa(Gt,Lt);function P(){c=Oc(c),c.manualCut&&(c.cut=Me(c.customCut)),c.compact||(c.cluster=!1),Ni(c)&&(c.band=Math.max(5,c.band)),Ni(c)&&(c.vertical=!0),c.shape===4&&(c.colour=0,c.vertical=!1,c.brace=!1,c.fanBlades=Math.round(c.fanBlades),c.fanAngle=Math.round(c.fanAngle),c.fanR=Math.round(c.fanR)),c.colour&&(c.brace=!1),c.pitch=Math.max(.06,c.pitch),c.colour&&(c.lo=Math.max(c.lo,Ni(c)?1.5:1),c.edge=Math.max(c.edge,c.lo),c.hi=Math.max(c.lo+.4,c.hi)),c.hi=Math.max(c.hi,c.lo+.25),M=we(c),F=oa(F,!!M.tea,M.tube,!!M.fan)}function $(N){B();let V=st(N),W;do W=V.next();while(!W.done);return W.value}let at=new Image;at.onload=()=>{let N=at.naturalWidth/3,V=at.naturalHeight/3;for(let[W,tt,ht,bt]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let Xt=document.createElement("canvas");Xt.width=Math.round(bt*N)-10,Xt.height=Math.round(V)-10,Xt.getContext("2d").drawImage(at,5+tt*N,5+ht*V,Xt.width,Xt.height,0,0,Xt.width,Xt.height),X[W]=Xt}!Q&&U&&ft()},at.src="data:image/webp;base64,LUMA_ART_WEBP";function*st(N){let{m:V,n:W}=c.colour?Zn(c,N):Bn(c,N),tt=V+1,ht=W+1,bt=c.colour?new Uint8Array(3*tt*ht):null;if(!Q){let ne=String(c.shape);X[ne]||(X[ne]=$u(...[[109,153],[165,165],[545,156],[545,156],[320,152]][c.shape],null).image),j=X[ne]}let Xt=document.createElement("canvas"),Rt=new Uint8Array(tt*ht),Zt=N&&v===1&&u("thumb"),ye,Tn=N?tt:Math.min(tt,4096),de=N?ht:Math.min(ht,1024);for(let ne=0;ne<ht;ne+=de)for(let Ae=0;Ae<tt;Ae+=Tn){let Te=Xt.width=Math.min(tt-Ae,Tn),on=Xt.height=Math.min(ht-ne,de),Re=Xt.getContext("2d",{willReadFrequently:!0});Re.fillStyle="white",Re.fillRect(0,0,tt,ht),A.length>1?LumaPhoto.compose(Re,A.map(He=>He.img),c.photoEdits,tt,ht,c.photoLayout,!1,Ae,ne):(Re.save(),Re.translate(-Ae,-ne),LumaPhoto.draw(Re,j,tt,ht,{zoom:c.zoom,x:c.dx,y:c.dy,rotation:c.rotation,mirror:c.mirror}),Re.restore()),ye=Re.getImageData(0,0,Te,on);let Ke=ye.data;for(let He=0,Fn=0;Fn<on;Fn++)for(let ui=0,Xe=(ne+Fn)*tt+Ae;ui<Te;ui++,He+=4,Xe++){let di=A.length>1?c.photoEdits[LumaPhoto.slotAt(A.length,c.photoLayout,(Ae+ui)/tt,(ne+Fn)/ht)]:c,En=(.2126*Ke[He]+.7152*Ke[He+1]+.0722*Ke[He+2])/255;if(En=g(.5+(En-.5)*di.contrast+di.brightness,0,1)**(1/di.gamma),di.invert&&(En=1-En),Rt[Xe]=Math.round(255*En),bt){let Ju=Xe/(tt*ht)<.47,Pc=Ju?[.53,.81,1]:[.24,.7,.69],Qu=g(1.7*En-.45,0,1);for(let kn=0;kn<3;kn++){let Ui=Q?Ke[He+kn]/255:En*(Pc[kn]+(1-Pc[kn])*Qu);if(!Q&&En>.69){let Rc=g((En-.69)/.12,0,1);Ui=Ui*(1-Rc)+Rc*(En*[1,.88,.67][kn]+(En-.69)*[0,.25,.49][kn])}Q&&(Ui=g(.5+(Ui-.5)*di.contrast+di.brightness,0,1)**(1/di.gamma),di.invert&&(Ui=1-Ui)),bt[3*Xe+kn]=Math.round(g(Ui,0,1)*255),Ke[He+kn]=bt[3*Xe+kn]}}else Zt&&(Ke[He]=Ke[He+1]=Ke[He+2]=Rt[Xe])}N||(yield(ne*tt+on*(Ae+Te))/(ht*tt))}if(Zt){let ne=A.length||1,Ae=LumaPhoto.slots(ne,c.photoLayout)[D]||LumaPhoto.slots(1)[0];Zt.width=Math.round(tt*Ae.w),Zt.height=Math.round(ht*Ae.h);let Te=Zt.getContext("2d");Te.putImageData(ye,-Math.round(Ae.x*tt),-Math.round(Ae.y*ht));let on=y.querySelector("[data-photo-overview]");if(on){on.width=tt,on.height=ht,on.style.cssText="width:100%;max-height:260px;object-fit:contain";let Ie=on.getContext("2d");Ie.putImageData(ye,0,0),M.circle&&(Ie.globalCompositeOperation="destination-in",Ie.beginPath(),Ie.arc(tt/2,ht/2,tt/2,0,2*Ve),Ie.fill(),Ie.globalCompositeOperation="source-over"),LumaPhoto.outlineSelection(Ie,tt,ht,ne,c.photoLayout,D)}M.circle&&ne===1&&(Te.globalCompositeOperation="destination-in",Te.beginPath(),Te.arc(tt/2,ht/2,tt/2,0,2*Ve),Te.fill());let Re=c.colour?1:c.band*tt/M.lightWidth;if(Te.globalCompositeOperation="source-over",Te.strokeStyle="#e6be78",Te.lineWidth=1.6,M.circle&&ne===1?(Te.beginPath(),Te.arc(tt/2,ht/2,tt/2-Re,0,2*Ve),Te.stroke()):ne===1&&!M.fan&&Te.strokeRect(M.tube?-4:Re,Re,M.tube?Zt.width+8:tt-2*Re,ht-2*Re),M.fan){let Ie=M.fan,Ke=tt/Ie.W,He=tt/2,Fn=ht*(1+Ie.yb/Ie.H),ui=Math.min(Ie.A/2+.6/Ie.r0,Ve/2);for(let Xe of[Te,on?.getContext("2d")].filter(Boolean))Xe.save(),Xe.beginPath(),Xe.rect(0,0,tt,ht),Xe.arc(He,Fn,Ie.R*Ke,-Ve/2-ui,-Ve/2+ui),Xe.arc(He,Fn,Ie.r0*Ke,-Ve/2+ui,-Ve/2-ui,!0),Xe.closePath(),Xe.fillStyle="rgba(20,28,38,.62)",Xe.fill("evenodd"),Xe.restore()}}return{w:tt,h:ht,p:Rt,rgb:bt}}let it=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function ft(N=!1){if(!U||lt||nt){v===1&&$(!0);return}let V=$(!0);try{H?.show(c,U,F,E,V,N)}catch(W){console.error(W),Dt("Preview failed. "+W.message)}}function pt(){O(),u("save").disabled=!!gt,u("panel").inert=!!gt,u("tabs").inert=!!gt;for(let W of["reset","load","printFiles","guide","check"])u(W).disabled=!!gt;let N=nt||U?.issues?.join(" \xB7 "),V=M.cutError;u("status").className="status "+(lt?"wait":N||V?"error":""),u("sceneWait").hidden=!lt,u("status").querySelector("span").textContent=lt?"Checking part fit\u2026":N?"Check the layout before printing":V?"Review the light fit":M.fan?"Fan parts ready \xB7 print the fit test first":U.checks+" fit checks \xB7 No overlaps found";for(let W of n.querySelectorAll("[data-dl]"))W.disabled=!!gt||R&&["stl","3mf","picture","photo3mf","proof"].includes(W.dataset.dl)||!!V&&["3mf","frame","stl"].includes(W.dataset.dl)||(lt||!!N)&&!["test","picture"].includes(W.dataset.dl);u("checks")&&(u("checks").textContent=lt?"Rebuilding geometry\u2026":N||V||(M.fan?M.fan.n+" blades, one pin, one cap and one clip"+(M.fan.stand?", plus the stand. ":". ")+"Print the fit test first: the blades must turn freely and the cap must snap on.":"")||U.parts.length+1+" printable parts. "+U.checks+" pair checks passed. "+(M.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function ut(){if(clearTimeout(Ct),mt?.terminate(),M.fan){mt=null,lt=!1,nt=Uc(c).join(" "),U={fan:!0,parts:[],refs:[],ribs:[],issues:[],checks:0},nt?Dt(nt):ft(!0),pt(),O();return}lt=!0,nt="",pt(),Ct=setTimeout(()=>{let N=mt=new Worker(it);function V(W){mt===N&&(N.terminate(),mt=null,lt=!1,nt=W.error||"",U=W.data||null,nt?Dt(nt):ft(!0),pt(),O())}N.onmessage=W=>V(W.data),N.onerror=W=>V({error:W.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),N.postMessage({kind:"show",p:c})},95)}function xt(){gt?.terminate(),gt=null,u("task").hidden=!0,pt()}function ct(N,V){return new Promise(async(W,tt)=>{let ht=gt=new Worker(it);pt(),ht.onmessage=({data:bt})=>{if(gt===ht){if(bt.status){f(bt.status,bt.progress);return}ht.terminate(),bt.error?tt(Error(bt.error)):W(bt)}},ht.onerror=bt=>{gt===ht&&(ht.terminate(),tt(Error(bt.message||"Export failed. Try a coarser image spacing.")))};try{if(await d(),gt!==ht)return;if(N==="save"){z(),ht.postMessage({kind:N,p:c,photo:Q,photos:A.map(Xt=>Xt.src),checks:e,waitingForPhoto:R});return}if(N==="bundle"){ht.postMessage({kind:N,p:V,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},V.files.map(Xt=>Xt.data));return}let bt=null;if(!["test","frame","standmf","stand","fantest"].includes(N)&&!(N==="3mf"&&c.colour)){let Xt=st(!1);for(;;){let Rt=Xt.next();if(Rt.done){bt=Rt.value;break}if(f("Sampling image",Math.round(3+9*Rt.value)),await d(),gt!==ht)return}}ht.postMessage({p:c,img:bt,kind:N,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},bt?[bt.p.buffer,...bt.rgb?[bt.rgb.buffer]:[]]:[])}catch(bt){gt===ht&&tt(bt)}})}async function _t(N){if(!gt){f(N==="save"?"Collecting settings":"Preparing export",2);try{let V=await ct(N);xt(),p(V.name,V.file)}catch(V){xt(),Dt(V.message)}}}async function Ut(){if(!gt){if(R){Dt("Choose the original photo first.");return}if(lt||nt||U?.issues?.length||M.cutError){Dt("Check the layout before downloading everything.");return}f("Preparing export",2);try{let N=globalThis.LumaSettings.slicer==="stl",V=M.fan?["fan"]:[N?"stl":"3mf",...c.colour?["photo3mf"]:[]],W=[];for(let Xt of V){let Rt=await ct(Xt);W.push({name:"Print files/"+Rt.name,data:await Rt.file.arrayBuffer()})}let tt=await ct("save");W.push({name:"Design/Luma_"+tt.name,data:await tt.file.arrayBuffer()});let ht=Je[c.shape],bt=await ct("bundle",{files:W,photos:A.map(Xt=>Xt.src),title:ht,readme:globalThis.LumaSettings.everythingNotes(ht+" \xB7 Simple DIY",!0,A.length)});xt(),p(bt.name,bt.file)}catch(N){xt(),Dt(N.message)}}}function Ft(){if(!A.length)return"";let N=(c.photoEdits||[]).map((V,W)=>W===D?{zoom:c.zoom,rotation:c.rotation}:V);return LumaPhoto.softNote(A.map(V=>V.img),N,M.lightWidth,M.lightHeight,c.photoLayout,"box warn")}let At=()=>'<div id="lowRes">'+Ft()+"</div>",Jt=()=>globalThis.LumaSettings.everything();function qt(){let N=globalThis.LumaSettings.slicer==="stl",V=[["Picture",c.colour?"Separate colour file":"Included"],[M.tea?c.frame?"Frame":"No frame":"Housing, diffuser and rim",M.tea?"":(U?.parts?.length||"")+" parts"],["Stand",M.tea?"LED tea-light":(M.tube?yn:gn)[c.stand]]];return globalThis.LumaSettings.fileList(V,N?"ZIP with one STL per part and the build guide":pi(c).large?"ZIP with one 3MF per part":"One ready 3MF project, one plate per part")}function Ot(){u("return").hidden=F===0,u("light").hidden=![0,1,4,6,7].includes(F),u("views").innerHTML=ra(!!M.tea,M.tube,!!M.fan).map(([W,tt])=>'<button data-mode="'+W+'"'+C(F===W)+">"+tt+"</button>").join(""),u("tabs").innerHTML=Fr.map(([W,tt])=>'<button data-tab="'+W+'" aria-pressed="'+(v===W)+'"'+C(v===W)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[Fr.findIndex(([ht])=>ht===W)][0])+"<span>"+tt+"</span></button>").join(""),u("eyebrow").textContent="0"+(c.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER","SPHERE","FOLDING FAN"][c.shape],u("family").textContent=Je[c.shape]+"  \xB7  "+(M.fan?Pr[M.fan.tip]:_n[c.style]),u("light").setAttribute("aria-pressed",String(E)),u("light").lastElementChild.textContent=E?"Lamp on":"Lamp off";let N=Y(),V=[["Assembled lamp",M.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",M.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],c.fastener?["Five recessed M3 screws",M.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",M.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(M.route)+" \xB7 "+globalThis.Wind.details(M.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(M.route)+(c.kit?" \xB7 Check the plug and cable bend before fixing the disc.":M.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(M.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",M.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",E?"Simulated backlight through the relief and "+(c.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",M.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":c.colour&&!c.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":c.vertical?c.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(M.tube?yn:gn)[c.stand]+(M.tube?" base":" stand"),We()+" Drag to rotate. Select Lamp to return."]][F];M.tea&&F!==7&&F!==8&&(V=[F===9?"LED tea-light "+(M.tube?"base":"stand"):c.frame?"Open-frame picture":"Frameless picture",(c.frame?"The open frame sits in its matching tea-light stand.":M.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+M.route.name+". "+On]),M.fan&&(V={0:["Folding fan",M.fan.n+" separate blades turn on one pin. No frame. Drag to rotate."],1:["The picture side","Your photo runs across all blades. Neighbouring blades overlap a little, which shows as a fine darker line."],6:["Fan parts","Blades, pin, snap-on cap, open-angle clip"+(M.fan.stand?" and stand":"")+", laid out beside each other."],7:["Picture relief",E?"Simulated light from behind the blades. Switch off to inspect the surface.":"Dark areas print thicker. Switch on the light to see the picture."]}[F]||["Folding fan",""]),u("viewTitle").textContent=V[0],u("caption").textContent=V[1],u("metric").textContent=M.fan?"R "+M.fan.R+" mm \xB7 "+M.fan.n+" blades":M.tea?Tt()+" mm":F===9?"Fits "+N+" mm":(F>=7?Tt():N)+" mm"}function Y(){return M.fan?[M.fan.width,M.fan.height,M.fan.thick].map(Me).join(" \xD7 "):(M.round?"\xD8 ":"")+[2*M.A,...M.round?[]:[2*M.B],M.tube?M.zt+3.75:M.F].map(Me).join(" \xD7 ")}function Tt(){return(M.round?"\xD8 ":"")+M.w+(M.circle?"":" \xD7 "+M.h)}let K=(N,V,W)=>'<button data-key="'+N+'" data-val="'+V+'"'+C(c[N]===V)+">"+W+"</button>",rt=(N,V,W=tt=>tt)=>'<div class="segment">'+V.map(tt=>K(N,tt,W(tt))).join("")+"</div>";function dt(N,V,W="mm"){let[tt,ht,bt]=Pt[N];return N==="band"&&M.tube&&(tt=5),"<label>"+V+'<div class="num"><input type="number" id="'+N+'" min="'+tt+'" max="'+ht+'" step="'+bt+'" value="'+c[N]+'"><span>'+W+"</span></div></label>"}let yt=(...N)=>'<div class="two">'+N.join("")+"</div>",kt=(N,V)=>'<label class="field"><span>'+V+'</span><input type="range" id="'+N+'" min="'+Pt[N][0]+'" max="'+Pt[N][1]+'" step="'+Pt[N][2]+'" value="'+c[N]+'"><output id="o'+N+'">'+c[N]+"</output></label>",ee=(N,V,W,tt=ht=>ht)=>'<label class="field">'+W+'<select id="'+N+'">'+V.map(ht=>'<option value="'+ht+'"'+m(c[N]===ht)+">"+tt(ht)+"</option>").join("")+"</select></label>",jt=(N,V)=>'<div class="result"><span>'+N+"</span><b>"+V+"</b></div>",Mt=(N,V,W)=>'<div class="between"><h3>'+N+"</h3>"+(V?'<button class="link" id="'+W+'">'+V+"</button>":"")+"</div>",Et=N=>'<p class="note">'+N+"</p>",Ee=(N,V,W=!1)=>'<button class="full '+(W?"primary":"secondary")+'" data-dl="'+N+'">'+V+" \u2193</button>",$e=(N,V)=>'<label class="checkline"><input type="checkbox" id="'+N+'" '+(c[N]?"checked":"")+">"+V+"</label>";function hn(){let N=pi(c);return N.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':N.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function We(){return c.stand===11?M.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+Me(M.circle?1.3*M.A:1.97*M.A)+" mm wide \xD7 "+Me(Math.max(M.F+10,(M.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":c.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][c.stand-8]+" Check balance at the chosen dimensions.":(M.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[c.stand]}function Ii(){let N=M.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return N.push(...M.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(V,W)=>"M"+(7+W*6)+" 9q"+(W<4?5:-5)+" 9 0 17h3q"+(W<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((V,W)=>"M"+(5+5*W)+" 27v-"+V+"h3v"+V+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),N.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),N.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+N.map((V,W)=>K("stand",W,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+V+'"/></svg>'+(M.tube?yn:gn)[W])).join("")+"</div>"}function wn(){return globalThis.LumaSettings.colourControls(c,{heading:N=>Mt(N,"Reset","resetColour"),segments:(N,V)=>rt(N,V.map(([,W])=>W),W=>V.find(([,tt])=>tt===W)[0]),range:(N,V)=>N==="pitch"?ee(N,G.pitch,V,W=>W.toFixed(2)+" mm"):kt(N,V),checkbox:$e,note:Et,proof:'<div class="box"><b>Try all three on one strip</b>'+Ee("proof","Colour test strip \xB7 3MF")+"</div>"})}function Li(){return Mt("Choose picture type","Reference settings","preset")+'<div class="segment">'+K("colour",0,"Monochrome")+K("colour",1,"Full colour")+"</div>"+(c.colour&&(M.tube||c.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(c.colour?wn():Et(M.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function os(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+kt("exposure","Intensity")+kt("scatter","Scattering")+Et("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function Ys(){return Mt("Picture setup","Print view \u2197","bed")+(M.tube?Et("Upright on the bottom ring. Check brim and seam placement.")+(c.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):c.colour&&!c.vertical?Et("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):rt("vertical",[!0,!1],N=>N?"Vertical":"Flat")+(c.vertical?$e("brace","Include four removable braces")+Et("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function as(){return Mt("File size")+rt("compact",[!0,!1],N=>N?"Compact":"Original")+Et(c.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(c.colour&&c.compact?$e("cluster","Group colour dots for smaller files")+Et(c.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function Sr(){return globalThis.LumaSettings.slicer==="stl"&&!c.colour?"":Ee("photo3mf",c.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function Di(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function $o(N){let V=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',N];return Mt("Lamp shape")+'<div class="cards">'+Je.map((W,tt)=>K("shape",tt,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+V[tt]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+W+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][tt]+"</small>")).join("")+"</div><hr>"}function Ko(){let N=M.fan,V=globalThis.LumaSettings.slicer==="stl";return globalThis.LumaSettings.fileList([["Blades",N.n+" \xB7 numbered"],["Pin, cap and clip","One plate"],["Stand",N.stand?"Fan stand":"No stand"]],V?"ZIP with one STL per plate and the build notes":"One ready 3MF project, one plate per group")}function Tr(){return Mt("Light preview")+'<div class="segment" role="group" aria-label="Light preview">'+[["Daylight",0],["Warm white",1],["Off",2]].map(([N,V])=>'<button data-glow="'+V+'"'+C(V===2?!E:E&&c.glow===V)+">"+N+"</button>").join("")+"</div>"+Et("The preview colour is an estimate. Your lamp or bulb decides the real colour.")}function k(){let N=M.fan,V=globalThis.LumaSettings.slicer;return v===0?Mt("Fan size")+yt(dt("fanR","Fan radius"),dt("fanBlades","Blades",""))+yt(dt("fanAngle","Opening","\xB0"),"<div>"+Et("10\u201315 blades \xB7 120\u2013160\xB0.")+"</div>")+Mt("Blade tip")+rt("fanTip",[0,1,2,3],W=>Pr[W])+'<div class="box">'+jt("Open fan",Me(N.W)+" \xD7 "+Me(N.H)+" mm")+jt("One blade",Me(N.bladeW)+" \xD7 "+Me(N.bladeL)+" mm")+jt("Stack on the pin",Me(N.S)+" mm")+jt("Frame","None \xB7 frameless")+"</div>"+Et("The blades are the picture. They fold together on one pin and open again in the same order.")+hn()+Mt("Stand","Edit stand \u2197","standSettings")+Et(N.stand?"Two-arm fan stand":"No stand")+"<hr>"+Mt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(Q?"Add photos":"Add your own photo")+"</button>":v===2?Mt("Frame")+Et("The fan has no frame. A pivot pin, a snap-on cap and a snap-on clip hold the blades.")+"<hr>"+Mt("Colours")+'<div class="colors"><label><input id="col3" type="color" value="'+c.cols[3]+'">Blades</label><label><input id="col0" type="color" value="'+c.cols[0]+'">Pin, clip and stand</label></div>'+Et("Use translucent white for the blades."):v===6?Mt("Stand")+rt("fanStand",[!0,!1],W=>W?"Fan stand":"No stand")+Et(N.stand?"A flat base with two slotted arms carries the two outer blades, so the open fan stands on its own. Base "+Me(2*(N.ra+30))+" \xD7 "+Me(N.depth)+" mm. Check that it stands firmly.":"No stand: lean the open fan safely or hold it against the light."):v===4?Tr()+Mt("Lighting")+Et("The fan has no built-in light. Place it in front of a window or a lamp and use Lamp on to preview it.")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p>'+kt("dimmer","Preview brightness"):s?Di()+Mt("Fan assembly")+["Print the fit test first: two plain blades, the pin and the cap.","Put the pin through blade 1 from the back. Add the blades in the order of their numbers, picture side towards you: even numbers to the right, odd numbers to the left.","Press the cap onto the split end of the pin until it snaps.","Open the fan and press the clip onto the pin head from the back. Pull it off to fold the fan.",...N.stand?["Lower the open fan into the stand: the two outer blades sit in the two arms."]:[]].map((W,tt)=>"<p><b>"+(tt+1)+".</b> "+W+"</p>").join("")+'<p class="note warn">Keep the fan away from candles, open flames and hot lamps.</p><button id="fanNotes" class="link">Save the build notes \u2193</button>':Di()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Mt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+Ko()+hn()+Ee("fan",V==="stl"?"Fan STL kit + notes (ZIP)":"Fan kit 3MF",!0)+Ee("fantest",V==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF")+Jt()+Et("Monochrome \xB7 blades print flat with 0.10 mm layers and 100% infill. Select your installed printer and filament presets. No G-code.")+Et("These parts have not been test printed for your printer. Print the fit test first.")+'<button id="fanNotes" class="link">Save the build notes \u2193</button>'}function q(N){return Mt("Picture",Q||R?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(R?"Choose original photo":Q?"Add photos":"Upload a photo")+"</button>"+I()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+Et("The shaded area lies outside the blades and is not printed. A wide photo fills the open fan best.")+At()+"<hr>"+Mt("Crop","Reset crop","resetCrop")+kt("zoom","Zoom")+kt("dx","Horizontal")+kt("dy","Vertical")+rt("rotation",G.rotation,V=>V+"\xB0")+'<div class="two">'+["mirror","invert"].map((V,W)=>'<button data-key="'+V+'" data-val="'+!c[V]+'"'+C(c[V])+">"+["Mirror","Invert tones"][W]+"</button>").join("")+"</div>"+Mt("Image tones","Reset this photo","resetPhoto")+kt("brightness","Brightness")+kt("contrast","Contrast")+kt("gamma","Gamma")+"<hr>"+Mt("Thickness")+yt(dt("lo","Lightest"),dt("hi","Darkest"))+Et("Thinner blades keep the stack on the pin short. Dark pixels print thicker.")+'<button id="review" class="primary full">Review print files \u2192</button>'}function Z(N=!1){B();let V=N?0:y.scrollTop,W=N?[]:[...y.querySelectorAll("details[open] summary")].map(Rt=>Rt.textContent);Ot();let tt=Bn(c,!1),ht=an(c),bt="",Xt='<path d="M23.5 35 6 17a24 24 0 0 1 35 0Z"/><path d="M23.5 35 14 10M23.5 35V8M23.5 35 33 10"/>';if(M.fan&&v!==1)bt=(v===0&&!t?$o(Xt):"")+k();else if(M.fan)bt=q(tt);else if(v===0){let Rt=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>','<ellipse cx="23.5" cy="5" rx="9" ry="2.6"/><path d="M14.5 5C2 12 2 27 14.5 33c0 3.5 18 3.5 18 0C45 27 45 12 32.5 5M5.5 19c0 6 36 6 36 0"/>',Xt];bt=(t?"":Mt("Lamp shape")+'<div class="cards">'+Je.map((Zt,ye)=>K("shape",ye,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+Rt[ye]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+Zt+"<small>"+["Rectangle","Circle","Cylinder","Sphere","Folding fan"][ye]+"</small>")).join("")+"</div><hr>")+Mt("Lithophane size",M.round?"":c.lock?"Unlock ratio":"Lock ratio","lock")+(M.tube?yt(dt("diam","Edge diameter"),dt("tall","Height")):M.circle?'<div class="two">'+dt("d","Diameter")+"<div>"+Et("The image crops to a circle.")+"</div></div>":yt(dt("w","Width"),dt("h","Height")))+(M.cutError?'<div class="box warn">'+M.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+Et("80\u2013350 mm per picture dimension."+(M.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(M.tea?jt("Frame",c.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):jt("Housing, no stand",Y()+" mm"))+jt("Picture edge",c.edge+" mm")+(M.tube?jt("Wrap length",Me(M.lightWidth)+" mm"):"")+"</div>"+hn()+(M.tea?"":Yt())+Mt("Lighting","Change lighting \u2197","cutEdit")+Et(globalThis.Wind.label(M.route))+Mt("Stand","Edit stand \u2197","standSettings")+Et(M.tea?M.tube?"LED tea-light ring base":"LED tea-light stand":(M.tube?yn:gn)[c.stand])+"<hr>"+Mt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(Q?"Add photos":"Add your own photo")+"</button>"+(M.tea?"":"<details><summary>Light and cable fit</summary>"+Be()+"</details>")}else if(v===1)bt=Mt("Picture",Q||R?"Clear photos":"Reset edits","sample")+'<button class="upload full" id="pick">'+(R?"Choose original photo":Q?"Add photos":"Upload a photo")+"</button>"+I()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+At()+Li()+os()+Et((M.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(c.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+wt(tt)+"<hr>"+Mt("Crop","Reset crop","resetCrop")+kt("zoom","Zoom")+kt("dx","Horizontal")+kt("dy","Vertical")+rt("rotation",G.rotation,Rt=>Rt+"\xB0")+'<div class="two">'+["mirror","invert"].map((Rt,Zt)=>'<button data-key="'+Rt+'" data-val="'+!c[Rt]+'"'+C(c[Rt])+">"+["Mirror","Invert tones"][Zt]+"</button>").join("")+"</div>"+Mt("Image tones","Reset this photo","resetPhoto")+(c.colour?kt("blend","Colour dither")+Et("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+kt("brightness","Brightness")+kt("contrast","Contrast")+kt("gamma","Gamma")+"<hr>"+Mt("Thickness and border")+yt(dt("lo","Lightest"),dt("hi","Darkest"))+yt(dt("edge","Edge thickness"),dt("band","Flat border"))+Et(M.tea&&c.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":M.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+Ys(),bt+='<button id="review" class="primary full">Review print files \u2192</button>';else if(v===6)bt=Mt("Stand",F===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(M.tea?'<div class="box"><b>'+(M.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(c.frame?"The stand seat follows the selected open frame.":M.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+Et("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':Ii()+Kt()+Et(We()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(v===2&&M.tea){let Rt=c.matchBase?0:c.standInk;bt=Mt(c.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...c.frame?[0]:[],Rt,3])].map(Zt=>'<label><input id="col'+Zt+'" type="color" value="'+c.cols[Zt]+'">'+(Zt===3?"Picture":Zt===0&&c.frame?Rt===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+Et("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+Et("Use translucent white for the picture.")}else if(v===2){let Rt=c.style===1?c.pin:c.style===2?c.tide:1,Zt=["","","","wood","metal","marble"][c.style],ye=[c.cols[0],"linear-gradient(0deg,"+c.cols[0]+" 40%,"+c.cols[1]+" 40% 53%,"+c.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+c.cols[0]+" 42%,"+c.cols[1]+" 44% 64%,"+(c.tide>2?c.cols[2]:c.cols[0])+" 66% 80%,"+c.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],Tn=de=>'<div class="grid">'+de.map(ne=>K("style",ne,'<i style="background:'+ye[ne]+'"></i>'+_n[ne])).join("")+"</div>";bt=Mt("Colour patterns")+Tn([0,1,2])+Mt("Material finishes")+Tn([3,4,5])+"<hr>",Rt>1&&(bt+=Mt("Frame colours")+rt(c.style===1?"pin":"tide",[2,3,4],de=>de+" colours")+Et(Rt===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),Zt&&(bt+=Mt(_n[c.style]+" texture")+rt("grain",[0,1,2],de=>Ir[c.style-3][de])+ee("texture",[.65,1,1.35],"Cut depth",de=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(de)])+$e("smoothBack","Smooth rear face \xB7 faster slicing")+(M.tube?$e("smoothCap","Smooth cap face \xB7 faster slicing"):"")+Et(M.tube?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":c.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+Mt(_n[c.style]+" finish")+rt(Zt,[0,1,2],de=>Zs[c.style-3][de][0])+$e("monoView","Use a single custom filament colour")+Et("Custom colour turns off the simulated material and keeps the printed relief.")),Zt||(bt+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+zt.map(([de],ne)=>'<option value="'+ne+'">'+de+"</option>").join("")+"</select></label>"),bt+='<div class="colors">'+[0,1,2,3].filter(de=>de===3||(!Zt||c.monoView)&&de<Rt).map(de=>'<label><input id="col'+de+'" type="color" value="'+c.cols[de]+'">'+["Body","Accent","Outer band",Rt===4?"Light + stripe":"Light parts"][de]+"</label>").join("")+"</div>"+Et("Use translucent white for the picture and diffuser.")+$e("matchBase","Match stand to frame")+(c.matchBase?"":ee("standInk",[1,2,3],"Stand filament",de=>"Slot "+(de+1)+" \xB7 "+c.cols[de])+(c.standInk>=Rt&&c.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+c.standInk+'" value="'+c.cols[c.standInk]+'"></label>':"")+Et("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+jt("Distinct filaments",new Set(ht).size+" of 4")+jt("Frame finish",_n[c.style])+"</div>"}else v===4?bt=Tr()+Be():v===3&&s?bt=Di()+h():bt=Di()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+Mt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+a()+((M.tube||c.vertical)&&c.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+Mt(c.colour?M.tube||c.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+Ys()+as()+hn()+qt()+(globalThis.LumaSettings.slicer==="stl"?Ee("stl","Complete STL kit + guide",!0):Ee("3mf",pi(c).large?"Individual 3MFs \xB7 ZIP":M.tea?c.frame?"Frame + stand"+(c.colour?"":" + picture")+" 3MF":c.colour?"Stand 3MF":"Stand + picture 3MF":c.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0))+Jt()+Mt("Single parts and tests")+Sr()+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':c.colour||M.tea?"":Ee("frame",pi(c).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF"))+(M.tea?"":Ee("test",globalThis.LumaSettings.slicer==="stl"?"Fit test STLs (ZIP)":"Fit test 3MF"))+(!M.tea&&c.style>=3?Et(M.tube?"If slicing is slow, use Finish to smooth the cap or rear face.":c.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(ya(c)?Et("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(_a(c)?Et("The Simple stand uses automatic "+(M.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+Mt("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':'<button class="secondary full" data-dl="standmf">Stand 3MF \u2193</button>')+Et("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(pi(c).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(c.colour?Et("Selected colour profile \xB7 "+js[c.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(M.tube||c.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+Et(M.tea&&c.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":M.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+wt(tt)+"<hr>"+Be()+"<hr>"+Mt("Assembly notes")+Et(M.tea?(c.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+On:c.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';R&&[0,1,3].includes(v)&&(bt='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(v===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+bt),v===2&&!M.fan&&(bt=Mt("Frame")+rt("frame",[!0,!1],Rt=>Rt?"Frame":"Frameless")+Et(c.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+bt),y.innerHTML=bt+globalThis.LumaSettings.stepNav(Fr,v);for(let Rt of y.querySelectorAll("details"))W.includes(Rt.querySelector("summary")?.textContent)&&(Rt.open=!0);y.scrollTop=V,J(),v===1&&($(!0),ot()),(U||lt||nt)&&pt()}function ot(){let N=u("thumb");N&&LumaPhoto.bind(N,()=>({zoom:c.zoom,xOffset:c.dx,yOffset:c.dy}),V=>{c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),V.x!==void 0&&(c.dx=g(V.x,-1,1)),V.y!==void 0&&(c.dy=g(V.y,-1,1)),V.zoom!==void 0&&(c.zoom=g(V.zoom,.05,5)),z();for(let W of["zoom","dx","dy"])u(W)&&(u(W).value=c[W]),u("o"+W)&&(u("o"+W).textContent=c[W].toFixed(2));ft()})}function J(){let N=u("sourceNote");if(!N)return;let V=Bn(c);if(!Q){N.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let W=c.rotation%180!==0?j.height:j.width,tt=c.rotation%180!==0?j.width:j.height,ht=Math.max(V.m/W,V.n/tt)*c.zoom;N.classList.toggle("short",ht>1.003),N.textContent="Photo after crop \xB7 "+Math.round(V.m/ht)+" \xD7 "+Math.round(V.n/ht)+" px. "+(ht>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function wt(N){let V=G.pitch,W=Xt=>Xt.toFixed(2)+" mm"+(Xt===.06?" \xB7 Finest":Xt===.08?" \xB7 Very fine":Xt===.1?" \xB7 Fine":c.colour&&Xt===.22?" \xB7 Reference":""),tt=N.m*N.n,ht=c.colour?Zn(c):null,bt=ht?Wr(c,ht)[0]*ht.u/ht.m:0;return Mt("Image resolution")+rt("nozzle",[.4,.2],Xt=>Xt.toFixed(1)+" mm nozzle")+ee("pitch",V,"Sample spacing",W)+'<div class="box hdBox"><div class="result"><span>'+(c.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+N.m+" \xD7 "+N.n+"</span></div>"+jt("Image samples",(tt/1e6).toFixed(2)+" million")+(ht?jt("Colour patch","\u2248 "+bt.toFixed(2)+" mm"):"")+jt("Effective spacing","\u2248 "+N.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(c.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(v===1?a():"")+Et("0.06 mm is the finest image spacing. Layer height is separate."+(c.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(tt>35e5?" Large files can take several minutes to build and slice.":""))+(c.nozzle===.2?$e("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(c.nozzle!==.2||!c.x1?Et("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Nt(){return'<div class="segment">'+[0,1,2].map(N=>c.frame===!1&&N<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][N]+"</button>":K("kit",N,["USB strip","USB puck","LED tea light"][N])).join("")+"</div>"}function Ht(){return Mt("Lighting")+Nt()+'<div class="box warn"><b>'+(c.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+On+"</p></div>"+Et(c.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(M.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+Mt("LED tea lights")+rt("teaCount",[0,1,2,3,4],N=>N||"Auto")+Et(M.cutError||M.tea.count+" LED tea light"+(M.tea.count===1?"":"s")+" \xB7 "+M.tea.max+(M.tea.max===1?" fits":" fit")+" by width."+(M.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(M.tube?dt("teaD","LED diameter"):yt(dt("teaD","LED diameter"),dt("teaGap","Rear spacing")))+Et("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(M.w,M.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+kt("dimmer","Preview brightness")}function Wt(){let N=new Map;return'<label class="field">Cut interval<select id="cut">'+G.cut.map(V=>'<option value="'+V+'"'+m(!c.manualCut&&c.cut===V)+">"+V+" mm</option>").join("")+'<option value="custom"'+m(c.manualCut)+">Custom</option></select></label>"+(c.manualCut?dt("customCut","Distance between cut marks")+Et("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+M.route.capacity+" mm."):"")+(M.cutError?'<div class="box warn">'+M.cutError+"</div>":"")}function $t(){return M.route.sparse||!c.kit&&!M.tube&&Math.max(M.w,M.h)>2.8*M.route.outer?Et("The edges may look dim. Check illumination before printing the final picture."):""}function Kt(){return c.stand<8||c.stand===11?"":'<div class="box">'+(M.tube?kt("baseWidth","Foot spread \xB7 %"):kt("baseWidth","Width \xB7 %")+kt("baseDepth","Foot depth \xB7 mm"))+(c.stand===8?"":kt("baseRise","Stand height \xB7 mm")+kt("stem","Stem thickness \xB7 mm")+kt("lean","Lean \xB7 %")+(c.stand===9?kt("branch","Branch spread \xB7 %"):""))+"</div>"}function Yt(){return Mt("Back attachment")+Et("M3 screws \xB7 required for LED-lit frames")+Et("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function he(){if(M.tube)return"";let N=globalThis.Wind,V=M.route;return Mt("LED layout")+ee("routing",G.routing,"Route",W=>N.layouts[W])+Et("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(c.routing===0||c.routing>=3?ee("axis",G.axis,"Direction",W=>["Auto","Vertical","Horizontal"][W])+dt("spacing","Target row spacing"):"")+dt("margin","Edge clearance")+(c.routing===4?Mt("Electrical connection")+rt("join",[0,1],W=>W?"Solderless":"Solder wires")+Et("Unplug and check polarity. "+N.alt)+(c.join?yt(dt("plugW","Connector width"),dt("plugL","Connector length"))+dt("plugH","Connector height"):"")+ee("wireHold",G.wireHold,"Wire retention",W=>N.wireNames[W])+dt("wireD","One insulated wire \xD8"):"")+(c.routing===4||c.mounts?dt("slack","Print clearance"):"")+(V.error?Et(V.error):'<div class="box"><b>'+N.label(V)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-M.A,-M.B,2*M.A,2*M.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+N.diagram(V,M.tape)+'<path d="M0 '+-V.lead.at(-1)[1]+"V"+M.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+N.details(V)+"</div>")}function ge(){return Mt("Strip mounting")+ee("mounts",M.tube?[1,0]:[1,2,3,0],"Retention",N=>globalThis.Wind.mountNames[N])+(c.mounts?kt("clipStep","Clip spacing \xB7 mm")+kt("clipLift","Height above strip \xB7 mm")+kt("grip","Edge grip \xB7 mm")+Et("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):Et("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function be(){return!M.tube&&c.routing===4?"":Mt("Turn count")+rt("turnCount",[0,c.turnCount||3],N=>N?"Choose count":"Auto count")+(c.turnCount?dt("turnCount","Selected turns",""):"")+Et("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function Be(){return M.tea?Ht():Mt("USB lighting","See inside \u2197","inside")+Nt()+Et("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(c.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+kt("dimmer","Preview brightness")+dt("fit","Fit per side")+ee("gap",G.gap,"Light gap",N=>N+" mm"):'<div class="box"><b>'+Oi(M.tube)+"</b>"+globalThis.Wind.supplies(M.tube).map(([N,V,W])=>'<p><a class="link" href="'+N+'" target="_blank" rel="noopener noreferrer">'+V+" \u2197</a><br>"+W+"</p>").join("")+"</div>"+kt("dimmer","Preview level \xB7 1\u201310")+Et("The slider simulates the light. Use the inline dimmer on the actual strip.")+$t()+yt(dt(M.tube?"tape":"flatW","Strip width"),dt(M.tube?"ledH":"flatH","Mounted height"))+dt("fit","Fit per side")+Wt()+ee("gap",G.gap,"Minimum light gap",N=>N+" mm")+yt(dt("length","Available strip"),dt("bend","Min. bend radius"))+he()+be()+ge()+Ee("test","Print a small fit test")+'<div class="box">'+jt(M.route.joins?.length?"Total cut length":"One continuous piece",M.cutError?"Check fit":M.total+" mm")+jt("Full intervals",Math.round(M.total/c.cut))+jt("Mounts",M.route.clips.length)+jt("Turns",M.route.turns)+jt("Pitch",M.route.pitch+" mm")+jt("Unused",Me(c.length-M.total)+" mm")+(M.tube?"":jt("Actual clearance to diffuser",Me(M.dz-2.1-M.thick)+" mm"))+"</div>"+Et(globalThis.Wind.caution+" "+globalThis.Wind.note)+Et(M.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(c,M.route)))}function se(N,V){if(N==="turnCount"&&(V=Math.round(V)),(N==="w"||N==="h")&&c.lock){let tt=N==="w"?"h":"w",ht=c[tt]/c[N],bt=g(V*ht,Pt[tt][0],Pt[tt][1]);c[tt]=Math.round(10*bt)/10,V=Math.round(bt/ht*10)/10}if(N==="kit"&&V<2&&c.frame===!1)return;let W=c[N];if(c[N]=V,ie.includes(N)&&(c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),z()),N==="frame"&&V===!1&&(c.kit=2),N==="nozzle"&&c.pitch!==.06&&(c.pitch=c.colour?V===.2?.1:.2:V===.2?.12:.2),N==="colour"&&(c.nozzle=.2,c.x1=!0,c.hi=V?2.5:3.2,c.lo=1,c.edge=c.hi,c.pitch=Math.min(c.pitch,V?.1:.12),c.vertical=Ni(c)||!V,c.brace=!V,F!==7&&(F=0),E=!0),N==="style"&&(c.grain=0),N==="shape"&&(z(),T.active=D,V===4?Object.assign(c,{colour:0,lo:.6,hi:2.2}):W===4&&Object.assign(c,{lo:1,hi:3.2,edge:3.2,vertical:!0,brace:!0})),N==="shape"&&(V===2||V===3)&&c.mounts>1&&(c.mounts=1),N==="routing"&&(F=3),N==="shape"&&V<2&&c.band===5&&(c.band=2),N==="shape"&&c.colour&&(c.lo=1),(N==="wood"||N==="metal"||N==="marble")&&(c.monoView=!1),(N==="shape"||N==="stand"||N==="style")&&(F=F===9?9:0),(N==="shape"||N==="style")&&(E=!0),N==="dimmer"){c.dimmer=Math.round(V),E=!0,Ot(),ft();return}[...ie,"pitch","nozzle","lock","x1","glow"].includes(N)||(e.fill(!1),i=-1),P(),Z(),[...ie,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock","glow"].includes(N)?ft():ut()}let Vt=null,Pe=1,le=null,ze=null,ci=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function ke(N){if(!le)return;let{m:V,n:W,rgba:tt,doses:ht,round:bt}=le,Xt=+u("layer").value,Rt=Xt-3;for(let ne of["layer","layerNumber","layerLegend"])u(ne).hidden=!N;for(let[ne,Ae]of[["whole",!N],["layerMode",N]])u(ne).setAttribute("aria-pressed",String(Ae)),u(ne).classList.toggle("active",Ae);u("inspectTitle").textContent=(N?"Material map":"Backlit detail")+" \xB7 "+V+" \xD7 "+W,u("layerNumber").textContent="Layer "+Xt+" \xB7 top Z "+(Xt*.1).toFixed(2)+" mm",u("inspectNote").textContent=N?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let Zt=ce.getContext("2d");if(!N){Zt.putImageData(new ImageData(tt,V,W),0,0);return}ze||(ze=Zt.createImageData(V,W));let ye=ze.data,Tn=[0,0,0,0];for(let ne=0;ne<W;ne++){let Ae=bt?((Math.abs(ne+.5-W/2)+.5)*2/W)**2:0;for(let Te=0;Te<V;Te++){let on=3*(ne*V+Te),Re=4*((W-ne-1)*V+Te);if(!tt[Re+3])continue;let Ie=0;if(Rt>=0&&Rt<7&&(!bt||((Math.abs(Te+.5-V/2)+.5)*2/V)**2+Ae<=1)){let He=ht[on],Fn=He+ht[on+1];Ie=Rt<He?1:Rt<Fn?2:Rt<Fn+ht[on+2]?3:0}Tn[Ie]++;let Ke=ci[Ie];ye[Re]=Ke[0],ye[Re+1]=Ke[1],ye[Re+2]=Ke[2],ye[Re+3]=255}}let de=Tn.reduce((ne,Ae)=>ne+Ae,0);u("inspectNote").textContent="Before slicing \xB7 "+Tn.map((ne,Ae)=>["White","Cyan","Magenta","Yellow"][Ae]+" "+(100*ne/de).toFixed(1)+"%").join(" \xB7 ")+". "+(Xt<=2?"White foundation.":Xt<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),Zt.putImageData(ze,0,0)}u("layer").oninput=()=>ke(!0),u("whole").onclick=()=>ke(!1),u("layerMode").onclick=()=>ke(!0);let Sn=u("detailArea"),ce=u("detailCanvas"),mn=u("inspect");function hi(N,V=!1){let W=Sn,tt=ce,ht=V?.5:(W.scrollLeft+W.clientWidth/2)/Math.max(W.clientWidth,tt.offsetWidth),bt=V?.5:(W.scrollTop+W.clientHeight/2)/Math.max(W.clientHeight,tt.offsetHeight);Pe=N;let Xt=N||Math.min((W.clientWidth-16)/tt.width,(W.clientHeight-16)/tt.height,1);tt.style.width=tt.width*Xt+"px",tt.style.height=tt.height*Xt+"px",tt.style.imageRendering=N===2?"pixelated":"auto",W.scrollLeft=ht*tt.offsetWidth-W.clientWidth/2,W.scrollTop=bt*tt.offsetHeight-W.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Rt,Zt)=>{u(Rt).classList.toggle("active",N===Zt),u(Rt).setAttribute("aria-pressed",String(N===Zt))})}function rn(){if(!c.colour)return;let N=Vt=new Worker(it);ce.style.display="none",u("detailStatus").hidden=!1,u("detailStatus").textContent="Building full-resolution preview\u2026",u("inspectTitle").textContent="Backlit detail",Sn.setAttribute("aria-busy","true"),u("layer").value="3",u("whole").disabled=u("layerMode").disabled=!0;for(let W of["layer","layerNumber","layerLegend"])u(W).hidden=!0;mn.showModal(),Pe=1;function V(W){if(N!==Vt)return;if(N.terminate(),Vt=null,Sn.setAttribute("aria-busy","false"),W.error){u("detailStatus").textContent=W.error;return}u("detailStatus").hidden=!0,ce.style.display="block";let{m:tt,n:ht,rgba:bt}=W;ce.width=tt,ce.height=ht,le={...W,round:M.circle},u("whole").disabled=u("layerMode").disabled=!1,ke(!1),hi(Pe,!0)}N.onmessage=W=>V(W.data),N.onerror=W=>V({error:W.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(Vt===N)try{let W=st(!1);for(;;){let tt=W.next();if(tt.done){let ht=tt.value;u("detailStatus").textContent="Simulating the backlight\u2026",N.postMessage({kind:"inspect",p:c,img:ht},[ht.p.buffer,ht.rgb.buffer]);break}if(u("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*tt.value)+"%",await d(),Vt!==N)return}}catch(W){V({error:W.message})}},0))}mn.addEventListener("close",()=>{Vt?.terminate(),Vt=null,le=ze=null,ce.width=ce.height=1});let Xn=null;ce.onpointerdown=N=>{N.pointerType!=="touch"&&(ce.setPointerCapture(N.pointerId),Xn=[N.clientX+Sn.scrollLeft,N.clientY+Sn.scrollTop])},ce.onpointermove=N=>{Xn&&(Sn.scrollLeft=Xn[0]-N.clientX,Sn.scrollTop=Xn[1]-N.clientY)},ce.onlostpointercapture=()=>Xn=null;let Er=!0;function _e(N,V){F===0&&N!==0&&(Er=E),N===7&&(E=V===!0),N===0&&F!==0&&(E=Er),F=oa(N,!!M.tea,M.tube,!!M.fan),Ot(),ft(!0)}n.addEventListener("keydown",N=>{N.key==="Escape"&&!n.querySelector("dialog[open]")&&F!==0&&_e(0)});function Ar(){for(let N of ie)c[N]=Yn[N]}function Ac(N){return new Promise((V,W)=>{let tt=new FileReader;tt.onload=()=>V(tt.result),tt.onerror=W,tt.readAsDataURL(N)})}function Jo(N){return new Promise((V,W)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(N)){W(Error("Please use PNG, JPG or WebP."));return}let tt=new Image;tt.onload=()=>V(tt),tt.onerror=()=>W(Error("Could not decode the picture.")),tt.src=N})}async function Qo(N,V,W){if(N)try{if(V){let tt=Array.isArray(N)?N:[N],ht=R?[]:A,bt=ht.length;LumaPhoto.checkCount(bt+tt.length),z();let Xt=[];for(let Tn of tt){let de=await Ac(Tn),ne=await Jo(de);Xt.push({src:de,img:ne})}let Rt=R,Zt=Rt&&c.photoEdits?.length?c.photoEdits.map(LumaPhoto.fromDIY):T.edits.slice(0,ht.length);A.splice(0,A.length,...ht,...Xt),T.photos=A,D=bt,T.active=D,j=A[D].img,Q=A[D].src;let ye=()=>LumaPhoto.fromDIY({auto:!0});T.edits=Rt&&Zt.length===A.length?Zt:[...Zt.slice(0,bt),...Xt.map(ye)],c.photoEdits=T.edits.map(LumaPhoto.toDIY),c.photoLayout=T.layout,x(),e.fill(!1),i=-1,R=!1,v=1,F=0,E=!0,Z(!0),ft(!0)}else{let tt=JSON.parse(await N.text());if(tt.luma!==1||!tt.settings)throw Error("Choose a Luma design JSON file.");let ht=w();for(let[Rt,Zt]of Object.entries(tt.settings))Object.hasOwn(Pt,Rt)&&Number.isFinite(Zt)&&(ht[Rt]=g(Rt==="dimmer"||Rt==="turnCount"?Math.round(Zt):Zt,Pt[Rt][0],Pt[Rt][1])),Object.hasOwn(G,Rt)&&G[Rt].includes(Zt)&&(ht[Rt]=Zt),Rt==="pitch"&&typeof Zt=="number"&&Zt<.06&&(ht[Rt]=.06),typeof Yn[Rt]=="boolean"&&typeof Zt=="boolean"&&(ht[Rt]=Zt),Rt==="cols"&&Array.isArray(Zt)&&Zt.length===4&&Zt.every(ye=>typeof ye=="string"&&/^#[a-f0-9]{6}$/i.test(ye))&&(ht.cols=Zt);if(Object.hasOwn(tt.settings,"routing")||(ht.routing=1),Ni(ht)&&ht.mounts>1&&(ht.mounts=1),Object.hasOwn(tt.settings,"frame")||(ht.frame=ht.kit!==2),Object.hasOwn(tt.settings,"fastener")||(ht.fastener=1),tt.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let bt=tt.purpose==="quote";if(W&&!bt)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");ht.photoEdits=LumaPhoto.readEdits(tt.settings.photoEdits);let Xt=bt?W?await Ac(W):"":tt.photo||"";if(LumaPhoto.clearSession(),A=T.photos,D=0,!bt&&Array.isArray(tt.photos)&&tt.photos.length){LumaPhoto.checkCount(tt.photos.length);for(let Rt of tt.photos)A.push({src:Rt,img:await Jo(Rt)});j=A[0].img}else Xt&&(j=await Jo(Xt),A.push({src:Xt,img:j}));T.photos=A,T.layout=ht.photoLayout??0,T.layoutAuto=!1,T.edits=A.length?ht.photoEdits.length===A.length?ht.photoEdits.map(LumaPhoto.fromDIY):A.map(()=>LumaPhoto.fromDIY({auto:!0})):[],A.length&&ht.photoEdits.length!==A.length&&(ht.photoEdits=A.map(()=>Object.fromEntries(ie.map(Rt=>[Rt,ht[Rt]])))),R=bt&&!Xt,e=Array.from({length:10},(Rt,Zt)=>!bt&&tt.version>=13&&tt.checks?.[Zt]===!0),i=-1,Q=A[0]?.src||Xt,c=ht,c.photoEdits=T.edits.map(LumaPhoto.toDIY),c.photoLayout=T.layout,x(),v=bt?1:0,F=0,E=!0,P(),Z(!0),ut()}}catch(tt){Dt(tt.message)}}u("photo").onchange=N=>{Qo(Array.from(N.target.files),!0),N.target.value=""},u("project").onchange=N=>{let V=Array.from(N.target.files);N.target.value="";let W=V.filter(tt=>/\.json$/i.test(tt.name)||tt.type==="application/json");if(W.length!==1||V.length>2){Dt("Select one design JSON and optionally its original photo.");return}Qo(W[0],!1,V.find(tt=>tt!==W[0]))};let Cc=0;y.addEventListener("input",N=>{let V=N.target,W=V.id;if(V.type==="range")c[W]=+V.value,W==="zoom"&&u("lowRes")&&(u("lowRes").innerHTML=Ft()),ie.includes(W)&&(c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),z()),u("o"+W).textContent=V.value,W==="zoom"&&J(),W==="dimmer"&&(E=!0,[0,1,7].includes(F)?Ot():_e(1));else if(V.type==="color")c.cols[+W[3]]=V.value;else return;cancelAnimationFrame(Cc),Cc=requestAnimationFrame(()=>ft())}),y.addEventListener("change",N=>{let V=N.target,W=V.id;if(V.type==="range"&&["grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(W)){let tt=V.closest("details")?.open;se(W,+V.value),tt&&u(W)?.closest("details")&&(u(W).closest("details").open=!0);return}if(V.dataset.check!==void 0){e[+V.dataset.check]=V.checked,Z();return}if(V.type==="checkbox"){se(W,V.checked);return}if(V.type==="number"){let[tt,ht]=Pt[W],bt=V.valueAsNumber;if(!Number.isFinite(bt)){V.value=c[W];return}if(W==="customCut"&&(bt<tt||bt>ht)){V.value=c[W],Dt("Enter a cut interval from 0.01 to 350 mm.");return}let Xt=g(Me(bt),tt,ht);W==="customCut"&&bt!==Xt?Dt("Cut interval rounded to "+Xt+" mm."):Xt!==bt&&Dt("Allowed range is "+tt+"\u2013"+ht+" mm."),se(W,Xt)}else if(V.type==="select-one"){if(W==="cut"){c.manualCut=V.value==="custom",se("cut",c.manualCut?c.customCut:+V.value),c.manualCut&&(u("customCut").focus(),u("customCut").select());return}W==="palette"?+V.value>=0&&(c.cols=zt[+V.value].slice(1),Z(),ft()):se(W,+V.value)}else V.type==="color"&&Z()}),n.addEventListener("click",N=>{let V=N.target.closest("button");if(!V||V.disabled)return;let W=V.dataset;if(W.glow!==void 0){let tt=+W.glow;tt===2?E=!1:(c.glow=tt,E=!0),[0,1,7].includes(F)||_e(F===6?6:0),Z(),Ot(),ft();return}if(W.photoLayout!==void 0){c.photoLayout=+W.photoLayout,T.layout=c.photoLayout,T.layoutAuto=!1,Z(),ft();return}if(W.photoAction){L(W.photoAction);return}if(W.photoIndex!==void 0){z(),D=+W.photoIndex,T.active=D,j=A[D].img,Q=A[D].src,x(),Z(),ft();return}if(!(W.key==="colour"&&+W.val===c.colour)){if(W.key)return se(W.key,W.val==="true"?!0:W.val==="false"?!1:+W.val);if(W.tab!==void 0){v=+W.tab,v===6?_e(9):v===4?_e(4):v===3&&s?_e(i<0?6:sr(c)[i][1]):(v===2||v===1&&F!==7)&&_e(0),Z(!0);return}if(W.step!==void 0){i=i===+W.step?-1:+W.step,_e(i<0?6:sr(c)[i][1]),Z();return}if(["getParts","getManual"].includes(V.id))return _(V.id);if(W.mode!==void 0){_e(+W.mode===F?0:+W.mode),u("isolate")&&(u("isolate").textContent=F===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(W.slicer){globalThis.LumaSettings.setSlicer(W.slicer),Z(!0);return}if(W.dl)return _t(W.dl);if(W.everything!==void 0)return Ut();switch(V.id){case"printDownloads":s=!1,Z(!0);break;case"printAssembly":s=!0,Z(!0);break;case"resetColour":Object.assign(c,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),Z(),ft();break;case"explode":_e(6);break;case"recommend":se("pitch",ga(c).optimum);break;case"isolate":_e(F===9?0:9),Z();break;case"cutEdit":v=4,_e(4),Z(!0);break;case"standSettings":v=6,_e(9),Z(!0);break;case"standFinish":v=2,_e(9),Z(!0);break;case"reset":{let ht=c.shape;R=!1,e.fill(!1),i=-1,c=w(),c.shape=ht,ht===4&&Object.assign(c,{lo:.6,hi:2.2});for(let bt of T.edits)Object.assign(bt,LumaPhoto.fromDIY({auto:!0}));T.layoutAuto=!0,F=0,E=!0,v=0,P(),B(),Z(!0),ut(),Dt(A.length?"Settings reset. Your photos are kept.":"Settings reset.");break}case"resetPhoto":Ar(),T.edits[D]&&Object.assign(T.edits[D],LumaPhoto.fromDIY({auto:!0})),B(),Z(),ft(),Dt(A.length>1?"Photo "+(D+1)+" reset. Your other photos are unchanged.":"Photo edits reset.");break;case"fitWholePhoto":case"fillShapePhoto":let tt=LumaPhoto.slots(A.length||1,c.photoLayout)[D]||LumaPhoto.slots(1)[0];c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1),c.zoom=V.id==="fillShapePhoto"?1:LumaPhoto.fit(j,M.lightWidth*tt.w,M.lightHeight*tt.h,c.rotation),c.dx=c.dy=0,z(),Z(),ft();break;case"inspectBtn":rn();break;case"closeImage":mn.close();break;case"fitImage":hi(0);break;case"actualSize":hi(1);break;case"twiceSize":hi(2);break;case"load":u("project").click();break;case"save":_t("save");break;case"sample":LumaPhoto.clearSession(),A=T.photos,D=0,c.photoEdits=[],R=!1,Q&&(Q=""),Ar(),Z(),ft();break;case"resetCrop":c.photoEdits?.[D]&&(c.photoEdits[D].auto=!1);for(let ht of["zoom","rotation","dx","dy","mirror"])c[ht]=Yn[ht];z(),Z(),ft();break;case"edit":v=1,Z(!0),_e(0);break;case"review":case"printFiles":case"check":v=3,s=!1,Z(!0),u("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":u("photo").click();break;case"lock":se("lock",!c.lock);break;case"inside":_e(3);break;case"strips":_e(4);break;case"seeRelief":_e(7);break;case"bed":_e(8);break;case"return":_e(0);break;case"litPhoto":_e(7,!0);break;case"preset":c.shape||(c.w=108,c.h=144),c.band=M.tube?5:2,Object.assign(c,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),c.ink=1,c.blend=.78,c.nozzle=.2,c.x1=!0,c.lo=1,c.hi=c.edge=c.colour?2.5:3.2,c.pitch=c.colour?.22:.12,c.vertical=c.brace=!c.colour,P(),Z(),ut();break;case"light":E=!E,Ot(),ft();break;case"guide":case"showGuide":v=3,s=!0,i=-1,_e(6),Z(!0);break;case"close":u("manual").close();break;case"notes":case"notes2":_("notes2");break;case"fanNotes":{let ht=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null,bt=Fc(c);Lt("Fan_Build_Notes.txt",new Blob([ht?ht.doc(bt):bt],{type:"text/plain;charset=utf-8"}));break}case"cancel":xt(),Dt("Cancelled");break}}});for(let N of n.querySelectorAll("header .action"))N.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return P(),Z(),ut(),{load:Qo,syncPhotos:()=>{S(),P(),Z(!0),ft(!0)},photos:()=>A.map(N=>N.src),saved:()=>JSON.stringify({luma:1,version:14,settings:c,photos:A.map(N=>N.src),photo:Q,checks:e}),action:N=>u(N).click(),family:N=>se("shape",N),state:Gt,photo:()=>{if(!Q)return"";if(A.length<2)return Q;let N=document.createElement("canvas");N.width=1200,N.height=Math.round(1200*M.lightHeight/M.lightWidth);let V=N.getContext("2d");return V.fillStyle="white",V.fillRect(0,0,N.width,N.height),LumaPhoto.compose(V,A.map(W=>W.img),c.photoEdits,N.width,N.height,c.photoLayout),N.toDataURL("image/png")}}}document.getElementById("diy-source")?globalThis.lumaTools={mount:Ku,orderUI:sa,designFile:Ks,colourSample:dh}:Ku(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
