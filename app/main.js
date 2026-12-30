"use strict";(()=>{(()=>{let n=(o,l,c)=>Math.max(l,Math.min(o,c));function t(o,l,c,m,{zoom:g=1,x:u=0,y:_=0,rotation:f=0}={}){let y=f%180!==0,d=y?l:o,p=y?o:l,w=Math.max(c/d,m/p)*Math.max(.05,g);return{scale:w,cx:c*(.5+u),cy:m*(.5+_),width:o*w,height:l*w}}function e(o,l,c,m,g={},u=null){let _=u?.w||l.naturalWidth||l.width,f=u?.h||l.naturalHeight||l.height,y=t(_,f,c,m,g);return o.save(),o.translate(y.cx,y.cy),o.rotate((g.rotation||0)*Math.PI/180),o.scale(g.mirror?-y.scale:y.scale,y.scale),u?o.drawImage(l,u.x,u.y,_,f,-_/2,-f/2,_,f):o.drawImage(l,-_/2,-f/2),o.restore(),y}function i(o,l,c,m=0){let g=m%180!==0,u=o.naturalWidth||o.width,_=o.naturalHeight||o.height,f=g?_:u,y=g?u:_;return n(Math.min(l/f,c/y)/Math.max(l/f,c/y),.05,5)}function s(o,l,c){if(o.__lumaCropBound)return;o.__lumaCropBound=!0,o.style.touchAction="none",o.tabIndex=0;let m,g=()=>{let u=o.getBoundingClientRect(),_=Math.min(u.width/o.width,u.height/o.height);return{w:o.width*_,h:o.height*_}};o.onpointerdown=u=>{o.setPointerCapture(u.pointerId),m={x:u.clientX,y:u.clientY,...l()}},o.onpointermove=u=>{if(!m)return;let _=g();c({x:n(m.xOffset+(u.clientX-m.x)/_.w,-1,1),y:n(m.yOffset+(u.clientY-m.y)/_.h,-1,1)})},o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>m=null,o.onwheel=u=>{u.preventDefault(),c({zoom:n(l().zoom*Math.exp(-u.deltaY*.0015),.05,5)})},o.onkeydown=u=>{let _=l(),f={ArrowLeft:{x:_.xOffset-.02},ArrowRight:{x:_.xOffset+.02},ArrowUp:{y:_.yOffset-.02},ArrowDown:{y:_.yOffset+.02},"+":{zoom:_.zoom+.05},"-":{zoom:_.zoom-.05}}[u.key];f&&(u.preventDefault(),c(f))}}let r="Non-flat colour prints stand vertically and can take much longer, with high filament and purge waste. Prefer monochrome unless you have an independent multi-nozzle or multi-tool printer. These printers reduce colour-change waste but normally use one tool at a time. Select your actual printer and inspect the sliced colour paths before printing.";function a(o,l=!1){if(o===void 0)return[];if(!Array.isArray(o)||o.length>6)throw Error("Invalid photo crops.");return o.map(c=>{let m={};for(let[g,u,_,f]of l?[["zoom",.05,5,1],["offset",-100,100,0],["vertical",-100,100,0],["contrast",.5,1.7,1]]:[["zoom",.05,5,1],["dx",-1,1,0],["dy",-1,1,0],["brightness",-.5,.5,0],["contrast",.2,2.4,1],["gamma",.4,2.6,1]]){let y=c[g]??f;if(!Number.isFinite(y)||y<u||y>_)throw Error("Invalid photo crops.");m[g]=y}return m.rotation=[0,90,180,270].includes(c.rotation)?c.rotation:0,m.mirror=c.mirror===!0,m.invert=c.invert===!0,m})}globalThis.LumaPhoto={placement:t,draw:e,fit:i,bind:s,warning:r,readEdits:a,wrapWidth:o=>globalThis.LumaGallerySurface.wrapWidth(o),outline:o=>globalThis.LumaGallerySurface.outline(o)}})();globalThis.Wind=(()=>{let n=2*Math.PI,t=A=>Math.round(A*100)/100,e=(A,x,B)=>{let N=O=>.5*(O*Math.hypot(O,B)+B*B*Math.asinh(O/B));return(N(x)-N(A))/B};function i(A){let{radius:x,core:B,height:N,tape:O,cut:W,bend:Y,cy:it=0,mounts:lt=1,clipStep:X=40,clear:at=5.25,turnCount:ft,sx:Tt=1,sy:Et=1}=A,yt=B!=null,Ut=ft,Ct=yt?B:Y+O/2+1,Rt=O+(lt?yt?5:at:3),G=yt?(N-O)/Ut:(x-Ct)/Ut,se=ct=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:yt,error:ct});if(!Number.isInteger(Ut)||Ut<1||Ut>30)return se("Choose a whole turn count from 1 to 30.");if(B!=null&&B<Y||G<Rt)return se("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Bt=Math.max(256,256*Ut),Wt=ct=>Array.from({length:Bt+1},(vt,rt)=>{let dt=rt/Bt,mt=-Math.PI/2+n*Ut*(yt?dt:dt-1),Pt=yt?Ct:Ct+Ut*ct*dt;return[Tt*Pt*Math.cos(mt),it+Et*Pt*Math.sin(mt),yt?Ut*ct*dt:0,mt,yt?mt:mt-Math.atan2(ct/n,Pt)]}),It=ct=>ct.slice(1).reduce((vt,rt,dt)=>vt+Math.hypot(...rt.slice(0,3).map((mt,Pt)=>mt-ct[dt][Pt])),0),Zt=Math.min(1e4,A.length),zt=It(Wt(Rt)),L=It(Wt(G)),T=t(Math.floor((Math.min(Zt,L)+1e-7)/W)*W);if(!Number.isFinite(T)||T<zt-1e-4)return se("Selected turns need at least "+Math.ceil(zt/W)*W+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let q=Rt,st=G;for(let ct=0;ct<38;ct++){let vt=(q+st)/2;It(Wt(vt))<T?q=vt:st=vt}let et=(q+st)/2,Q=Wt(et),xt=[],ht=Math.min(13,T/6);if(lt){let ct=Math.max(2,Math.ceil(T/X)),vt=1,rt=0;for(let dt=0;dt<ct;dt++){let mt=ht+dt*(T-2*ht)/(ct-1);for(;vt<Q.length-1&&rt+Math.hypot(...Q[vt].slice(0,3).map((_t,k)=>_t-Q[vt-1][k]))<mt;)rt+=Math.hypot(...Q[vt].slice(0,3).map((_t,k)=>_t-Q[vt-1][k])),vt++;let Pt=Q[vt-1],pt=Q[vt],qt=Math.hypot(...pt.slice(0,3).map((_t,k)=>_t-Pt[k])),Lt=(mt-rt)/qt;xt.push([Pt[0]+Lt*(pt[0]-Pt[0]),Pt[1]+Lt*(pt[1]-Pt[1]),Pt[4]+Lt*(pt[4]-Pt[4]),Pt[2]+Lt*(pt[2]-Pt[2])])}}return{points:Q,clips:xt,tower:yt,total:T,capacity:Math.floor(L),turns:Ut,pitch:t(et),inner:Ct,outer:yt?Ct:Ct+Ut*et,cy:it,rise:yt?Ut*et:0,error:"",sparse:et>30,name:yt?"Continuous helix":Tt!==1||Et!==1?"Oval":"Centre-out spiral"}}function s(A){if(A.turnCount)return i(A);let{radius:x,core:B,height:N,tape:O,thick:W,length:Y=2e3,cut:it=25,bend:lt=20,cy:X=0,clear:at=5.25,mounts:ft=1,clipStep:Tt=40}=A,Et=B!=null,yt=lt+O/2+1,Ut=O+(ft?at:3),Ct=Math.max(0,x||0),Rt=Et?B:yt,G=Math.max(0,N-O),se=O+(ft?5:3),Bt=Math.max(0,Math.floor(Et?B<lt||!G?0:G*Math.hypot(n*Rt,se)/se:Ct<=yt?0:e(yt,Ct,Ut/n))),Wt=Math.round(100*it),It=Wt>0?Math.floor(Math.min(1e4,Y,Bt)*100/Wt)*Wt/100:0,Zt=It===0||It>Bt?"Space for "+Bt+" mm. "+(It?"A "+It+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!Et&&Ct<=yt&&(Zt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),Et&&B<lt&&(Zt="Core radius "+t(B)+" mm is below the selected "+lt+" mm minimum. Increase the diameter or change the light."),!Zt&&Et&&It<n*Rt*.94&&(Zt="Too short for one wrap. Choose at least "+Math.ceil(n*Rt)+" mm."),!Zt&&!Et&&It<Math.PI*yt*1.18&&(Zt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let zt=[],L=Zt?0:It,T=0,q=0,st=0,et=0;if(L&&Et)et=Math.min(G,L*.29),q=Math.sqrt(L*L-et*et)/(n*Rt),T=et/q,st=Rt;else if(L){let ht=Ut,ct=32;for(let vt=0;vt<28;vt++){let rt=(ht+ct)/2;e(yt,Ct,rt/n)>=L?ht=rt:ct=rt}T=ht,ht=yt,ct=Ct;for(let vt=0;vt<29;vt++){let rt=(ht+ct)/2;e(yt,rt,T/n)<L?ht=rt:ct=rt}st=(ht+ct)/2,q=(st-yt)/T}if(L){let ht=Math.max(96,Math.ceil(q*130),Math.ceil(L/3.2));for(let ct=0;ct<=ht;ct++){let vt=ct/ht,rt=-Math.PI/2+n*q*(Et?vt:vt-1),dt=Et?Rt:yt+(st-yt)*vt;zt.push([dt*Math.cos(rt),X+dt*Math.sin(rt),vt*et,rt,Et?rt:rt-Math.atan2(T/n,dt)])}}let Q=[];if(ft&&zt.length){let ht=Math.max(2,Math.ceil(L/Tt)),ct=Math.min(13,L/6);for(let vt=0;vt<ht;vt++){let rt=ct+vt*(L-2*ct)/(ht-1),dt=T/n;if(Et){let Lt=rt/L,_t=-Math.PI/2+n*q*Lt;Q.push([B*Math.cos(_t),B*Math.sin(_t),_t,Lt*et]);continue}let mt=yt,Pt=st;for(let Lt=0;Lt<30;Lt++){let _t=(mt+Pt)/2;e(yt,_t,dt)<rt?mt=_t:Pt=_t}let pt=(mt+Pt)/2,qt=-Math.PI/2+(pt-st)/dt;Q.push([pt*Math.cos(qt),X+pt*Math.sin(qt),qt-Math.atan2(dt,pt)])}}let xt=!Zt&&(q<1.2||T>30||!Et&&st<Ct*.78||Et&&et<G*.78);return{points:zt,clips:Q,tower:Et,total:It,capacity:Bt,turns:t(q),pitch:t(T),inner:Rt,outer:st,cy:X,rise:et,error:Zt,sparse:xt,name:Et?"Continuous helix":"Centre-out spiral"}}function r(A,x,B){let N=(O,W)=>[O[0]+Math.cos(O[4])*W,O[1]+Math.sin(O[4])*W];return[...A.map(O=>N(O,B)),...A.slice().reverse().map(O=>N(O,x))]}let a={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},o={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},c=["Auto","Spiral","Oval","Serpentine","Cut & Join"],m=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],g=["No wire clips","Press-in clips","Locking covers"],u="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",_=A=>A?.joins?.length?A.runs.map((x,B)=>B+1+" \xB7 "+x.mm+" mm").join("   /   ")+". "+A.joins.length+" two-wire links \xB7 "+A.joins.map(x=>Math.ceil(f(x.path)-(A.join?2*A.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(A.join?2*A.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+g[A.wireHold]+".":"",f=A=>A.slice(1).reduce((x,B,N)=>x+Math.hypot(B[0]-A[N][0],B[1]-A[N][1]),0);function y(A,x){for(let B=1;B<A.length;B++){let N=A[B-1],O=A[B],W=Math.hypot(O[0]-N[0],O[1]-N[1]);if(x<=W&&W>1e-8){let Y=Math.atan2(N[0]-O[0],O[1]-N[1]);return[N[0]+(O[0]-N[0])*x/W,N[1]+(O[1]-N[1])*x/W,0,Y,Y]}x-=W}return A.at(-1)}function d(A,x){let B=[A[0]];for(let N=1;N<A.length;N++){let O=A[N-1],W=A[N],Y=Math.hypot(W[0]-O[0],W[1]-O[1]);if(x<Y+1e-6){x>1e-4&&B.push(y([O,W],x));break}B.push(W),x-=Y}return B}function p(A,x){if(x.error||x.tower)return x;x.runs??=[{points:x.points,mm:x.total}],x.joins??=[],x.plugW=A.plugW,x.plugL=A.plugL,x.join=A.join,x.wireHold=A.wireHold,x.mounts=A.mounts,x.clips=[];for(let B of x.runs){let N=B.mm,O=N<23?1:Math.max(2,Math.ceil(N/A.clipStep)),W=Math.min(13,N/4);if(A.mounts)for(let Y=0;Y<O;Y++){let[it,lt,,,X]=y(B.points,O===1?N/2:W+(N-2*W)*Y/(O-1));x.clips.push([it,lt,X])}}return x.entry=x.runs[0].points[0].slice(0,2),x.lead??=[x.entry,[0,x.entry[1]-A.tape/2-2]],x}function w(A,x,B){let{w:N,h:O,tape:W,bend:Y,cut:it,spacing:lt,margin:X,length:at,join:ft,plugW:Tt,plugL:Et}=A,yt=B?([et,Q])=>[-Q,et]:et=>et,Ut=A.outline?.map(yt),Ct=(B?O:N)/2,Rt=(B?N:O)/2,G=X+Math.max(W/2+(A.mounts===2?4:A.mounts?2.45:.5),x&&ft?Tt/2+2:0),se=x?(ft?Et:0)+Math.max(8,A.wireD+5+(A.wireHold===2?1.5:0)):0,Bt=2*(Ct-G-1),Wt=Math.max(lt,x?Math.max(16,2*(G-X)+3):2*Y);if(Bt<Wt)return;let It=new Map;function Zt(et){if(It.has(et))return It.get(et);let Q=-Rt,xt=Rt;if(Ut){let ct=[];for(let vt=0;vt<Ut.length;vt++){let rt=Ut[vt],dt=Ut[(vt+1)%Ut.length];(rt[0]<=et&&et<dt[0]||dt[0]<=et&&et<rt[0])&&ct.push(rt[1]+(dt[1]-rt[1])*(et-rt[0])/(dt[0]-rt[0]))}ct.sort((vt,rt)=>vt-rt),Q=xt=0;for(let vt=1;vt<ct.length;vt+=2)ct[vt]-ct[vt-1]>xt-Q&&(Q=ct[vt-1],xt=ct[vt])}let ht=[Q+G+se+(B?0:5),xt-G-se];return It.set(et,ht),ht}function zt(et,Q){let xt=-1/0,ht=1/0;for(let ct=Math.floor(et-G);ct<=Math.ceil(Q+G);ct++){let[vt,rt]=Zt(ct);xt=Math.max(xt,vt),ht=Math.min(ht,rt)}return[xt,ht]}let L=(et,Q,xt=0)=>B?[Q,-et,0,xt-Math.PI/2,xt-Math.PI/2]:[et,Q,0,xt,xt],T=Math.min(1e4,at),q=!x&&A.turnCount?A.turnCount+1:0,st=Math.floor(Bt/Wt)+1;if(!(q>st))for(let et=q||st;et>=(q||2);et--){let Q=Math.min(Bt/(et-1),Wt*1.17),xt=Q/2,ht=Array.from({length:et},(_t,k)=>{let wt=(et-1-2*k)*xt,[$,ot]=zt(wt,wt);return{x:wt,lo:$,hi:ot}}),ct=0,vt=[],rt=[],dt,mt=!1;if(x){if(ft&&A.plugH>A.clearHeight-.5)return;for(let $=0;$<et-1;$++){let ot=ht[$],bt=ht[$+1],St=zt(bt.x,ot.x);$%2?ot.lo=bt.lo=St[0]:ot.hi=bt.hi=St[1]}let _t=Math.floor((T+1e-5)/it);if(_t<et)continue;let k=ht.map($=>Math.floor(($.hi-$.lo+1e-5)/it));if(k.some($=>$*it<Math.max(12,ft?16:10))||(ct=k.reduce(($,ot)=>$+ot,0)*it,ct>T*1.3&&et>2))continue;let wt=_t;for(let $=0;$<et;$++){let ot=ht[$],bt=Math.min(k[$],Math.floor(wt/(et-$)));wt-=bt;let St=t(bt*it);if(St<12){mt=!0;break}let Jt=(ot.hi+ot.lo-St)/2,ae=[L(ot.x,Jt),L(ot.x,Jt+St)];if($%2){ae.reverse();for(let nn of ae)nn[4]+=Math.PI}if(vt.push({points:ae,mm:St}),!$)continue;let _e=vt[$-1].points.at(-1),$t=ae[0],Ae=$%2?1:-1,Ye=(ft?Et:0)+5.5,Un=(nn,ti)=>[nn[0]+(B?ti*Ae:0),nn[1]+(B?0:ti*Ae)],ne=Un(_e,Ye),He=Un($t,Ye),Qn=[(ne[0]+He[0])/2,(ne[1]+He[1])/2,Math.atan2(He[1]-ne[1],He[0]-ne[0])-Math.PI/2];rt.push({path:[_e.slice(0,2),ne,He,$t.slice(0,2)],mid:Qn,sockets:ft?[_e,$t].map(nn=>[...Un(nn,Et/2),B?-Math.PI/2:0]):[]})}if(mt)continue}else{let _t=[],k=0;for(let $=0;$<et;$++){let ot=ht[$],bt=ht[$+1],St=$%2?-1:1,Jt=$?_t.at(-1):L(ot.x,ot.lo),ae=St===1?ot.hi:ot.lo;if(bt){let[_e,$t]=zt(bt.x,ot.x);ae=St===1?$t-xt:_e+xt}if(St*(ae-(B?Jt[0]:Jt[1]))<4){mt=!0;break}if($||_t.push(Jt),_t.push(L(ot.x,ae,$%2?Math.PI:0)),bt)for(let _e=1;_e<=96;_e++){let $t=Math.PI*_e/96;_t.push(L(ot.x-xt+xt*Math.cos($t),ae+St*xt*Math.sin($t),St*$t+(St===1?0:Math.PI)))}bt&&(k=f(_t))}if(mt)continue;ct=f(_t);let wt=t(Math.floor((Math.min(T,ct)+1e-7)/it)*it);if(q?wt<k+4:wt<Math.max(20,ct*.56)||et>2&&T<ct*.92)continue;vt=[{points:d(_t,wt),mm:wt}]}let Pt=t(vt.reduce((_t,k)=>_t+k.mm,0)),pt=vt[0].points[0];dt=[pt.slice(0,2)];let qt=Math.max(1,Math.ceil(Math.abs(pt[0])/3));for(let _t=0;_t<=qt;_t++){let k=pt[0]*(1-_t/qt),wt=-A.h/2;if(A.outline){let $=1/0;for(let ot=0;ot<A.outline.length;ot++){let bt=A.outline[ot],St=A.outline[(ot+1)%A.outline.length];bt[0]!==St[0]&&(k-bt[0])*(k-St[0])<=0&&($=Math.min($,bt[1]+(St[1]-bt[1])*(k-bt[0])/(St[0]-bt[0])))}Number.isFinite($)&&(wt=$)}dt.push([k,wt+4.4])}A.outline||(dt=[dt[0],dt[1],dt.at(-1)]);let Lt=Math.max(...vt.flatMap(_t=>_t.points.map(k=>Math.max(Math.abs(k[0]),Math.abs(k[1])))));return{runs:vt,joins:rt,lead:dt,total:Pt,points:vt[0].points,clips:[],capacity:t(ct),outer:Lt,inner:0,cy:0,turns:x?0:et-1,pitch:t(Q),horizontal:B,rows:et,error:"",sparse:Q>45||Bt-(et-1)*Q>Q||Pt<ct*.83,name:x?"Cut & Join":"Serpentine"}}}function b(A){let x={...a,...A},B=x.bend,N=x.cy||0;if(!Number.isInteger(x.turnCount)||x.turnCount<0||x.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(x.core!=null)return s(x);let O=x.margin-4+(x.mounts===2?2:0),W=x.radius-O;function Y(X){let at=X?Math.max(1.05,Math.max(x.w,x.h)/Math.min(x.w,x.h)):1,ft=Math.min(at,Math.max(1,(W-3)/(B+1))),Tt=x.w>=x.h?ft:1,Et=x.h>x.w?ft:1;if(X&&ft<1.03)return;let yt=X?(B+1)*ft:B,Ut=X?Math.min(W,(x.w/2-x.tape/2-5-O)/Tt,(x.h/2-x.tape/2-5-O)/Et):W;if(X&&x.outline){let Rt=5+O+x.tape/2;for(let[G,se]of x.outline)Ut=Math.min(Ut,Math.hypot(G/Tt,(se-N)/Et)-Rt)}let Ct=s({...x,bend:yt,radius:Ut,clear:x.mounts===2?9:5.25,...x.turnCount?{sx:Tt,sy:Et}:{}});if(!Ct.error){if(X&&!x.turnCount){let Rt=Ct.points.map(([Bt,Wt])=>[Tt*Bt,Et*(Wt-N)+N,0,0,0]),G=f(Rt),se=f(Ct.points);if(Ct.total=t(Math.floor(Math.min(x.length,1e4,G)/x.cut)*x.cut),!Ct.total||Ct.total<G*.5)return;Ct.points=d(Rt.reverse(),Ct.total);for(let Bt=0;Bt<Ct.points.length;Bt++){let Wt=Ct.points[Math.max(0,Bt-1)],It=Ct.points[Math.min(Bt+1,Ct.points.length-1)];Ct.points[Bt][4]=Math.atan2(Wt[0]-It[0],It[1]-Wt[1])}return Ct.capacity=Math.floor(Ct.capacity*G/se),Ct.outer=Math.max(...Ct.points.map(Bt=>Math.hypot(Bt[0],Bt[1]-N))),Ct.name="Oval",Ct.turns=t(Ct.turns*Ct.total/G),Ct}Ct.points.reverse();for(let Rt of Ct.points)Rt[4]+=Math.PI;if(x.turnCount)for(let Rt=0;Rt<Ct.points.length;Rt++){let G=Ct.points[Math.max(0,Rt-1)],se=Ct.points[Math.min(Ct.points.length-1,Rt+1)];Ct.points[Rt][4]=Math.atan2(G[0]-se[0],se[1]-G[1])}return Ct}}let it=x.kind==="round"?1:x.kind==="oval"?2:3,lt=x.routing?[x.routing]:[...new Set([it,3,1])];for(let X of lt){let at=x.axis?[x.axis===2]:[x.w>x.h*1.25,x.w<=x.h*1.25];for(let ft of X<3?[!1]:at){let Tt=X<3?Y(X===2):w(x,X===4,ft);if(Tt)return Tt.style=X,p(x,Tt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:x.turnCount&&x.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":x.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let M=new WeakMap;function C(A,x,B,N){let O=M.get(A);if(!O){O=[];for(let Y of A.runs){let it=Math.ceil(Y.mm/3);for(let lt=0;lt<it;lt++)O.push([...y(Y.points,(lt+.5)*Y.mm/it).slice(0,2),Y.mm/it])}M.set(A,O)}let W=0;for(let[Y,it,lt]of O){let X=N+(x-Y)**2+(B-it)**2;W+=lt/(X*Math.sqrt(X))}return W}function S(A){return A.error||A.puck?A.error||A.name:A.name+" \xB7 "+A.total+" mm"+(A.joins?.length?" \xB7 "+A.runs.length+" sections":" in one piece")+(A.rows?" \xB7 "+A.rows+(A.horizontal?" rows":" columns"):" \xB7 "+A.turns+" turns")+" \xB7 "+A.pitch+" mm pitch"+(A.clips.length?" \xB7 "+A.clips.length+" mounts":" \xB7 adhesive only")}function E(A,x){return(x?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+_(x)+" "+u+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(A.mounts?m[A.mounts]+". Test a sample first. "+(A.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+A.clipLift+" mm headroom and "+A.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function U(A,x,B=1){if(!A.runs?.length)return"";let N=(W,Y,it)=>'<polyline points="'+W.map(([lt,X])=>t(lt)+","+t(-X)).join(" ")+'" fill="none" stroke="'+Y+'" stroke-width="'+it+'" stroke-linejoin="round"/>',O=N(A.lead,"#1ea7a4",2.7);for(let W of A.joins){O+=N(W.path,"#1ea7a4",2.8);for(let[Y,it,lt]of W.sockets)O+='<rect x="'+-A.plugW/2+'" y="'+-A.plugL/2+'" width="'+A.plugW+'" height="'+A.plugL+'" fill="#758ca8" transform="translate('+Y+" "+-it+") rotate("+-lt*180/Math.PI+')"/>';A.wireHold&&(O+='<circle cx="'+W.mid[0]+'" cy="'+-W.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let W of A.runs)O+=N(W.points,"#efaf50",x)+N(W.points,"#ffde95",x*.55);for(let[W,[Y,it,lt]]of A.clips.entries())for(let X of A.mounts===3?[W%2?-1:1]:[-1,1]){let at=[A.mounts===2?0:x/2-.45,x/2+1.6].map(ft=>[Y+X*ft*Math.cos(lt),it+X*ft*Math.sin(lt)]);O+=N(at,"#7893aa",2.1)}return A.joins.length&&A.runs.forEach((W,Y)=>{let it=W.points[0],lt=W.points.at(-1),X=Math.min(8,Math.max(4,6/B));O+='<g transform="translate('+(it[0]+lt[0])/2+" "+-(it[1]+lt[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(Y+1)+"</text></g>"}),O}let V="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",v={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function h(A){return A?[[v.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[v.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[v.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[v.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let I="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",F="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function D(A,x,B=.32,N=.38){let O=A/2+.38,W=.1+x+B;return[[O,0],[O,W],[O-.38-N,W+.38+N],[O-.38-N,W+.63+N],[O+.08,W+1.8]].map(([Y,it])=>[Y,O+1.35,it])}return{flux:C,options:a,limits:o,stripLimits:l,layouts:c,mountNames:m,wireNames:g,details:_,diagram:U,alt:u,flat:b,plan:s,stripPoly:r,label:S,note:V,hardware:v,supplies:h,guide:I,caution:F,tab:D,fitting:E}})();var An={...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12},Ke=["Halo","Orbit","Luna"],fn=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],sn=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],pn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],hr=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],Ps=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function Je(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?Ps[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var mn=Math.PI,ic=n=>n*mn/180,Po=(n,t)=>[n*Math.cos(ic(t)),n*Math.sin(ic(t))],Fe=n=>+n.toFixed(2),Cn="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function gu(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),a=Math.max(1,Math.min(4,Math.ceil(t/100))),o=Math.max(1,Math.min(r,n.teaCount||a)),l=o>1?Math.max(s,Math.min(100,t/o,(e-12-s)/(o-1))):0;return{r:i,pitch:s,max:r,count:o,clipped:n.teaCount>r,centres:Array.from({length:o},(c,m)=>(2*m+1-o)*l/2)}}function sc(n){return n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}function Me(n){let t=n.shape===2,e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=t?n.tall:e?s:n.h,a=s/2,o=a+9,l=i?Math.max(58,a+(t?9:13)):Math.max(55,a+13),c=i?l:Math.max(56,r/2+13),m=l,g=-12.5,u=i?[53,115,180,245,307].map(h=>Po(l-(t?5.8:6.45),h)):[[-l+16,c-6.5],[l-16,c-6.5],[-l+16,-c+6.5],[l-16,-c+6.5],[-l+6.5,0]],_=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(h=>[...Po(l-5.8,h),h]):[[l-5.8,c-20,0],[l-5.8,-c+20,0],[-l+5.8,c-20,180],[-l+5.8,-c+20,180],[-l*.5,c-5.8,90],[l*.59,-c+5.8,270]];n.fastener||(u=[]);let f=t?n.tape:n.flatW,y=t?n.ledH:n.flatH,d=2.1+(n.kit||t?8:Math.max(8,y))+n.gap,p=d+1,w=p+n.edge+.23,b=w+3.45,M=26+g,C=M+r,S=a-n.edge,E=S-1.6,U=E-1-n.gap-n.ledH,V=n.kit===2?gu(n,t?2*S:s,t?2*(S-5):s):null,v=V?{puck:!0,tea:!0,name:V.count+" \xD7 LED tea light"+(V.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:V.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&E-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:r,kind:e?"round":"rect",outline:e?Array.from({length:180},(h,I)=>Po(a,2*I)):null,clearHeight:d-2,radius:Math.min(s,r)/2-5-f/2,core:t?U+.21:null,height:r-24,tape:f,thick:y,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{tea:V,latches:_,tape:f,thick:y,lift:g,route:v,w:s,h:r,A:l,B:c,X:m,R:a,capA:o,tube:t,circle:e,round:i,posts:u,dz:d,D:p,C:w,F:b,zi:M,zt:C,ri:S,rd:E,rt:U,total:v.total,cutError:v.error,lightWidth:t?2*mn*S:s,lightHeight:r}}function bi(n,t=!1){let e=Me(n),{tube:i,circle:s,A:r,B:a,w:o,h:l,zt:c}=e,m=!i&&n.vertical,g=i?o:m?Math.max(o,l+(s&&n.brace?3:0)):Math.max(o,l),u=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*a),_=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,f=Math.ceil(Math.max(g,t?0:Math.max(u,_))),y=f>256,d=f>244||n.colour&&l>144&&!s;return{large:y,near:d,span:f}}var Is=["Classic","Balanced","Rich"];function rc(n){return Is[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function ur(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],a=[2.98,3.8,4.7][t],o=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(m,g,u,_){let f=Math.max(m,g,u),y=n.ink,d=Math.pow(Math.max(0,1-f/207),1.48),p=r*Math.log((f+l)/(m+l)),w=a*Math.log((f+l)/(g+l)),b=o*Math.log((f+l)/(u+l));if(!t)p=Math.min(5,(d*4+p)*y*e),w=(d*2+w)*y*i,b=(d+b)*y*s;else{p=Math.min(5,p*y*e),w=Math.min(7,w*y*i),b=Math.min(7,b*y*s);let U=Math.max(0,7-p-w-b),V=Math.min(d*y,U/(4*e+2*i+s));p=Math.min(5,p+4*V*e),w+=2*V*i,b+=V*s}let M=7/Math.max(7,p+w+b),C=Math.min(5,Math.floor(p*M+_)),S=Math.max(C,Math.floor((p+w)*M+_)),E=Math.min(7,Math.floor((p+w+b)*M+_));return C+8*(S-C)+64*(E-S)}}var Fn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,Yi=n=>Math.round(n*100),ni=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function oc(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function Io(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:a=""}=n;if(i!==null&&!Fn(i)||!Array.isArray(e)||!e.length||!e.every((f,y)=>f&&Number.isInteger(f.upToMm)&&f.upToMm>(y?e[y-1].upToMm:79)&&f.upToMm<=350&&Fn(f.printAndAssembly)&&Fn(f.colourExtra)))return null;let o={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let f of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(o[f]=n[f]??null,o[f]!==null&&!Fn(o[f]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!Fn(l)||!Fn(c)||l+c>100)return null;Object.assign(o,{framePercent:l,standPercent:c});let{discountPercent:m=0,minimumPrice:g=0,roundTo90:u=!1,maxOrderMm:_=230}=n;if(!Fn(_)||!_||!Fn(m)||m>100||!Fn(g)||typeof u!="boolean")return null;if(Object.assign(o,{discountPercent:m,minimumPrice:g,roundTo90:u,maxOrderMm:_}),typeof r=="string"&&(o.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!oc(s))return null;if(o.contactEmail=s,o.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let f=new URL(n.orderEndpoint);(f.protocol==="https:"||f.protocol==="http:"&&f.hostname==="localhost")&&!f.username&&!f.password&&(o.orderEndpoint=f.href)}catch{}}else try{let f=new URL(a);if(f.protocol!=="https:"||f.username||f.password)return null;o.shopUrl=f.href}catch{return null}return o}function Lo(n,t){let{w:e,h:i,stand:s,frame:r,shade:a,colour:o,power:l,holder:c,teaCount:m,total:g,problem:u}=t,_=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>_+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+_/10+" cm in any direction. This design is "+t.size.map(V=>+(V/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let f=n.tiers.find(V=>Math.max(e,i)<=V.upToMm);if(u||!f)return{reason:u||"This size needs an individual quote.",total:null,items:[]};let y=[];function d(V,v,h=""){y.push({label:V,value:v,note:h})}let p=Yi(f.printAndAssembly),w=Math.round(p*n.standPercent/100),b=a?0:Math.round(p*n.framePercent/100);d(a?"Shade & assembly":"Lithophane & assembly",p-w-b,"Up to "+f.upToMm+" mm"),r&&!a&&d("Printed frame",b,r),s&&d(s+" stand",w),o&&d("Full-colour lithophane",Yi(f.colourExtra));let M=y.reduce((V,v)=>V+v.value,0),C=(V,v,h=1,I="")=>d(V,v===null?null:h*Yi(v),I);if(l===0){let V=Math.max(1,Math.ceil(g/2e3));C(V+" \xD7 USB strip kit",n.stripAtCost,V,"2 m per kit with dimmer \xB7 "+Math.round(g)+" mm used");let v=t.route?.joins?.length||0;v&&(C(v+" \xD7 two-wire link",n.wireLinkAtCost??null,v,"Cut & Join"),t.route.join&&C(2*v+" \xD7 connector end",n.connectorAtCost??null,v*2,"Check compatibility"))}else if(l===1)C("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)C("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)C(m+" \xD7 LED tea light"+(m===1?"":"s"),n.teaAtCost,m,n.teaAtCost===null?"":ni(Yi(n.teaAtCost))+" each \xB7 flameless");else if(l===3)d("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let S=y.some(V=>V.value===null),E=Math.round(M*(n.discountPercent??0)/100);E&&d("Discount",-E,n.discountPercent+"% off printing and assembly");let U=()=>y.reduce((V,v)=>V+(v.value??0),0);if(!S){let V=Yi(n.minimumPrice??0)-U();V>0&&d("Minimum price adjustment",V);let v=n.roundTo90?(90-U()%100+100)%100:0;v&&d("Rounding",v)}return{printing:M,items:y,incomplete:S,total:U(),reason:""}}function ac(n,t,e,i=!1,s){return Lo(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?pn:fn)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function dr(n,t,e){let i=t.tube?"\xD8 "+t.w+" \xD7 "+t.h:t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=Ke[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+Is[n.look]:"Monochrome",a=t.tea?"LED tea-light":(t.tube?pn:fn)[n.stand],o=t.tea?[...new Set([...n.frame?[Je(n)[0]]:[],Je(n)[n.matchBase?0:n.standInk]])]:Je(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[sn[n.style]];n.style>=3&&(l.push(hr[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(Ps[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+o.join(", ")+")","Stand \u2013 "+a+(n.matchBase?"":" \xB7 "+Je(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+Je(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),{title:s,stand:a,colours:o,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:c}}function Do(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":ni(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+ni(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+ni(Yi(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function lc(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!oc(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Ls(n){let t=Object.fromEntries(Object.keys(An).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var cc={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var gt=n=>document.getElementById(n),fr=new URL(document.baseURI).protocol==="file:",xu="2026-12-28",yu=25*1024*1024,vu=fr?"https://mehregan59.github.io/Luma_Studio/":"../";async function bu(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=Io(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var Mu=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>'];function wu(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${Mu[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function Uo(n,t){let e=gt("quote"),i=fr?Io(cc):null,s=!1,r=({p:M,d:C,problem:S,spec:E,size:U})=>E?Lo(i,E):ac(i,M,C,S,U);function a({p:M,d:C,housing:S,design:E=dr(M,C,S),print:U},V){gt("backPrint").hidden=!U&&!gt("printFiles");let v=Do(E,V,gt("offer").value),h=globalThis.I18n?globalThis.I18n.mail(v):v;gt("quoteText").textContent=h,gt("lampIcon").hidden=!M,M&&(gt("lampIcon").innerHTML=wu(M.shape)),gt("lampIcon").style.color=E.colours[0],gt("orderTitle").textContent=E.title,gt("orderPicture").textContent=E.picture+(E.stand?" \xB7 "+E.stand+" stand":""),gt("orderFinish").textContent=E.finish,gt("inkChips").replaceChildren(...E.colours.map(O=>{let W=document.createElement("i");return W.style.backgroundColor=O,W.title=O,W})),gt("breakdown").hidden=!!V.reason,gt("byRequest").hidden=!V.reason,gt("quoteWhy").textContent=V.reason,gt("byRequest").querySelector("h3").textContent=V.blocked||"Individual quote";for(let O of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))O.hidden=!!V.blocked;if(!V.reason){let O=V.items.map(({label:W,value:Y,note:it})=>{let lt=document.createElement("div"),X=document.createElement("div"),at=document.createElement("b");if(lt.className="costRow",X.textContent=W,it){let ft=document.createElement("small");ft.textContent=it,X.append(ft)}return at.textContent=Y===null?"On request":ni(Y),lt.append(X,at),lt});gt("breakdown").replaceChildren(...O,gt("grandTotal").parentElement),gt("estimateTitle").textContent=V.incomplete?"Known subtotal":"Rough estimate",gt("grandTotal").textContent=ni(V.total)}gt("quoteTime").hidden=!i.leadTime,gt("quoteTime").textContent=i.leadTime;let I=gt("makeContact"),F=i.mode==="shop",D=!fr&&!F&&!!i.orderEndpoint&&!V.blocked;gt("orderForm").hidden=!D||o,gt("orderDone").hidden=!D||!o,e.querySelector(".attachments").hidden=D||!!V.blocked,I.classList.toggle("quiet",D),D&&y();let A=F?i.shopUrl:lc(i,E,h);I.hidden=!A;let x=!F&&!V.blocked&&(D||!!A),B=!x||u(),N=gt("consentBox");if(N.hidden=!x,x){let O=D?gt("orderSend"):I;N.nextElementSibling!==O&&O.before(N)}gt("consentHint").hidden=B,gt("orderSend").disabled=l||!B,I.setAttribute("aria-disabled",String(!B)),A&&B?I.href=A:I.removeAttribute("href"),F?I.target="_blank":I.removeAttribute("target"),gt("attachmentTitle").textContent=F||!A?"Two files for your custom lamp":"Please attach two files to your email",I.textContent=F?"Visit external shop \u2197":D?"Or use an email draft \u2197":"Request a quote by email \u2197",gt("howTo").textContent=F?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":D?"The email draft opens in your mail program. Add your files yourself.":A?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let o=!1,l=!1,c=null,m=!1,g=null,u=()=>gt("agreePrivacy").checked&&gt("agreeTerms").checked;for(let M of e.querySelectorAll("[data-legal]"))M.href=vu+M.dataset.legal;function _(){gt("orderProjectMark").textContent=g?"\u2713":"+",gt("orderProjectNote").hidden=!!g,gt("orderProjectName").hidden=!g,gt("orderProjectName").textContent=g?g.name+" \xB7 "+(g.size/1048576).toFixed(1)+" MB":"",gt("orderProjectAdd").hidden=!!g,gt("orderProjectRemove").hidden=!g}gt("orderProject").addEventListener("change",M=>{let C=M.target.files[0];if(M.target.value="",!C)return;let S=gt("orderStatus");if(!/\.3mf$/i.test(C.name)){S.textContent="Please choose a .3mf project file.";return}if(C.size>yu){S.textContent="This file is larger than 25 MB. Please send it by email instead.";return}S.textContent="",g=C,_(),gt("orderProjectRemove").focus()}),gt("orderProjectRemove").addEventListener("click",()=>{g=null,_(),gt("orderProject").focus()});let f=8*1024*1024;async function y(){let M=null;try{M=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}c=M&&M.size<=f?M:null,gt("orderPhotoRow").hidden=!c,c?m||(gt("orderPhoto").checked=!0,m=!0):(gt("orderPhoto").checked=!1,m=!1)}async function d(M){if(M.preventDefault(),l||!i?.orderEndpoint||!u())return;let C=gt("orderStatus"),S=gt("orderName").value.trim(),E=gt("orderEmail").value.trim();if(!S){C.textContent="Please enter your name.",gt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(E)){C.textContent="Please enter a valid email address.",gt("orderEmail").focus();return}let U=n(),V=r(U),v=U.design||dr(U.p,U.d,U.housing),h=new FormData;h.set("name",S),h.set("email",E),h.set("message",gt("orderMessage").value.trim()),h.set("offer",gt("offer").value.trim()),h.set("language",globalThis.I18n?.lang||"en"),h.set("designTitle",v.title),h.set("summary",Do(v,V,gt("offer").value)),h.set("estimateTotal",V.reason?"":(V.total/100).toFixed(2)),h.set("design",U.spec?U.json():Ls(U.p)),h.set("sourceUrl",location.origin+location.pathname),h.set("trap",gt("orderTrap").value),h.set("privacy","yes"),h.set("terms","yes"),h.set("policyVersion",xu),gt("orderPhoto").checked&&c&&h.set("photo",c,"photo"),g&&h.set("project",g,g.name);let I=new AbortController,F=setTimeout(()=>I.abort(),g?18e4:45e3),D=gt("orderSend");l=!0,D.disabled=!0,D.setAttribute("aria-busy","true"),C.textContent="";try{let A=await fetch(i.orderEndpoint,{method:"POST",body:h,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:I.signal}),x=await A.json().catch(()=>null);if(!A.ok||!x?.ok||typeof x.reference!="string")throw Error("failed");o=!0,gt("orderRef").textContent=x.reference,gt("orderForm").hidden=!0,gt("orderDone").hidden=!1,gt("orderDone").focus()}catch{C.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(F),l=!1,D.disabled=!u(),D.removeAttribute("aria-busy")}}gt("orderForm").addEventListener("submit",d);for(let M of["agreePrivacy","agreeTerms"])gt(M).addEventListener("change",()=>p());function p(){if(gt("maker")&&(gt("maker").hidden=!i||s),gt("miniMaker")&&(gt("miniMaker").hidden=!i||!s),gt("priceButton")&&(gt("priceButton").hidden=!i),gt("printChoice")&&(gt("printChoice").hidden=!i),!i)return;let M=n(),C=r(M),S=C.blocked?C.blocked:C.reason?"Quote":(C.incomplete?"From ":"")+ni(C.total);for(let E of document.querySelectorAll("[data-price]"))E.textContent!==S&&(E.textContent=S);gt("priceButton")?.removeAttribute("aria-label");for(let E of document.querySelectorAll("[data-action-text]"))E.textContent=C.blocked?"See size limit":C.reason?"Individual quote":"View estimate";for(let E of document.querySelectorAll("[data-estimate],#freeFiles"))E.disabled=M.busy;e.open&&a(M,C)}function w(){if(!i||n().busy)return;o=!1,m=!1,gt("orderStatus").textContent="",_();let M=n();a(M,r(M)),gt("fileStatus").textContent="",gt("requestDetails").open=!1,gt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function b(){e.open&&e.close(),n().print?n().print():gt("printFiles").click()}return gt("foldMaker")&&(gt("foldMaker").onclick=()=>{s=!0,p(),gt("miniMaker").focus()}),gt("freeFiles")&&(gt("freeFiles").onclick=b),gt("backPrint").onclick=b,gt("offer").oninput=p,gt("backEdit").onclick=gt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",M=>{M.target.closest("[data-estimate]")&&w()}),gt("exportSettings").onclick=()=>{let{p:M,d:C,housing:S,spec:E,json:U}=n(),V=E?"Luma_Design.json":"Luma_"+dr(M,C,S).title.split(" ")[0]+"_"+C.w+"x"+C.h+"_Settings.json";t(V,new Blob([E?U():Ls(M)],{type:"application/json"})),gt("fileStatus").textContent="Downloaded "+V+". The photo is separate."},gt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(gt("quoteText").textContent),gt("quoteStatus").textContent="Request copied."}catch{gt("requestDetails").open=!0;let M=gt("quoteText"),C=window.getSelection();M.focus(),C.selectAllChildren(M),gt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},gt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([gt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},fr||bu().then(M=>{i=M,!i&&M===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),p()}),p}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=d=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[d]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=d=>Number.isInteger(d.i)&&d.i>=0&&d.i<=17,a=d=>d.i===5||d.i>=8&&d.i<=14&&d.i!==9;function o(d,p){for(let[w,[b,M,C]]of Object.entries(s)){let S=Object.hasOwn(d,w)?d[w]:i[w];if(!Number.isFinite(S)||S<b||S>M||w==="look"&&!Number.isInteger(S)||w==="nozzle"&&![.2,.4].includes(S))throw Error("Invalid colour settings.");p[w]=S}for(let w of["strongDots","cluster"]){if(Object.hasOwn(d,w)&&typeof d[w]!="boolean")throw Error("Invalid colour settings.");p[w]=d[w]??!1}p.colour=r(p)&&d.colour===!0}function l(d,{heading:p,segments:w,range:b,checkbox:M,note:C,proof:S,spacing:E}){return p("Backlit colour")+w("look",[["Classic",0],["Balanced",1],["Rich",2]])+C(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][d.look])+b("ink","Colour dose")+"<details><summary>Filament balance</summary>"+b("cyan","Cyan")+b("magenta","Magenta")+b("yellow","Yellow")+C("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+M("strongDots","Use wider colour patches")+"</details>"+b("blend","Colour dither")+w("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(E||b("pitch","Image spacing"))+(S||"")+C("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let c=(d,p)=>d.map(w=>Math.round(Math.max(0,Math.min(1,(w/255-.5)*p+.5))*255));function m(d,p){let w=d.findIndex(([M])=>M===p);if(w<0)return"";let b=(M,C,S)=>d[M]?'<button class="'+S+'" data-tab="'+d[M][0]+'">'+C+": "+d[M][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+b(w-1,"Previous","stepBack")+"<small>Step "+(w+1)+" of "+d.length+"</small>"+b(w+1,"Next","stepNext")+"</nav>"}let g=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],u="bambu";try{let d=localStorage.getItem("lumaSlicer");g.some(([p])=>p===d)&&(u=d)}catch{}let _={project:{bambu:["Download the 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project.","Select your installed printer and filament. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the complete STL kit and import the parts at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};function f(d){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+g.map(([p,w])=>'<button data-slicer="'+p+'" aria-pressed="'+(p===u)+'">'+w+"</button>").join("")+'</div><ol class="slicerSteps">'+_[d][u].map(p=>"<li>"+p+"</li>").join("")+"</ol>"+(u==="orca"&&d==="project"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let y=d=>'<ul class="readyList" aria-label="Before you download">'+d.map(([p,w])=>'<li class="'+(p?"ok":"todo")+'"><span aria-hidden="true">'+(p?"\u2713":"!")+"</span>"+w+"</li>").join("")+"</ul>";globalThis.LumaSettings={exportCentre:f,checklist:y,get slicer(){return u},setSlicer(d){if(g.some(([p])=>p===d)){u=d;try{localStorage.setItem("lumaSlicer",d)}catch{}}},stepNav:m,adjustedRgb:c,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,flatColour:a,readColour:o,colourControls:l}})();var pr=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function No(n,t){return(n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((i,s)=>i?[[s,i]]:[])}function Fo(n,t,e){return No(t,e).some(([i])=>i===n)?n:0}var rn=Math.PI*2,si=(n,t,e)=>Math.max(t,Math.min(n,e)),Ge=(n,t,e)=>n+(t-n)*e,pc=n=>n-Math.floor(n),Su=(n,t)=>(n%t+t)%t,hc=[[.4,.64,.86,1,.75,.49,.25],[.89,.93,.97,1,.97,.93,.89],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[.5,.65,.79,.9,.95,1,.98],[.96,.96,.96,.96,.96,.8,.42],[.76,.77,.9,1,.91,.72,.68],[1,.79,.62,.49,.39,.31,.23]],Tu=[["Kite","Pendant","Faceted pendant",218,140,6,0,0,2,1,"A crisp diamond silhouette with six broad faces. Choose an image that reads well across folds."],["Twist","Pendant","Spiral pendant",124,224,4,62,0,2,3,"A slender lantern with gently turning edges. Fine botanical patterns follow the spiral."],["Tide","Wall","Wall sconce",240,125,0,0,0,0,1,"A bowed panorama with a wave along the upper and lower edges. Try a wide photo."],["Folio","Table","Photo lantern",144,164,4,0,0,0,4,"Four flat faces sit in a slim frame. The model repeats your picture on each side."],["Bloom","Bedside","Bedside lamp",194,126,0,0,8,1,3,"A scalloped rim and fluted sides open like petals. A close-up works well on the curved surface."],["Portal","Desk","Portrait light",142,186,0,0,0,0,1,"A flat arched frame with room for a portrait. Try the colour setting with your own picture."],["Custom","Studio","Your own shade",156,170,0,0,0,1,1,""],["Dune","Pendant","Fluted pendant",244,132,0,0,16,2,1,"A broad flared shade for a continuous landscape. The narrow end keeps the same opening as Kite and Twist."],["Tile","Flat","Window tile",170,130,0,0,0,3,1,"A flat rectangular lithophane for a window or an existing frame."],["Bend","Curved","Curved panorama",230,110,0,0,0,3,1,"Wrap a landscape across a gentle arc. Width measures the straight line between the two ends."],["Arch","Flat","Arched portrait",118,170,0,0,0,3,1,"A soft arch for portraits and tall subjects."],["Heart","Flat","Heart keepsake",180,164,0,0,0,3,1,"Centre two faces under the lobes or frame a favourite detail."],["Hex","Flat","Hexagon tile",154,134,0,0,0,3,1,"A six-sided photo tile. Use the same dimensions for a matching collection."],["Oval","Flat","Oval medallion",124,160,0,0,0,3,1,"Make an oval portrait or set equal dimensions for a circle."],["Freeform","Custom","Custom photo art",150,175,0,0,0,3,1,"Drag the handles to design a mirrored outline. Your photo stays in proportion as you trim the edges."],["Aura","Bedside","Soft capsule",148,174,0,0,0,1,1,"A softly rounded capsule wraps your photo in a calm bedside glow. Start with a portrait or a quiet landscape."],["Pebble","Bedside","Sculpted pebble",174,138,0,0,0,1,1,"A low, sculpted silhouette with a full belly and a gently tapered crown. A wide photo follows the curved surface."],["Reed","Bedside","Fluted lantern",128,192,0,18,12,1,1,"A slender lantern with fine turning flutes. Try a botanical photo or a simple high-contrast image."]],Eu=[[.76,.9,1,.98,.95,.88,.78],[.76,.93,1,.95,.84,.7,.57],[.9,.93,.96,1,.97,.93,.9]];var mc=n=>n>=15&&n<=17,Au=[2,3,6,4,0,5,6,6,2,6,5,4,0,1,3,5,6,1],Le=n=>n.i>=8&&n.i<=14,gn=n=>Le(n)||n.i===2||n.i===5,gr=n=>Le({i:n})?[3,0,1,4]:n===6?[0,1,2]:[0,1,7].includes(n)?[2]:[0,1];function Cu(n){let[,,,t,e,i,s,r,a,o]=Tu[n];return{...globalThis.Wind.options,...globalThis.LumaSettings?.colourDefaults||{},matchBase:1,i:n,w:t,h:e,sides:i,twist:s,ribs:r,power:a,repeats:o,r:n===14?[.67,.88,1,.85,.66,.84,.68]:(mc(n)?Eu[n-15]:hc[n]||hc[3]).slice(),low:1,high:2.8,picture:Au[n],zoom:1,offset:0,vertical:0,contrast:1,colour:n===5,holder:14,mounts:1,clipStep:40,clipLift:.32,grip:.38,tape:gn({i:n})?6:8,tapeH:gn({i:n})?12:1.5,pedestal:7,bough:65,treeLean:12,treeRise:58,treeStem:16,bend:20,length:2e3,cut:25,arc:80,brightness:100,origin:n,frame:1,fastener:1,bezel:n===11?22:n===12?16:12,depth:12,gap:.3,lip:2.4,finish:6,mould:[.12,.34,.25,.95,.8,.36,.15],stand:7,foot:[1,1,1,1,1,1,1],lift:12,spread:88,reach:38,baseFinish:6,recessW:150,recessH:100,sightW:144,sightH:94,stockDepth:10,stockW:174,stockH:124,stockT:16,teaStyle:0,teaCount:0,teaD:38,teaH:35,teaBase:10,setback:12,plan:Pu[0][1].slice()}}var Ds=n=>Math.round(n*100)/100;function ii(n){return Le(n)&&n.frame===2}function Ru(n){ii(n)&&(n.w=Ds(n.recessW-2*n.gap),n.h=Ds(n.recessH-2*n.gap))}var Pu=[["Lagoon",[.08,.68,1,.91,.77,.44,.05]],["Prism",[.5,1,.84,.35,.29,.26,.23]],["Manta",[1,.74,.19,.12,.19,.65,1]],["Petal",[.14,.92,.34,.96,.19,.77,.05]]];function _r(n){let t=n.teaD+7.8,e=ii(n)?n.sightW:n.w-2*n.lip,i=ii(n)?n.sightH:n.h-2*n.lip,s=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/t))),r=Math.max(1,Math.min(4,Math.ceil(e/100))),a=Math.max(1,Math.min(s,n.teaCount||r)),o=n.teaCount>s,l=i>105,c=e/a>100,m=(ii(n)?n.stockDepth:n.depth)+n.setback+(n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0)>62,g=l||c||m,u=[];o&&u.push("Reduced to "+a+" to fit this width."),c&&(u.push("The edges may look dark."),s>=r&&u.push("Try "+r+" LED tea lights.")),l&&u.push("The top may look dark even with more lights along the base."),m&&!c&&!l&&u.push("The image may look dark at this distance."),g?u.push(ii(n)?"Consider a strip backlight in a suitably deep frame or use a smaller lithophane.":"Consider an LED strip backlight or reduce the lithophane size."):u.push("Allow for a soft glow. Test brightness with your actual LED and print.");let _=u.join(" "),f=a>1?(e-12-t)/(a-1):100,y=Math.max(t,Math.min(100,e/a,f));return{pitch:t,spacing:y,maxCount:s,suggested:r,count:a,tall:l,wide:c,deep:m,clipped:o,dim:g,tip:_}}function Iu(n,t){let e=n.teaD/2+.4,i=e+3.5,s=t.slot/2,r=s+5,a=-r-n.setback-i,o=r+13,l=a-i-12,c=[o,r,-r,a+i,a,a-i,l],m=_r(n),g=m.count,u=m.spacing*(g-1)/2,_=Array.from({length:g},(M,C)=>(2*C+1-g)*m.spacing/2),f=Math.max(u+i+6+(n.spread-38)*.24,t.W*n.spread/200),y=[10,20,20,i+3+u,i+3+u,i+3+u,10],d=(M,C)=>{let S=(M+C)/6,E=n.teaStyle===1?Ge(n.plan[M],n.plan[M+1],C):xr({i:14,r:n.plan},S),U=y;return Ge(Ge(U[M],U[M+1],C),f,E)},p=[],w=[12,10,12,16,16,12],b=0;for(let M=0;M<6;M++)for(let C=0;C<=w[M];C++){if(C===0&&M)continue;let S=C/w[M],E=Ge(c[M],c[M+1],S),U=d(M,S);p.push({x:U,d:E,stage:M+S}),b=Math.max(b,2*U)}for(let M of[1,-1]){let C=M*s,S=p.findIndex(v=>v.d<C);if(Math.abs(p[S-1].d-C)<1e-5||Math.abs(p[S].d-C)<1e-5)continue;let{x:E,stage:U}=p[S-1],V=(C-p[S-1].d)/(p[S].d-p[S-1].d);p.splice(S,0,{x:Ge(E,p[S].x,V),stage:Ge(U,p[S].stage,V),d:C})}return{r:e,A:i,slot:s,lip:r,center:a,front:o,back:l,z:c,max:f,rows:p,maxWidth:b,depth:o-l,half:d,guide:m,count:g,extra:u,limits:y,centres:_}}function mr(n){let t=ii(n),e=!n.frame,i=e?n.w:t?n.stockW:n.w+2*(n.gap+n.bezel),s=e?n.h:t?n.stockH:n.h+2*(n.gap+n.bezel),r=n.i===9?n.w*.5*Math.tan(n.arc*Math.PI/720):0,a=e?0:t?n.stockDepth-n.high:n.depth,o=e?n.high:t?n.stockT-a:r+n.high+2.35+4*Math.max(...n.mould),l=a+o,c=!!n.stand,m=n.i===9&&n.power>=2?r:0,g=l-(e?0:m),u=n.arc*Math.PI/360,_=m&&!e?Math.min(8,n.bezel**2*Math.sin(u)/(4*n.w*Math.cos(u)**3)):0,f=(o-(e?0:m)-a-_)/2,y=c&&n.stand===7,d=y?i*(n.i===13||n.i===11?.69:.98):i*n.spread/100,p=g+(e&&n.stand!==3?.5:.8)+_,w=e&&n.stand!==3?9:5,b=y?Math.max(p+(e?26:10),s*.28):p+n.reach,M=c?n.lift:0,C={W:i,H:s,curve:r,depth:a,front:o,seat:l,width:d,reach:b,slot:p,foot:M,stand:c,lip:w,bare:e,bow:m,mid:f};if(c&&n.stand===3){let S=Iu(n,C);Object.assign(C,{tea:S,reach:S.depth,width:S.maxWidth,foot:n.teaBase})}return C}function Us(n,t=n.power){return t===0?2+Math.max(8,n.tapeH)+6+1.5:t===1?16+1.5:5}function Oo(n){if(!Le(n))return"";if(ii(n)){if(n.i!==8)return"A measured rectangular frame needs a flat Tile insert.";if(n.w<80||n.w>350||n.h<80||n.h>350)return"The resulting insert must be 80\u2013350 mm on each side.";if(n.stockW<=n.recessW||n.stockH<=n.recessH||n.stockT<=n.stockDepth)return"Check the outside dimensions. Each must exceed the matching recess measurement.";if(n.w-n.sightW<2||n.h-n.sightH<2)return"Leave at least 1 mm of overlap per edge beyond the visible window.";if(n.stockDepth<n.high+.3)return"The relief needs more recess depth. Reduce the shadows or use a deeper frame."}return""}function ko(n){if(n.power===4){let i=_r(n);return{name:i.count+" \xD7 LED tea light"+(i.count===1?"":"s"),opening:Ds(n.teaD+.8),count:i.count,brightnessAdvice:i.tip}}if(n.power===3)return{name:"Daylight",opening:0};if(n.power===2)return{name:"E"+n.holder+" \xB7 \xD842 mm shade",opening:42,top:!0,adapter:n.holder===14?28:0};if(n.power===1)return{name:"USB \xB7 \xD860 \xD7 8 mm",opening:60.6,top:!1};let t=Ns(n),e=t.tower?2*t.inner:0;return{name:(t.tower?"USB wrap \xB7 ":"USB side bend \xB7 ")+n.tape+" mm strip",supply:"5 V USB with inline dimmer",sources:globalThis.Wind.supplies(t.tower),mounts:t.clips.length,clipPairs:n.mounts===1?t.clips.length:0,sections:t.runs?.map(i=>i.mm),links:t.joins?.length,level:n.brightness/10,opening:t.tower?Math.ceil(e+2*n.tapeH+12):0,top:!1,core:e,side:e,len:t.tower?t.rise+n.tape:t.outer*2+n.tape,count:t.total?1:0,total:t.total,turns:t.turns,path:t.name}}var uc=new WeakMap;function Bo(n){let t=Math.min(n.w,n.h);if(n.i===2)return[Math.min(.428*n.h,n.w/2),0];if(n.i===5){let s=Math.min(n.w/2,n.h/2);return[s,s-n.h/2]}if(!Le(n))return[t/2,0];let e=0,i=0;for(let s=-10;s<=10;s++){let r=n.h*s/50,a=t/2;for(let o=0;o<=120;o++){let l=o/120;for(let[c,m]of[[l,0],[l,1],[0,l],[1,l]]){let g=Fs(n,c,m);a=Math.min(a,Math.hypot(g[0],(g[1]-.5)*n.h-r))}}(a>e+1e-5||Math.abs(a-e)<1e-5&&Math.abs(r)<Math.abs(i))&&(e=a,i=r)}return[e,i]}function Lu(n){if(Le(n))return boundaryOf(n,0,96);let t=[],e=[];for(let i=0;i<=120;i++){let s=i/120,r=(s-.5)*n.w,a=n.i===5?0:.061*n.h*Math.sin(rn*s);t.push([r,-n.h/2+a]),e.unshift([r,n.h/2+a-(n.i===5?Math.min(n.w*.5,n.h*.59)*(1-Math.sqrt(1-(2*s-1)**2)):0)])}return t.concat(e)}function Ns(n){let t=[n.i,n.w,n.h,n.tape,n.tapeH,n.length,n.cut,n.bend,n.r,n.mounts,n.clipStep,n.depth,n.arc,...Object.keys(globalThis.Wind.options).map(c=>n[c])].join("/"),e=uc.get(n);if(e&&e.key===t)return e.value;let[i,s]=gn(n)?Bo(n):[0,0],r=gn(n)?null:Math.max(n.bend,si(n.w*.166,21,35)),a=n.i===13?Math.abs(n.w-n.h)<2?"round":"oval":"rect",o=gn(n)?Lu(n):null,l=globalThis.Wind.flat({...n,kind:a,outline:o,clearHeight:(Le(n)?mr(n).depth:Us(n))-2,radius:i-5-n.tape/2,cy:s,core:r,height:n.h-22,tape:n.tape,thick:n.tapeH,length:n.length,cut:n.cut,bend:n.bend,mounts:n.mounts,clipStep:n.clipStep});return uc.set(n,{key:t,value:l}),l}var Du="Bloom has a narrow, flared throat. An LED strip tower and its wiring cannot be installed in this design. Choose the USB puck.";function gc(n){let t=ko(n),e=n.sides>=3?Math.cos(Math.PI/n.sides)*(n.i===3?Math.SQRT2:1):1,i=n.ribs?.91:1,s=n.power===0?Math.min(1,(t.len+10)/n.h):10/n.h,r=0,a=n.r[0];for(let o=1;o<=6;o++){let l=Math.min(o/6,s),c=xr(n,l);if(c<a&&(a=c,r=l),l===s)break}return{available:Math.floor((n.w*a*e*i-8)*10)/10,z:Math.round(r*n.h),minimum:Math.ceil((t.opening+8)/(a*e*i))}}function zo(n){if(!gr(n.i).includes(n.power))return"This light is incompatible with the selected shape.";if(Oo(n))return Oo(n);if(Le(n)&&n.power===4!=(n.stand===3))return"Choose a compatible stand and light.";if(n.power===4){if(_r(n).maxCount<1)return"The visible width is too small for this LED recess. Use a smaller LED or a wider frame.";let e=mr(n);return n.teaH-4<(e.H-(ii(n)?n.sightH:n.h-2*n.lip))/2+4?"The LED sits below the window. Choose a taller LED or a narrower bottom border.":""}if(n.power===3||n.power===2)return"";if(Le(n)){if(!n.frame)return _c;let e=mr(n).depth;if(e+1e-6<Us(n))return"This light needs "+Ds(Us(n))+" mm behind the insert. Only "+Ds(e)+" mm is available."}if(gn(n)&&n.power===1&&Bo(n)[0]<33.5)return"A \xD860 mm light and seat need a wider part of the picture. Enlarge it or choose daylight.";if(n.power===0&&(n.i===4||n.origin===4))return Du;let t=ko(n);if(n.power===0&&Ns(n).error)return Ns(n).error;if(!gn(n)){let e=gc(n);if(e.available<t.opening)return"At "+e.z+" mm from the base, the profile allows \xD8"+e.available+" mm. "+(n.power===0?"The wired tower":"The USB seat")+" needs \xD8"+t.opening+" mm. "+(e.minimum<=350?"Increase width to at least "+e.minimum+" mm or widen the profile.":"Widen the profile or use another light.")}return""}var _c="USB lights need a frame. A frameless picture uses daylight or an LED tea light.";function xc(n,t){let e={...n,power:t};return Le(n)&&t<2&&(e.fastener=1),Le(n)&&t===4?(e.stand=3,e):(Le(n)&&e.stand===3&&(e.stand=7),Le(n)&&t!==3&&n.frame===1&&(e.depth=Math.max(n.depth,Math.ceil(Us(n,t)))),e)}function Uu(n,t){if(!gr(n.i).includes(t))return"Unavailable for this shape.";if(t===3||t===2)return"";if(Le(n)&&!n.frame&&t<2)return _c;let e=xc(n,t),i=zo(e);return t===0&&gn(e)&&i&&i===Ns(e).error?"":i}function yc(n,t){let e=n.power===2,i=(e?1-t:t)*n.h,s=e?Math.min(50,n.h*.29):Math.min(32,n.h*.24);return si((i-(e?3:10))/s,0,1)}function vc(n,t,e){return Ge(4,Ge(n.high,n.low,e),yc(n,t))}function Fs(n,t,e){let i=2*t-1,s=Math.abs(i),r=Math.min(.99999,s);if(n.i===14)return[(t-.5)*n.w*xr(n,e),e,0];let a=0,o=1,l=0;if(n.i===9){let m=n.arc*Math.PI/360,g=n.w/(2*Math.sin(m));l=Math.sqrt(g*g-(i*n.w*.5)**2)-g*Math.cos(m)}else n.i===10?o=1-Math.min(.58,n.w/(2*n.h))*(1-Math.sqrt(1-i*i)):n.i===11?(a=.66*r**1.25,o=.66+.34*Math.sqrt(1-(2*r-1)**2)):n.i===12?(a=Math.max(0,r-.5),o=1-a):n.i===13&&(a=.5-.5*Math.sqrt(1-r*r),o=1-a);let c=Math.max(0,1.2/n.h-(o-a))*.5;return[(t-.5)*n.w,Ge(a-c,o+c,e),l]}function xr(n,t){let e=si(6*t,0,6),i=Math.min(5,Math.floor(e)),s=e-i,r=n.r[i],a=n.r[i+1];if(n.i===0||n.i===3)return Ge(r,a,s);let o=(m,g)=>m*g>0?2*m*g/(m+g):0,l=i===0?a-r:o(r-n.r[i-1],a-r),c=i===5?a-r:o(a-r,n.r[i+2]-a);return r+s*(l+s*(3*(a-r)-2*l-c+s*(l+c-2*(a-r))))}function Nu(n){return n.power===1?60.6:n.power===2?42:Math.ceil(2*Math.max(n.bend,si(n.w*.166,21,35))+2*n.tapeH+12)}function Mi(n,t,e){let i=n.sides,s=t-n.twist/360*rn*(e-.5),r=n.w/2*xr(n,e);if(i>=3){let a=Su(s+Math.PI/i,rn/i)-Math.PI/i,o=Math.cos(Math.PI/i)/Math.cos(a);n.i===3&&(o*=Math.SQRT2),n.i===1&&(o=Ge(1,o,.72)),r*=o}return n.ribs&&(r*=1-.045*(1-Math.cos(n.ribs*s))),n.i!==3&&(n.power===0||n.power===1||n.power===2)&&(r=Ge(Nu(n)/2+4,r,yc(n,e))),r}function Fu(n){let t=0,e=0,i=1/0;for(let s=0;s<=96;s++){let r=Mi(n,rn*s/96,0);for(let a=1;a<=90;a++){let o=Mi(n,rn*s/96,a/90);t=Math.max(t,Math.abs(o-r)*90/n.h),e=Math.max(e,2*o,2*r),i=Math.min(i,o,r),r=o}}return{slope:Math.round(Math.atan(t)*360/rn),span:Math.round(e),neck:Math.floor(2*(i-n.high))}}function dc(n,t,e,i){let s=n.picture===7&&n.photos?.length>1,r=gn(n)?e:pc(.5+(wc(n,e,i)-.5)*(s?1:n.repeats)),a=Math.floor(r*(t.w-1)),o=Math.floor((1-i)*(t.h-1)),l=(a+o*t.w)*4,c=s?n.photos[Math.min(n.photos.length-1,Math.floor(r*n.photos.length))].contrast:n.contrast,m=t.rgba,g=si(((m[l]*.2126+m[l+1]*.7152+m[l+2]*.0722)/255-.5)*c+.5,0,1);return Ge(.52,g,Math.min(1,Math.min(r,1-r)*60,Math.min(i,1-i)*n.h/2.5))}function bc(n){if(Le(n)){let s=4*Math.ceil(n.w/.5/4),r=Math.ceil(n.h/.5);return{cols:s,rows:r,triangles:4*(s*r+s+r)}}let t=n.sides||6,e=Math.ceil(si(Math.PI*n.w/.95,260,650)/t)*t,i=Math.ceil(si(n.h/.72,130,340));return{cols:e,rows:i,triangles:4*e*(i+1)}}function Ou(n,t){if(!Le(n)&&n.i!==6&&!mc(n.i))throw Error("Use Create shape to make a test shell.");if(!gr(n.i).includes(n.power)||![14,27].includes(n.holder)||zo(n))throw Error("Review the lighting fit.");let{cols:e,rows:i,triangles:s}=bc(n),r=new ArrayBuffer(84+50*s),a=new DataView(r);a.setUint32(80,s,!0);let o=84;function l(f){a.setFloat32(o,f,!0),o+=4}function c(f,y,d){let p=y[0]-f[0],w=y[1]-f[1],b=y[2]-f[2],M=d[0]-f[0],C=d[1]-f[1],S=d[2]-f[2],E=w*S-b*C,U=b*M-p*S,V=p*C-w*M,v=Math.hypot(E,U,V);if(!(v>1e-10))throw Error("Degenerate face. Change the outline.");l(E/v),l(U/v),l(V/v);for(let h of[f,y,d])l(h[0]),l(h[1]),l(h[2]);o+=2}if(Le(n)){let f=(d,p,w,b)=>{c(d,p,w),c(d,w,b)},y;for(let d=0;d<=i;d++){let p=[];for(let w=0;w<=e;w++){let b=w/e,[M,C,S]=Fs(n,b,d/i),E=C*n.h,U=Ge(n.high,n.low,dc(n,t,si(M/n.w+.5,0,1),C)),V=[M,E,S],v=[M,E,S+U];if(p.push([V,v]),w){let[h,I]=p[w-1];if(d===0&&f(h,V,v,I),d===i&&f(h,I,v,V),d){let[F,D]=y[w-1],[A,x]=y[w];f(D,x,v,I),f(F,h,V,A)}}if(d&&(!w||w===e)){let[h,I]=y[w];w?f(h,V,v,I):f(h,I,v,V)}}y=p}if(o!==r.byteLength)throw Error("Incomplete file.");return r}function m(f){let y=[],d=[],p=f/i,w=p*n.h;for(let b=0;b<e;b++){let M=b/e,C=rn*(M-.5),S=Mi(n,C,p),E=Math.sin(C),U=-Math.cos(C),V=S-vc(n,p,dc(n,t,M,p));if(!(V>1))throw Error("Increase the neck diameter.");y.push([E*S,U*S,w]),d.push([E*V,U*V,w])}return[y,d]}function g(f,y){for(let d=0;d<e;d++){let p=(d+1)%e;c(f[d],f[p],y[p]),c(f[d],y[p],y[d])}}let[u,_]=m(0);g(_,u);for(let f=1;f<=i;f++){let[y,d]=m(f);g(u,y),g(d,_),u=y,_=d}if(g(u,_),o!==r.byteLength)throw Error("Incomplete file.");return r}typeof module<"u"&&(module.exports={routeFor:Ns,lightCircle:Bo,teaSizing:_r,artSize:mr,frameIssue:Oo,withLight:xc,choiceIssue:Uu,minTray:Us,syncInsert:Ru,throat:gc,start:Cu,analyse:Fu,testSTL:Ou,dimensions:bc,hardware:ko,fitIssue:zo,allowed:gr,tilePoint:Fs,radius:Mi,wall:vc});function ku(n){if(gn(n))return n.w;let t=0,e;for(let i=0;i<=720;i++){let s=(i/720-.5)*rn,r=Mi(n,s,.5),a=[r*Math.sin(s),-r*Math.cos(s)];e&&(t+=Math.hypot(a[0]-e[0],a[1]-e[1])),e=a}return t}function Bu(n){let t=[],e=(i,s)=>{if(n.i===5){let o=Math.min(n.w*.5,n.h*.59);return[(i-.5)*n.w,s*(n.h-o+o*Math.sqrt(Math.max(0,1-(2*i-1)**2)))-n.h/2]}if(n.i===2)return[(i-.5)*n.w,(s-.5)*n.h+.061*n.h*Math.sin(rn*i)];let[r,a]=Fs(n,i,s);return[r,(a-.5)*n.h]};for(let i=0;i<4;i++)for(let s=0;s<128;s++){let r=s/128;t.push(e(i===0?r:i===1?1:i===2?1-r:0,i===0?0:i===1?r:i===2?1:1-r))}return t}globalThis.LumaGallerySurface={wrapWidth:ku,outline:Bu,radius:Mi,panel:gn,tilePoint:Fs,isArt:Le};var fc=new WeakMap;function Mc(n){let t=[n.w,n.sides,n.ribs,n.r,n.power,n.holder,n.twist].join("/"),e=fc.get(n);if(e?.key===t)return e;let i=[0],s=720,r;for(let l=0;l<=s;l++){let c=(l/s-.5)*rn,m=Mi(n,c,.5),g=[m*Math.sin(c),-m*Math.cos(c)];r&&i.push(i.at(-1)+Math.hypot(g[0]-r[0],g[1]-r[1])),r=g}let a=i.at(-1),o={key:t,lengths:Float64Array.from(i,l=>l/a),total:a};return fc.set(n,o),o}function wc(n,t,e){let i=pc(t-n.twist/360*(e-.5))*720,s=Math.floor(i),r=Mc(n).lengths;return Ge(r[s],r[s+1],i-s)}function zu(n,t,e){let i=Mc(n).lengths,s=0,r=720;for(;r-s>1;){let o=s+r>>1;i[o]>t?r=o:s=o}return((s+(t-i[s])/(i[r]-i[s]))/720-.5)*rn+n.twist/360*rn*(e-.5)}Object.assign(globalThis.LumaGallerySurface,{photoU:wc,photoAngle:zu});function Ho(n,t,{span:e=4,seamWidth:i=0}={}){let s=Array.from(n.v,u=>Math.round(u*1e4)/1e4),r=[];for(let u=0;u<n.t.length;u+=3){let _=n.t[u],f=n.t[u+1],y=n.t[u+2];r.push(_,f,y)}for(let u=0;u<12;u++){let _=new Map,f=(p,w)=>p<w?p+":"+w:w+":"+p,y=(p,w)=>{let b=f(p,w);if(_.has(b))return;let M=s[3*p]-s[3*w],C=s[3*p+1]-s[3*w+1];if(Math.hypot(M,C)>e){let S=s.length/3;s.push((s[3*p]+s[3*w])/2,(s[3*p+1]+s[3*w+1])/2,(s[3*p+2]+s[3*w+2])/2),_.set(b,S)}};for(let p=0;p<r.length;p+=3)y(r[p],r[p+1]),y(r[p+1],r[p+2]),y(r[p+2],r[p]);if(!_.size)break;if(s.length>9e6)throw Error("Colour mesh is too large. Choose coarser image spacing.");let d=[];for(let p=0;p<r.length;p+=3){let w=r[p],b=r[p+1],M=r[p+2],C=_.get(f(w,b)),S=_.get(f(b,M)),E=_.get(f(M,w)),U=C!==void 0,V=S!==void 0,v=E!==void 0;U&&V&&v?d.push(w,C,E,C,b,S,E,S,M,C,S,E):U&&V?d.push(w,C,M,C,S,M,C,b,S):V&&v?d.push(b,S,w,S,E,w,S,M,E):v&&U?d.push(M,E,b,E,C,b,E,w,C):U?d.push(w,C,M,C,b,M):V?d.push(b,S,w,S,M,w):v?d.push(M,E,b,E,w,b):d.push(w,b,M)}r=d}let a=[],o=new Uint32Array(s.length/3),l=new Map;for(let u=0;u<s.length;u+=3){let _=t(s[u]*(i?1-.02/i:1),s[u+1],s[u+2]),f=_.map(d=>Math.round(d*1e5)).join("/");if(!_.every(Number.isFinite))throw Error("Invalid colour surface.");let y=l.get(f);y===void 0&&(y=a.length/3,l.set(f,y),a.push(..._)),o[u/3]=y}let c=[],m=new Map;for(let u=0;u<r.length;u+=3){let _=o[r[u]],f=o[r[u+1]],y=o[r[u+2]];if(_===f||f===y||_===y)continue;let d=[_,f,y].sort((p,w)=>p-w).join("/");if(m.has(d)){c[m.get(d)]=-1;continue}m.set(d,c.length),c.push(_,f,y)}let g=[];for(let u=0;u<c.length;u+=3)c[u]!==-1&&g.push(c[u],c[u+1],c[u+2]);return{...n,v:Float32Array.from(a),t:Uint32Array.from(g)}}function Vo(n){let t=new Float32Array(n.reduce((r,a)=>r+a.v.length,0)),e=new Uint32Array(n.reduce((r,a)=>r+a.t.length,0)),i=0,s=0;for(let r of n){t.set(r.v,i);for(let a of r.t)e[s++]=a+i/3;i+=r.v.length}return{v:t,t:e}}function yr(n,t,e,i,s,r,a){let o=e,l=1;for(a[t+o]=1;o<i;){let c=Math.min(i,o+r),m=n[t+o],g=o+1,u=-1/0,_=1/0;for(let f=g;f<=c;f++){let y=f-o,d=n[t+f]-m,p=d/y;if(p>=u&&p<=_&&(g=f),u=Math.max(u,(d-s)/y),_=Math.min(_,(d+s)/y),u>_)break}a[t+g]=1,l++,o=g}return l}function Sc(n,t,e,i){let{m:s,n:r,doses:a}=n,o=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),c=new Uint8Array(o*l);for(let g=0;g<l;g++)for(let u=0;u<o;u++){let _=3*(g*i*s+u*e),f=a[_+t];f&&(c[g*o+u]=8*((t?a[_]:0)+(t>1?a[_+1]:0))+f)}let m=null;for(let g=0;g<5;g++){let u=c.slice(),_=[];for(let f=0;f<l;f++)for(let y=0;y<o;y++){let d=f*o+y,p=u[d];if(p===0)continue;let w=1;for(;y+w<o&&u[d+w]===p;)w++;let b=w,M=1,C=w;for(let S=1;f+S<l&&u[d+S*o]===p;S++){let E=1;for(;E<w&&u[d+S*o+E]===p;)E++;if(g===0&&E<w)break;w=E;let U=(S+1)*w;(g===1||U>C||U===C&&g===3)&&(b=w,M=S+1,C=U)}if(g===4){for(b=1;y+b<o&&u[d+b]===p;)b++;for(M=1;f+M<l;){let S=d+M*o;if(y&&u[S-1]===p||y+b<o&&u[S+b]===p)break;let E=0;for(;E<b&&u[S+E]===p;)E++;if(E<b)break;M++}}for(let S=0;S<M;S++)u.fill(0,d+S*o,d+S*o+b);_.push(y*e,y+b===o?s:(y+b)*e,f*i,f+M===l?r:(f+M)*i,p)}(m===null||_.length<m.length)&&(m=_)}return m}function vr(n,t,e,i){let{m:s,n:r,u:a,v:o,z:l}=t,c=n.shape===1,m=s+1,g=a/s,u=Math.max(2,Math.floor(.62/g)),_=.006,f=new Uint8Array(l.length),y=new Int32Array(r+1),d=new Int32Array(r+1),p=I=>c?a*.5*Math.sqrt(Math.max(0,1-(2*I/r-1)**2)):a*.5,w=0;for(let I=0;I<=r;I++){let F=p(I),D=I*m;if(y[I]=w,F<1e-5){d[I]=w++;continue}let A=c?Math.floor((.5-F/a)*s+1e-4):0,x=s-A;if(n.compact){let Y=c&&x-A>2?1:0;Y&&(f[D+A]=f[D+x]=1,w+=2),w+=yr(l,D,A+Y,x-Y,.01,Math.max(1,Math.floor(1.6/g)),f),d[I]=w-1;continue}let B=A,N=0,O=-1/0,W=1/0;f[D+A]=1,w++;for(let Y=A+1;Y<=x;Y++){let it=Y-B,lt=l[D+Y]-l[D+B],X=lt/it;it>1&&(X<O||X>W||it>u||c&&(Y===A+2||Y===x))&&(B=Y-1,f[D+B]=1,w++,O=-1/0,W=1/0),N=l[D+Y]-l[D+B],O=Math.max(O,(N-_)/(Y-B)),W=Math.min(W,(N+_)/(Y-B))}f[D+x]=1,d[I]=w++}let b=[];for(let I=y[0];I<=d[0];I++)b.push(I);for(let I=1;I<r;I++)b.push(d[I]);for(let I=d[r];I>=y[r];I--)b.push(I);for(let I=r-1;I>0;I--)b.push(y[I]);let M=b.length,C=new Float32Array(3*(w+(i?3:1)*M+1)),S=new Uint32Array(3*(2*w+(i?6:2)*M-2)),E=0,U=0;function V(I,F,D){C[E++]=I,C[E++]=F,C[E++]=e+D}function v(I,F,D){S[U++]=I,S[U++]=F,S[U++]=D}for(let I=0;I<=r;I++){let F=p(I),D=o*(I/r-.5),A=I*m;if(F<1e-5)V(0,D,l[A+(s>>1)]);else for(let W=0;W<=s;W++){if(!f[A+W])continue;let Y=Math.max(-F,Math.min(F,(W/s-.5)*a));V(Y,D,l[A+W])}if(I===0)continue;let x=y[I-1],B=y[I],N=d[I-1],O=d[I];for(;x<N||B<O;)B===O||x<N&&C[3*(x+1)]-C[3*B]<=C[3*(B+1)]-C[3*x]?(v(x,x+1,B),x++):(v(x,B+1,B),B++)}if(i){let I=0;for(let F of[Math.min(.11,n.band*.25),n.band]){let D=E/3;for(let A=0;A<M;A++){let x=3*b[A];V(C[x]*((a+2*F)/(a+2*I)),C[x+1]*((o+2*F)/(o+2*I)),n.edge)}for(let A=0;A<M;A++){let x=(A+1)%M;v(b[A],D+A,D+x),v(b[A],D+x,b[x])}for(let A=0;A<M;A++)b[A]=D+A;I=F}}let h=E/3;for(let I of b)V(C[3*I],C[3*I+1],0);V(0,0,0);for(let I=0;I<M;I++){let F=(I+1)%M;v(b[I],h+I,h+F),v(b[I],h+F,b[F]),v(h+M,h+F,h+I)}if(E!==C.length||U!==S.length)throw Error("Relief triangulation failed.");return{v:C,t:S}}function Tc(n,t,e,i,s){if(t.tube)return Hu(n,t,e,i,s);let{w:r,h:a,R:o,circle:l,D:c}=t,m=new Float32Array((e+1)*(i+1));for(let g=0;g<=i;g++){let u=g/i;for(let _=0;_<=e;_++){let f=_/e,y=l?o-Math.hypot((f-.5)*r,(u-.5)*a):Math.min(r*Math.min(f,1-f),a*Math.min(u,1-u));m[g*(e+1)+_]=s(f,u,y)}}return vr(n,{m:e,n:i,u:r,v:a,z:m},c,!1)}function Hu(n,t,e,i,s){let{ri:r,zi:a,h:o}=t,l=i+1,c=new Float32Array(e*l),m=new Uint8Array(c.length),g=new Uint32Array(e+1),u=Math.max(2,Math.floor(.82*i/o)),_=.006,f=0;for(let M=0;M<e;M++){let C=M*l;g[M]=f;let S=0,E=-1/0,U=1/0;m[C]=1,f++,c[C]=n.edge;for(let V=1;V<=i;V++){let v=V/i,h=s(M/e,v,o*Math.min(v,1-v)),I=Math.max(0,o*(1-v)-n.band);if(c[C+V]=V===i?n.edge:Math.min(c[C+V-1]+.92*o/i,Math.max(h,n.edge-.92*I)),n.compact)continue;let F=V-S,D=(c[C+V]-c[C+S])/F;F>1&&(D<E||D>U||F>u)&&(S=V-1,m[C+S]=1,f++,E=-1/0,U=1/0);let A=c[C+V]-c[C+S];E=Math.max(E,(A-_)/(V-S)),U=Math.min(U,(A+_)/(V-S))}n.compact?f+=yr(c,C,0,i,.01,Math.max(1,Math.floor(1.6*i/o)),m)-1:(m[C+i]=1,f++)}g[e]=f;let y=new Float32Array(3*(f+2*e)),d=new Uint32Array(3*(2*f+4*e)),p=0,w=0,b=(M,C,S)=>{d[w++]=M,d[w++]=C,d[w++]=S};for(let M=0;M<e;M++){let C=2*Math.PI*(M/e-.5),S=Math.sin(C),E=-Math.cos(C);for(let U=0;U<=i;U++)if(m[M*l+U]){let V=r+c[M*l+U];y[p++]=V*S,y[p++]=V*E,y[p++]=a+o*U/i}for(let U=0;U<2;U++){let V=3*(f+M+e*U);y[V]=r*S,y[V+1]=r*E,y[V+2]=a+U*o}}for(let M=0;M<e;M++){let C=(M+1)%e,S=g[M+1]-1,E=g[C+1]-1,U=f+M,V=f+C,v=g[M],h=g[C];for(b(v,U,V),b(v,V,h),b(E,V+e,U+e),b(E,U+e,S),b(U,U+e,V),b(V,U+e,V+e);v<S||h<E;)h===E||v<S&&y[3*(v+1)+2]-y[3*h+2]<=y[3*(h+1)+2]-y[3*v+2]?(b(v,h,v+1),v++):(b(v,h,h+1),h++)}if(w!==d.length)throw Error("Sleeve triangulation failed.");return{v:y,t:d}}function On(n,t=!1){let e=Me(n),i=(e.tube?e.lightWidth:e.w)-2*n.band,s=e.h-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function br(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function Vu(n,t,e,i,s){let r=(g,u)=>{let _=!1;for(let f=0,y=n.length-1;f<n.length;y=f++){let[d,p]=n[f],[w,b]=n[y];p>u!=b>u&&g<(w-d)*(u-p)/(b-p)+d&&(_=!_)}return _};if(![[t,e],[i,e],[i,s],[t,s]].every(([g,u])=>r(g,u)))return!1;let a=1e-8,o=t+a,l=i-a,c=e+a,m=s-a;for(let g=0,u=n.length-1;g<n.length;u=g++){let[_,f]=n[u],[y,d]=n[g];if(Math.max(_,y)<=o||Math.min(_,y)>=l||Math.max(f,d)<=c||Math.min(f,d)>=m)continue;let p=0,w=1;for(let[b,M,C,S]of[[_,y,o,l],[f,d,c,m]]){let E=M-b;if(E===0){if(b<=C||b>=S){w=-1;break}}else{let U=(C-b)/E,V=(S-b)/E;p=Math.max(p,Math.min(U,V)),w=Math.min(w,Math.max(U,V))}}if(p<w)return!1}return!0}function Go(n,t,e=!1,i=null){let s=i||On(n,e),{m:r,n:a,u:o,v:l}=s,[c,m]=br(n,s),g=new Uint8Array(r*a*3),u=t.rgb,_=new Float32Array((r+1)*(a+1));if(!u)throw Error("Choose a colour picture.");let f=ur(n),{ox:y=0,oy:d=0,full:p=s}=s,w=(t.w-1)/p.m,b=(t.h-1)/p.n,M=Int32Array.from({length:r+1},(U,V)=>3*Math.round((V+y)*w)),C=Int32Array.from({length:a+1},(U,V)=>3*t.w*Math.round((p.n-V-d)*b));for(let U=0;U<=a;U++)for(let V=0;V<=r;V++){let v=C[U]+M[V],h=u[v],I=u[v+1],F=u[v+2],D=(.72*Math.max(h,I,F)+.28*(.2126*h+.7152*I+.0722*F))/255;_[U*(r+1)+V]=n.lo+(n.hi-n.lo)*(1-D)}let S=n.blend??.78;function E(U,V){U+=y,V+=d;let v=n.cluster?2:1,h=Math.imul(Math.floor(U/(c*v))+4099*Math.floor(V/(m*v))+57,73244475);return h=Math.imul(h^h>>>16,73244475),.5+((h>>>0)/4294967296-.5)*S}for(let U=0,V;U<a;U=V){V=U+2*m>a?a:U+m;let v=n.shape===1?(Math.max(Math.abs(U-a/2),Math.abs(V-a/2))*2/a)**2:0;for(let h=0,I;h<r;h=I){if(I=h+2*c>r?r:h+c,n.colourOutline&&!Vu(n.colourOutline,o*(h/r-.5),l*(U/a-.5),o*(I/r-.5),l*(V/a-.5))||n.shape===1&&(Math.max(Math.abs(h-r/2),Math.abs(I-r/2))*2/r)**2+v>1)continue;let F=0,D=0,A=0;for(let Y=U;Y<=V;Y++){let it=Y===U||Y===V?.5:1;for(let lt=h;lt<=I;lt++){let X=lt===h||lt===I?it*.5:it,at=C[Y]+M[lt];F+=u[at]*X,D+=u[at+1]*X,A+=u[at+2]*X}}let x=1/((I-h)*(V-U));F*=x,D*=x,A*=x;let B=f(F,D,A,E(h,U)),N=B&7,O=B>>3&7,W=B>>6;for(let Y=U;Y<V;Y++)for(let it=h;it<I;it++){let lt=(Y*r+it)*3;g[lt]=N,g[lt+1]=O,g[lt+2]=W}}}return{m:r,n:a,u:o,v:l,z:_,doses:g}}function Ac(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),a=Math.min(n.n,Math.max(0,n.n*e)),o=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(a)),c=(l*n.m+o)*3;i[s]=n.doses[c],i[s+1]=n.doses[c+1],i[s+2]=n.doses[c+2];let m=l*(n.m+1)+o,g=r-o,u=a-l,_=n.m+1,f=n.z;return(f[m]*(1-g)+f[m+1]*g)*(1-u)+(f[m+_]*(1-g)+f[m+_+1]*g)*u}function Gu(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],a=[];for(let l of[t,t+n.edge])for(let c of[0,s])r.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function o(l,c,m,g){a.push(l,c,m,m,g,l)}for(let l=0;l<4;l++){let c=(l+1)%4;o(l,c,c+8,l+8),o(l+4,l+12,c+12,c+4),o(l,l+4,c+4,c),o(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(a)}}function Ec(n,t,e,i){let{m:s,n:r,u:a,v:o,doses:l}=n,c=t.compact?Sc(n,e,...br(t,n)):[],m=t.shape===1;if(!t.compact){let y=new Map;for(let d=0;d<r;d++){let p=new Map,w=-1,b=-1;for(let M=0;M<=s;M++){let C=(M+d*s)*3,S=0;if(M<s&&l[C+e]&&(!m||((Math.abs(M+.5-s/2)+.5)*2/s)**2+((Math.abs(d+.5-r/2)+.5)*2/r)**2<=1)&&(S=8*((e?l[C]:0)+(e>1?l[C+1]:0))+l[C+e]),b!==S){if(w>=0&&b>0){let E=(w*(s+1)+M)*64+b,U=y.get(E);U!==void 0?c[U+3]=d+1:(U=c.length,c.push(w,M,d,d+1,b)),p.set(E,U)}b=S,w=M}}y=p}}let g=c.length/5;if(!g)return null;let u=new Float32Array(g*24),_=new Uint32Array(g*36),f=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let y=0;y<g;y++){let d=y*5,p=a*(c[d]/s-.5),w=a*(c[d+1]/s-.5),b=o*(c[d+2]/r-.5),M=o*(c[d+3]/r-.5),C=c[d+4],S=i+.2+(C>>3)*.1,E=S+C%8*.1;u.set([p,b,S,w,b,S,w,M,S,p,M,S,p,b,E,w,b,E,w,M,E,p,M,E],24*y);for(let U=0;U<36;U++)_[y*36+U]=8*y+f[U]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:u,t:_}}function Cc(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(Gu(n,i));for(let r=0;r<3;r++)if(n.lazy){let a=r;for(;a<t.doses.length&&!t.doses[a];)a+=3;a<t.doses.length&&s.push({idx:r+1,make:()=>Ec(t,n,r,i)})}else{let a=Ec(t,n,r,i);a&&s.push(a)}return s}function Rn(n,t=!1){if(n.colour&&!t){let m=On(n);return{m:m.m,n:m.n,step:m.u/m.m,limited:!1}}let e=Me(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,a=Math.max(.06,n.pitch),o=Math.max(a,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/o)),c=Math.max(16,Math.floor(s/o));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:o>a+5e-6}}function Mr(n,t,e=!1,i=!0){let{h:s,w:r,R:a,ri:o,D:l,zi:c,circle:m,tube:g}=Me(n),{m:u,n:_}=Rn(n,e),f,y,d=0,p=0,w=!!n.colour;if(w&&!e){if(g){let x=Me(n),B={...n,shape:0,w:x.lightWidth,h:x.h,vertical:!1,lazy:!1},N=Mr(B,t,!1,i),O=Me(B).D,W=(it,lt,X)=>{let at=2*mn*it/x.lightWidth,ft=x.ri+X-O;return[ft*Math.sin(at),-ft*Math.cos(at),x.zi+lt+x.h/2]},Y=N.pieces.map(it=>Ho(it,W,{seamWidth:x.lightWidth}));return{...N,orient:"z",pieces:Y,mono:Vo(Y)}}let F=Go(n,t),D=vr(n,F,l,m||!i),A=i?Cc(n,F,D,l):[{idx:3,...D}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:D,pieces:A}}let b=w?new Uint8Array((u+1)*(_+1)*3):null,M=(F,D)=>Math.max(0,Math.min(t.w-1,Math.round(F*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-D)*(t.h-1)))),C=w?Go(n,t,!0):null;function S(F,D,A){if(A<=n.band+1e-4)return n.edge;if(w)return Ac(C,(F-.5)*(g?Me(n).lightWidth:r)/C.u+.5,(D-.5)*s/C.v+.5,b,d);let x=t.p[M(F,D)]/255,B=n.lo+(1-x)*(n.hi-n.lo);return n.edge+(B-n.edge)*Math.min(1,(A-n.band)/(g?.85:Math.max(.115,n.pitch)))}if(!w&&!e&&(n.compact||u*_>36e5)){let F=Tc(n,Me(n),u,_,S);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:F,pieces:[{idx:3,...F}]}}let E=(F,D,A)=>(f[d++]=F,f[d++]=D,f[d++]=A,d/3-1),U=(F,D,A)=>{y[p++]=F,y[p++]=D,y[p++]=A},V=(F,D,A,x)=>{U(F,A,x),U(F,x,D)},v=[];if(m){let F=Math.ceil(u/2),D=Array.from({length:F},(O,W)=>4*Math.ceil(mn*(W+1)*.5)),A=D.reduce((O,W)=>O+W,0),x=D[F-1];f=new Float32Array(3*(2+A+x)),y=new Uint32Array(3*(2*A+2*x)),E(0,0,l+S(.5,.5,a));let B=0,N=0;for(let O=0;O<F;O++){let W=d/3,Y=a*(O+1)/F,it=D[O];for(let lt=0;lt<it;lt++){let X=2*mn*lt/it,at=Y*Math.cos(X),ft=Y*Math.sin(X);E(at,ft,l+S(at/r+.5,ft/r+.5,a-Y))}if(O){let lt=0,X=0;for(;lt<N||X<it;)(X+1)*N<=(lt+1)*it?(U(B+lt%N,W+X%it,W+(X+1)%it),X++):(U(B+lt%N,W+X%it,B+(lt+1)%N),lt++)}else for(let lt=0;lt<it;lt++)U(0,W+lt,W+(lt+1)%it);N=it,B=W}for(let O=0;O<x;O++)v.push(B+O)}else{let F=g?new Float64Array(u):null,D=g?u:u+1,A=2*(u+_),x=D*(_+1)+(g?2*u:A+1);f=new Float32Array(x*3),y=new Uint32Array(3*(2*u*_+(g?6*u:3*A)));for(let B=0;B<=_;B++)for(let N=0;N<D;N++){let O=N/u,W=B/_;if(g){let Y=S(O,W,s*Math.min(W,1-W)),it=Math.max(0,s*(1-W)-n.band),lt=B?Math.min(F[N]+.92*s/_,Math.max(Y,n.edge-.92*it)):n.edge;F[N]=lt;let X=2*mn*(O-.5),at=o+lt;E(at*Math.sin(X),-at*Math.cos(X),c+W*s)}else E((O-.5)*r,(W-.5)*s,l+S(O,W,Math.min(r*Math.min(O,1-O),s*Math.min(W,1-W))));if(B<_&&N<u){let Y=B*D+N,it=B*D+(N+1)%D;U(Y,it,Y+D),U(it,it+D,Y+D)}}if(g){let B=d/3;for(let N=0;N<2;N++)for(let O=0;O<u;O++){let W=2*mn*(O/u-.5);E(o*Math.sin(W),-o*Math.cos(W),c+N*s)}for(let N=0;N<u;N++){let O=(N+1)%u,W=B+N,Y=B+O;V(N,O,W,Y),V(_*u+O,_*u+N,Y+u,W+u),U(W,W+u,Y),U(Y,W+u,Y+u)}}else{for(let B=0;B<u;B++)v.push(B);for(let B=0;B<_;B++)v.push(B*D+u);for(let B=u;B>0;B--)v.push(_*D+B);for(let B=_;B>0;B--)v.push(B*D)}}if(!g){let F=d/3;for(let A of v)E(f[3*A],f[3*A+1],l);let D=E(0,0,l);for(let A=0;A<v.length;A++){let x=(A+1)%v.length;V(v[A],v[x],F+A,F+x),U(D,F+x,F+A)}}if(d!==f.length||p!==y.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:f,t:y,ink:b},pieces:[{idx:3,v:f,t:y}]}}function Wo(n){let t=Rn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=Rn({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,a=e/(s.m*s.n),o=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||a>2||n.pitch===.06;return{n:e,heavy:l,mem:o,ratio:a,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function wr(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...Os(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Zi="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",wi=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function Os(n){let t=Me(n);return t.tea?[["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",sn[n.style]],["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?pn:fn)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,wi(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function Xo(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape===2&&n.style===5&&n.grain>0?"normal(auto)":""}function qo(n){return n.shape===2&&!n.kit&&!!n.mounts&&!n.calibration}function ks(n){let t=Me(n),e=Rn(n),i=new Map;if(n.colour){let s=On(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${Ke[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${Cn}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${Ke[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+rc(n)+`
`+(t.tube||n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.")+`
`:""}Housing   ${t.tube?"\xD8"+Fe(t.A*2)+" \xD7 "+Fe(t.zt+3.75):Fe(t.A*2)+" \xD7 "+Fe(t.B*2)+" \xD7 "+Fe(t.F)} without stand
Pattern   ${sn[n.style]} | ${(t.tube?pn:fn)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+Fe(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${bi(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape===2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${Xo(n)?"The Simple stand requests "+(n.shape===2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${qo(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${n.colour&&(t.tube||n.vertical)?globalThis.LumaPhoto?.warning||"Vertical colour printing can take much longer and waste substantial filament. Prefer monochrome unless using an independent multi-nozzle or multi-tool printer.":""} ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour&&n.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":wi(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${Zi}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function Rc(n,t,e,i,s){let r=ur(n)(t,e,i,.5),a=r&7,o=r>>3&7,l=r>>6;return[280*s*Math.exp(-.3*a-.052*o-.028*l),269*s*Math.exp(-.045*a-.55*o-.045*l),252*s*Math.exp(-.035*a-.053*o-1.045*l)]}function zs(n){let t=Me(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,Cn],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var Bs=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Yo(n,t,e){let i=Me(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${Ke[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${Ke[n.shape]}</h1>${i.tea?"<p>"+Cn+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:wi(i.tube)} \u2197</a><p>${Zi}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([a,o,l])=>a.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*o:-o).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([a,o,l])=>`<g fill="#295656" transform="translate(${a} ${-o}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${zs(n).map(([a,,o],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${Bs(a)}</b> \xB7 ${Bs(o)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${Os(n).map(([,a,o,l])=>`<tr><td>${a?a+" \xD7":""} ${Bs(o)}</td><td>${Bs(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${Bs(t)}</pre></html>`}var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wu=0,Pc=1,Xu=2;var Ph=1,qu=2,Gn=3,pi=0,ze=1,Wn=2,di=0,us=1,Ic=2,Lc=3,Dc=4,Yu=5,Ii=100,Zu=101,ju=102,$u=103,Ku=104,Ju=200,Qu=201,td=202,ed=203,Ta=204,Ea=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,ld=212,cd=213,hd=214,Aa=0,Ca=1,Ra=2,ms=3,Pa=4,Ia=5,La=6,Da=7,Ih=0,ud=1,dd=2,fi=0,fd=1,pd=2,md=3,gd=4,_d=5,xd=6,yd=7;var Lh=300,gs=301,_s=302,Ua=303,Na=304,vo=306,Fa=1e3,Ui=1001,Oa=1002,ln=1003,vd=1004;var Sr=1005;var bn=1006,Zo=1007;var Ni=1008;var Zn=1009,Dh=1010,Uh=1011,Ks=1012,Bl=1013,Fi=1014,Xn=1015,sr=1016,zl=1017,Hl=1018,xs=1020,Nh=35902,Fh=1021,Oh=1022,Mn=1023,kh=1024,Bh=1025,ds=1026,ys=1027,zh=1028,Vl=1029,Hh=1030,Gl=1031;var Wl=1033,qr=33776,Yr=33777,Zr=33778,jr=33779,ka=35840,Ba=35841,za=35842,Ha=35843,Va=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,ja=37812,$a=37813,Ka=37814,Ja=37815,Qa=37816,tl=37817,el=37818,nl=37819,il=37820,sl=37821,$r=36492,rl=36494,ol=36495,Vh=36283,al=36284,ll=36285,cl=36286;var Jr=2300,hl=2301,jo=2302,Uc=2400,Nc=2401,Fc=2402;var bd=3200,Md=3201;var Gh=0,wd=1,In="",an="srgb",_i="srgb-linear",Xl="display-p3",bo="display-p3-linear",Qr="linear",ye="srgb",to="rec709",eo="p3";var ji=7680;var Oc=519,Sd=512,Td=513,Ed=514,Wh=515,Ad=516,Cd=517,Rd=518,Pd=519,kc=35044;var Bc="300 es",qn=2e3,no=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=1234567,Zs=Math.PI/180,Js=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Be(n,t,e){return Math.max(t,Math.min(e,n))}function ql(n,t){return(n%t+t)%t}function Id(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ld(n,t,e){return n!==t?(e-n)/(t-n):0}function js(n,t,e){return(1-e)*n+e*t}function Dd(n,t,e,i){return js(n,t,1-Math.exp(-e*i))}function Ud(n,t=1){return t-Math.abs(ql(n,t*2)-t)}function Nd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Od(n,t){return n+Math.floor(Math.random()*(t-n+1))}function kd(n,t){return n+Math.random()*(t-n)}function Bd(n){return n*(.5-Math.random())}function zd(n){n!==void 0&&(zc=n);let t=zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hd(n){return n*Zs}function Vd(n){return n*Js}function Gd(n){return(n&n-1)===0&&n!==0}function Wd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qd(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),m=a((t+i)/2),g=r((t-i)/2),u=a((t-i)/2),_=r((i-t)/2),f=a((i-t)/2);switch(s){case"XYX":n.set(o*m,l*g,l*u,o*c);break;case"YZY":n.set(l*u,o*m,l*g,o*c);break;case"ZXZ":n.set(l*g,l*u,o*m,o*c);break;case"XZX":n.set(o*m,l*f,l*_,o*c);break;case"YXY":n.set(l*_,o*m,l*f,o*c);break;case"ZYZ":n.set(l*f,l*_,o*m,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function We(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xh={DEG2RAD:Zs,RAD2DEG:Js,generateUUID:Es,clamp:Be,euclideanModulo:ql,mapLinear:Id,inverseLerp:Ld,lerp:js,damp:Dd,pingpong:Ud,smoothstep:Nd,smootherstep:Fd,randInt:Od,randFloat:kd,randFloatSpread:Bd,seededRandom:zd,degToRad:Hd,radToDeg:Vd,isPowerOfTwo:Gd,ceilPowerOfTwo:Wd,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:qd,normalize:We,denormalize:cs},Kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let m=this.elements;return m[0]=t,m[1]=s,m[2]=o,m[3]=e,m[4]=r,m[5]=l,m[6]=i,m[7]=a,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],m=i[4],g=i[7],u=i[2],_=i[5],f=i[8],y=s[0],d=s[3],p=s[6],w=s[1],b=s[4],M=s[7],C=s[2],S=s[5],E=s[8];return r[0]=a*y+o*w+l*C,r[3]=a*d+o*b+l*S,r[6]=a*p+o*M+l*E,r[1]=c*y+m*w+g*C,r[4]=c*d+m*b+g*S,r[7]=c*p+m*M+g*E,r[2]=u*y+_*w+f*C,r[5]=u*d+_*b+f*S,r[8]=u*p+_*M+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],m=t[8];return e*a*m-e*o*c-i*r*m+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],m=t[8],g=m*a-o*c,u=o*l-m*r,_=c*r-a*l,f=e*g+i*u+s*_;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=g*y,t[1]=(s*c-m*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(m*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=_*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($o.makeScale(t,e)),this}rotate(t){return this.premultiply($o.makeRotation(-t)),this}translate(t,e){return this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new te;function qh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yd(){let n=io("canvas");return n.style.display="block",n}var Hc={};function Kr(n){n in Hc||(Hc[n]=!0,console.warn(n))}function Zd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function jd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Vc=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gc=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Hs={[_i]:{transfer:Qr,primaries:to,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[an]:{transfer:ye,primaries:to,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[bo]:{transfer:Qr,primaries:eo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc)},[Xl]:{transfer:ye,primaries:eo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gc),fromReference:n=>n.applyMatrix3(Vc).convertLinearToSRGB()}},Kd=new Set([_i,bo]),ue={enabled:!0,_workingColorSpace:_i,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Kd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Hs[t].toReference,s=Hs[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Hs[n].primaries},getTransfer:function(n){return n===In?Qr:Hs[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Hs[t].luminanceCoefficients)}};function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $i,ul=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=io("canvas")),$i.width=t.width,$i.height=t.height;let i=$i.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,so=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qd=0,en=class n extends jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=bn,a=Ni,o=Mn,l=Zn,c=n.DEFAULT_ANISOTROPY,m=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Es(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Lh;en.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],m=l[4],g=l[8],u=l[1],_=l[5],f=l[9],y=l[2],d=l[6],p=l[10];if(Math.abs(m-u)<.01&&Math.abs(g-y)<.01&&Math.abs(f-d)<.01){if(Math.abs(m+u)<.1&&Math.abs(g+y)<.1&&Math.abs(f+d)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(_+1)/2,C=(p+1)/2,S=(m+u)/4,E=(g+y)/4,U=(f+d)/4;return b>M&&b>C?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=E/i):M>C?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=U/r),this.set(i,s,r,e),this}let w=Math.sqrt((d-f)*(d-f)+(g-y)*(g-y)+(u-m)*(u-m));return Math.abs(w)<.001&&(w=1),this.x=(d-f)/w,this.y=(g-y)/w,this.z=(u-m)/w,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends jn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new so(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends dl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ro=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],m=i[s+2],g=i[s+3],u=r[a+0],_=r[a+1],f=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=m,t[e+3]=g;return}if(o===1){t[e+0]=u,t[e+1]=_,t[e+2]=f,t[e+3]=y;return}if(g!==y||l!==u||c!==_||m!==f){let d=1-o,p=l*u+c*_+m*f+g*y,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let C=Math.sqrt(b),S=Math.atan2(C,p*w);d=Math.sin(d*S)/C,o=Math.sin(o*S)/C}let M=o*w;if(l=l*d+u*M,c=c*d+_*M,m=m*d+f*M,g=g*d+y*M,d===1-o){let C=1/Math.sqrt(l*l+c*c+m*m+g*g);l*=C,c*=C,m*=C,g*=C}}t[e]=l,t[e+1]=c,t[e+2]=m,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],m=i[s+3],g=r[a],u=r[a+1],_=r[a+2],f=r[a+3];return t[e]=o*f+m*g+l*_-c*u,t[e+1]=l*f+m*u+c*g-o*_,t[e+2]=c*f+m*_+o*u-l*g,t[e+3]=m*f-o*g-l*u-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),m=o(s/2),g=o(r/2),u=l(i/2),_=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*m*g+c*_*f,this._y=c*_*g-u*m*f,this._z=c*m*f+u*_*g,this._w=c*m*g-u*_*f;break;case"YXZ":this._x=u*m*g+c*_*f,this._y=c*_*g-u*m*f,this._z=c*m*f-u*_*g,this._w=c*m*g+u*_*f;break;case"ZXY":this._x=u*m*g-c*_*f,this._y=c*_*g+u*m*f,this._z=c*m*f+u*_*g,this._w=c*m*g-u*_*f;break;case"ZYX":this._x=u*m*g-c*_*f,this._y=c*_*g+u*m*f,this._z=c*m*f-u*_*g,this._w=c*m*g+u*_*f;break;case"YZX":this._x=u*m*g+c*_*f,this._y=c*_*g+u*m*f,this._z=c*m*f-u*_*g,this._w=c*m*g-u*_*f;break;case"XZY":this._x=u*m*g-c*_*f,this._y=c*_*g-u*m*f,this._z=c*m*f+u*_*g,this._w=c*m*g+u*_*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],m=e[6],g=e[10],u=i+o+g;if(u>0){let _=.5/Math.sqrt(u+1);this._w=.25/_,this._x=(m-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(i>o&&i>g){let _=2*Math.sqrt(1+i-o-g);this._w=(m-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>g){let _=2*Math.sqrt(1+o-i-g);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+m)/_}else{let _=2*Math.sqrt(1+g-i-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+m)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,m=e._w;return this._x=i*m+a*o+s*c-r*l,this._y=s*m+a*l+r*o-i*c,this._z=r*m+a*c+i*l-s*o,this._w=a*m-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let _=1-e;return this._w=_*a+e*this._w,this._x=_*i+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),m=Math.atan2(c,o),g=Math.sin((1-e)*m)/c,u=Math.sin(e*m)/c;return this._w=a*g+this._w*u,this._x=i*g+this._x*u,this._y=s*g+this._y*u,this._z=r*g+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),m=2*(o*e-r*s),g=2*(r*i-a*e);return this.x=e+l*c+a*g-o*m,this.y=i+l*m+o*c-r*g,this.z=s+l*g+r*m-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new J,Wc=new wn,Kn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Er.subVectors(this.max,Vs),Ki.subVectors(t.a,Vs),Ji.subVectors(t.b,Vs),Qi.subVectors(t.c,Vs),ri.subVectors(Ji,Ki),oi.subVectors(Qi,Ji),Si.subVectors(Ki,Qi);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Si.z,Si.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return!ta(e,Ki,Ji,Qi,Er)||(e=[1,0,0,0,1,0,0,0,1],!ta(e,Ki,Ji,Qi,Er))?!1:(Ar.crossVectors(ri,oi),e=[Ar.x,Ar.y,Ar.z],ta(e,Ki,Ji,Qi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new J,new J,new J,new J,new J,new J,new J,new J],_n=new J,Tr=new Kn,Ki=new J,Ji=new J,Qi=new J,ri=new J,oi=new J,Si=new J,Vs=new J,Er=new J,Ar=new J,Ti=new J;function ta(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ti.fromArray(n,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),m=i.dot(Ti);if(Math.max(-Math.max(l,c,m),Math.min(l,c,m))>o)return!1}return!0}var tf=new Kn,Gs=new J,ea=new J,Qs=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Gs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(ea)),this.expandByPoint(Gs.copy(t.center).sub(ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new J,na=new J,Cr=new J,ai=new J,ia=new J,Rr=new J,sa=new J,tr=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){na.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(na);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cr),o=ai.dot(this.direction),l=-ai.dot(Cr),c=ai.lengthSq(),m=Math.abs(1-a*a),g,u,_,f;if(m>0)if(g=a*l-o,u=a*o-l,f=r*m,g>=0)if(u>=-f)if(u<=f){let y=1/m;g*=y,u*=y,_=g*(g+a*u+2*o)+u*(a*g+u+2*l)+c}else u=r,g=Math.max(0,-(a*u+o)),_=-g*g+u*(u+2*l)+c;else u=-r,g=Math.max(0,-(a*u+o)),_=-g*g+u*(u+2*l)+c;else u<=-f?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-l),r),_=-g*g+u*(u+2*l)+c):u<=f?(g=0,u=Math.min(Math.max(-r,-l),r),_=u*(u+2*l)+c):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-l),r),_=-g*g+u*(u+2*l)+c);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),_=-g*g+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(na).addScaledVector(Cr,u),_}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),m>=0?(r=(t.min.y-u.y)*m,a=(t.max.y-u.y)*m):(r=(t.max.y-u.y)*m,a=(t.min.y-u.y)*m),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-u.z)*g,l=(t.max.z-u.z)*g):(o=(t.max.z-u.z)*g,l=(t.min.z-u.z)*g),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){ia.subVectors(e,t),Rr.subVectors(i,t),sa.crossVectors(ia,Rr);let a=this.direction.dot(sa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);let l=o*this.direction.dot(Rr.crossVectors(ai,Rr));if(l<0)return null;let c=o*this.direction.dot(ia.cross(ai));if(c<0||l+c>a)return null;let m=-o*ai.dot(sa);return m<0?null:this.at(m/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class n{constructor(t,e,i,s,r,a,o,l,c,m,g,u,_,f,y,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,m,g,u,_,f,y,d)}set(t,e,i,s,r,a,o,l,c,m,g,u,_,f,y,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=m,p[10]=g,p[14]=u,p[3]=_,p[7]=f,p[11]=y,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),m=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let u=a*m,_=a*g,f=o*m,y=o*g;e[0]=l*m,e[4]=-l*g,e[8]=c,e[1]=_+f*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=f+_*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*m,_=l*g,f=c*m,y=c*g;e[0]=u+y*o,e[4]=f*o-_,e[8]=a*c,e[1]=a*g,e[5]=a*m,e[9]=-o,e[2]=_*o-f,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*m,_=l*g,f=c*m,y=c*g;e[0]=u-y*o,e[4]=-a*g,e[8]=f+_*o,e[1]=_+f*o,e[5]=a*m,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*m,_=a*g,f=o*m,y=o*g;e[0]=l*m,e[4]=f*c-_,e[8]=u*c+y,e[1]=l*g,e[5]=y*c+u,e[9]=_*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,_=a*c,f=o*l,y=o*c;e[0]=l*m,e[4]=y-u*g,e[8]=f*g+_,e[1]=g,e[5]=a*m,e[9]=-o*m,e[2]=-c*m,e[6]=_*g+f,e[10]=u-y*g}else if(t.order==="XZY"){let u=a*l,_=a*c,f=o*l,y=o*c;e[0]=l*m,e[4]=-g,e[8]=c*m,e[1]=u*g+y,e[5]=a*m,e[9]=_*g-f,e[2]=f*g-_,e[6]=o*m,e[10]=y*g+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ef,t,nf)}lookAt(t,e,i){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),li.crossVectors(i,Qe),li.lengthSq()===0&&(Math.abs(i.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),li.crossVectors(i,Qe)),li.normalize(),Pr.crossVectors(Qe,li),s[0]=li.x,s[4]=Pr.x,s[8]=Qe.x,s[1]=li.y,s[5]=Pr.y,s[9]=Qe.y,s[2]=li.z,s[6]=Pr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],m=i[1],g=i[5],u=i[9],_=i[13],f=i[2],y=i[6],d=i[10],p=i[14],w=i[3],b=i[7],M=i[11],C=i[15],S=s[0],E=s[4],U=s[8],V=s[12],v=s[1],h=s[5],I=s[9],F=s[13],D=s[2],A=s[6],x=s[10],B=s[14],N=s[3],O=s[7],W=s[11],Y=s[15];return r[0]=a*S+o*v+l*D+c*N,r[4]=a*E+o*h+l*A+c*O,r[8]=a*U+o*I+l*x+c*W,r[12]=a*V+o*F+l*B+c*Y,r[1]=m*S+g*v+u*D+_*N,r[5]=m*E+g*h+u*A+_*O,r[9]=m*U+g*I+u*x+_*W,r[13]=m*V+g*F+u*B+_*Y,r[2]=f*S+y*v+d*D+p*N,r[6]=f*E+y*h+d*A+p*O,r[10]=f*U+y*I+d*x+p*W,r[14]=f*V+y*F+d*B+p*Y,r[3]=w*S+b*v+M*D+C*N,r[7]=w*E+b*h+M*A+C*O,r[11]=w*U+b*I+M*x+C*W,r[15]=w*V+b*F+M*B+C*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],m=t[2],g=t[6],u=t[10],_=t[14],f=t[3],y=t[7],d=t[11],p=t[15];return f*(+r*l*g-s*c*g-r*o*u+i*c*u+s*o*_-i*l*_)+y*(+e*l*_-e*c*u+r*a*u-s*a*_+s*c*m-r*l*m)+d*(+e*c*g-e*o*_-r*a*g+i*a*_+r*o*m-i*c*m)+p*(-s*o*m-e*l*g+e*o*u+s*a*g-i*a*u+i*l*m)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],m=t[8],g=t[9],u=t[10],_=t[11],f=t[12],y=t[13],d=t[14],p=t[15],w=g*d*c-y*u*c+y*l*_-o*d*_-g*l*p+o*u*p,b=f*u*c-m*d*c-f*l*_+a*d*_+m*l*p-a*u*p,M=m*y*c-f*g*c+f*o*_-a*y*_-m*o*p+a*g*p,C=f*g*l-m*y*l-f*o*u+a*y*u+m*o*d-a*g*d,S=e*w+i*b+s*M+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=w*E,t[1]=(y*u*r-g*d*r-y*s*_+i*d*_+g*s*p-i*u*p)*E,t[2]=(o*d*r-y*l*r+y*s*c-i*d*c-o*s*p+i*l*p)*E,t[3]=(g*l*r-o*u*r-g*s*c+i*u*c+o*s*_-i*l*_)*E,t[4]=b*E,t[5]=(m*d*r-f*u*r+f*s*_-e*d*_-m*s*p+e*u*p)*E,t[6]=(f*l*r-a*d*r-f*s*c+e*d*c+a*s*p-e*l*p)*E,t[7]=(a*u*r-m*l*r+m*s*c-e*u*c-a*s*_+e*l*_)*E,t[8]=M*E,t[9]=(f*g*r-m*y*r-f*i*_+e*y*_+m*i*p-e*g*p)*E,t[10]=(a*y*r-f*o*r+f*i*c-e*y*c-a*i*p+e*o*p)*E,t[11]=(m*o*r-a*g*r-m*i*c+e*g*c+a*i*_-e*o*_)*E,t[12]=C*E,t[13]=(m*y*s-f*g*s+f*i*u-e*y*u-m*i*d+e*g*d)*E,t[14]=(f*o*s-a*y*s-f*i*l+e*y*l+a*i*d-e*o*d)*E,t[15]=(a*g*s-m*o*s+m*i*l-e*g*l-a*i*u+e*o*u)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,m=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,m*o+i,m*l-s*a,0,c*l-s*o,m*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,m=a+a,g=o+o,u=r*c,_=r*m,f=r*g,y=a*m,d=a*g,p=o*g,w=l*c,b=l*m,M=l*g,C=i.x,S=i.y,E=i.z;return s[0]=(1-(y+p))*C,s[1]=(_+M)*C,s[2]=(f-b)*C,s[3]=0,s[4]=(_-M)*S,s[5]=(1-(u+p))*S,s[6]=(d+w)*S,s[7]=0,s[8]=(f+b)*E,s[9]=(d-w)*E,s[10]=(1-(u+y))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let c=1/r,m=1/a,g=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=m,xn.elements[5]*=m,xn.elements[6]*=m,xn.elements[8]*=g,xn.elements[9]*=g,xn.elements[10]*=g,e.setFromRotationMatrix(xn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=qn){let l=this.elements,c=2*r/(e-t),m=2*r/(i-s),g=(e+t)/(e-t),u=(i+s)/(i-s),_,f;if(o===qn)_=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===no)_=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn){let l=this.elements,c=1/(e-t),m=1/(i-s),g=1/(a-r),u=(e+t)*c,_=(i+s)*m,f,y;if(o===qn)f=(a+r)*g,y=-2*g;else if(o===no)f=r*g,y=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*m,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=y,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ts=new J,xn=new ve,ef=new J(0,0,0),nf=new J(1,1,1),li=new J,Pr=new J,Qe=new J,Xc=new ve,qc=new wn,Ln=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],m=s[9],g=s[2],u=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-m,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-m,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sf=0,Yc=new J,es=new wn,zn=new ve,Ir=new J,Ws=new J,rf=new J,of=new wn,Zc=new J(1,0,0),jc=new J(0,1,0),$c=new J(0,0,1),Kc={type:"added"},af={type:"removed"},ns={type:"childadded",child:null},ra={type:"childremoved",child:null},qe=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new J,e=new Ln,i=new wn,s=new J(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new te}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ir.copy(t):Ir.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ws,Ir,this.up):zn.lookAt(Ir,Ws,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(zn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),ra.child=t,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,m=l.length;c<m;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),m=a(t.images),g=a(t.shapes),u=a(t.skeletons),_=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),m.length>0&&(i.images=m),g.length>0&&(i.shapes=g),u.length>0&&(i.skeletons=u),_.length>0&&(i.animations=_),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let m=o[c];delete m.metadata,l.push(m)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qe.DEFAULT_UP=new J(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new J,Hn=new J,oa=new J,Vn=new J,is=new J,ss=new J,Jc=new J,aa=new J,la=new J,ca=new J,ha=new pe,ua=new pe,da=new pe,Li=class n{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yn.subVectors(s,e),Hn.subVectors(i,e),oa.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(Hn),l=yn.dot(oa),c=Hn.dot(Hn),m=Hn.dot(oa),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,_=(c*l-o*m)*u,f=(a*m-o*l)*u;return r.set(1-_-f,f,_)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ha.setScalar(0),ua.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,i),da.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ha,r.x),a.addScaledVector(ua,r.y),a.addScaledVector(da,r.z),a}static isFrontFacing(t,e,i,s){return yn.subVectors(i,e),Hn.subVectors(t,e),yn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,i),ss.subVectors(r,i),aa.subVectors(t,i);let l=is.dot(aa),c=ss.dot(aa);if(l<=0&&c<=0)return e.copy(i);la.subVectors(t,s);let m=is.dot(la),g=ss.dot(la);if(m>=0&&g<=m)return e.copy(s);let u=l*g-m*c;if(u<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(is,a);ca.subVectors(t,r);let _=is.dot(ca),f=ss.dot(ca);if(f>=0&&_<=f)return e.copy(r);let y=_*c-l*f;if(y<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(ss,o);let d=m*f-_*g;if(d<=0&&g-m>=0&&_-f>=0)return Jc.subVectors(r,s),o=(g-m)/(g-m+(_-f)),e.copy(s).addScaledVector(Jc,o);let p=1/(d+y+u);return a=y*p,o=u*p,e.copy(i).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function fa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=ql(t,1),e=Be(e,0,1),i=Be(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fa(a,r,t+1/3),this.g=fa(a,r,t),this.b=fa(a,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let i=Yh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ue.fromWorkingColorSpace(ke.copy(this),t),Math.round(Be(ke.r*255,0,255))*65536+Math.round(Be(ke.g*255,0,255))*256+Math.round(Be(ke.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(ke.copy(this),e);let i=ke.r,s=ke.g,r=ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,m=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=m<=.5?g/(a+o):g/(2-a-o),a){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=m,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=an){ue.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,i=ke.g,s=ke.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Lr);let i=js(ci.h,Lr.h,e),s=js(ci.s,Lr.s,e),r=js(ci.l,Lr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new ee;ee.NAMES=Yh;var lf=0,Oi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=us,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ea,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ta&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==Ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new J,Dr=new Kt,Ue=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=cs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=We(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var ao=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var lo=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Yn=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},cf=0,on=new ve,pa=new qe,rs=new J,tn=new Kn,Xs=new Kn,De=new J,Jn=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?lo:ao)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,i){return on.makeTranslation(t,e,i),this.applyMatrix4(on),this}scale(t,e,i){return on.makeScale(t,e,i),this.applyMatrix4(on),this}lookAt(t){return pa.lookAt(t),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Yn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(tn.min,Xs.min),tn.expandByPoint(De),De.addVectors(tn.max,Xs.max),tn.expandByPoint(De)):(tn.expandByPoint(Xs.min),tn.expandByPoint(Xs.max))}tn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,m=o.count;c<m;c++)De.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(t,c),De.add(rs)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new J,l[U]=new J;let c=new J,m=new J,g=new J,u=new Kt,_=new Kt,f=new Kt,y=new J,d=new J;function p(U,V,v){c.fromBufferAttribute(i,U),m.fromBufferAttribute(i,V),g.fromBufferAttribute(i,v),u.fromBufferAttribute(r,U),_.fromBufferAttribute(r,V),f.fromBufferAttribute(r,v),m.sub(c),g.sub(c),_.sub(u),f.sub(u);let h=1/(_.x*f.y-f.x*_.y);isFinite(h)&&(y.copy(m).multiplyScalar(f.y).addScaledVector(g,-_.y).multiplyScalar(h),d.copy(g).multiplyScalar(_.x).addScaledVector(m,-f.x).multiplyScalar(h),o[U].add(y),o[V].add(y),o[v].add(y),l[U].add(d),l[V].add(d),l[v].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,V=w.length;U<V;++U){let v=w[U],h=v.start,I=v.count;for(let F=h,D=h+I;F<D;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new J,M=new J,C=new J,S=new J;function E(U){C.fromBufferAttribute(s,U),S.copy(C);let V=o[U];b.copy(V),b.sub(C.multiplyScalar(C.dot(V))).normalize(),M.crossVectors(S,V);let h=M.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,h)}for(let U=0,V=w.length;U<V;++U){let v=w[U],h=v.start,I=v.count;for(let F=h,D=h+I;F<D;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,_=i.count;u<_;u++)i.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,m=new J,g=new J;if(t)for(let u=0,_=t.count;u<_;u+=3){let f=t.getX(u+0),y=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,d),m.subVectors(a,r),g.subVectors(s,r),m.cross(g),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,d),o.add(m),l.add(m),c.add(m),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,_=e.count;u<_;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),m.subVectors(a,r),g.subVectors(s,r),m.cross(g),i.setXYZ(u+0,m.x,m.y,m.z),i.setXYZ(u+1,m.x,m.y,m.z),i.setXYZ(u+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){let c=o.array,m=o.itemSize,g=o.normalized,u=new c.constructor(l.length*m),_=0,f=0;for(let y=0,d=l.length;y<d;y++){o.isInterleavedBufferAttribute?_=l[y]*o.data.stride+o.offset:_=l[y]*m;for(let p=0;p<m;p++)u[f++]=c[_++]}return new Ue(u,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let m=0,g=c.length;m<g;m++){let u=c[m],_=t(u,i);l.push(_)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],m=[];for(let g=0,u=c.length;g<u;g++){let _=c[g];m.push(_.toJSON(t.data))}m.length>0&&(s[l]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let m=s[c];this.setAttribute(c,m.clone(e))}let r=t.morphAttributes;for(let c in r){let m=[],g=r[c];for(let u=0,_=g.length;u<_;u++)m.push(g[u].clone(e));this.morphAttributes[c]=m}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,m=a.length;c<m;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new ve,Ei=new tr,Ur=new Qs,th=new J,Nr=new J,Fr=new J,Or=new J,ma=new J,kr=new J,eh=new J,Br=new J,me=class extends qe{constructor(t=new Jn,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let m=o[l],g=r[l];m!==0&&(ma.fromBufferAttribute(g,t),a?kr.addScaledVector(ma,m):kr.addScaledVector(ma.sub(e),m))}e.add(kr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Ur.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ur,th)===null||Ei.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Qc),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,m=r.attributes.uv1,g=r.attributes.normal,u=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let d=u[f],p=a[d.materialIndex],w=Math.max(d.start,_.start),b=Math.min(o.count,Math.min(d.start+d.count,_.start+_.count));for(let M=w,C=b;M<C;M+=3){let S=o.getX(M),E=o.getX(M+1),U=o.getX(M+2);s=zr(this,p,t,i,c,m,g,S,E,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let f=Math.max(0,_.start),y=Math.min(o.count,_.start+_.count);for(let d=f,p=y;d<p;d+=3){let w=o.getX(d),b=o.getX(d+1),M=o.getX(d+2);s=zr(this,a,t,i,c,m,g,w,b,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=u.length;f<y;f++){let d=u[f],p=a[d.materialIndex],w=Math.max(d.start,_.start),b=Math.min(l.count,Math.min(d.start+d.count,_.start+_.count));for(let M=w,C=b;M<C;M+=3){let S=M,E=M+1,U=M+2;s=zr(this,p,t,i,c,m,g,S,E,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let f=Math.max(0,_.start),y=Math.min(l.count,_.start+_.count);for(let d=f,p=y;d<p;d+=3){let w=d,b=d+1,M=d+2;s=zr(this,a,t,i,c,m,g,w,b,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function hf(n,t,e,i,s,r,a,o){let l;if(t.side===ze?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;Br.copy(o),Br.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:n}}function zr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Nr),n.getVertexPosition(l,Fr),n.getVertexPosition(c,Or);let m=hf(n,t,e,i,Nr,Fr,Or,eh);if(m){let g=new J;Li.getBarycoord(eh,Nr,Fr,Or,g),s&&(m.uv=Li.getInterpolatedAttribute(s,o,l,c,g,new Kt)),r&&(m.uv1=Li.getInterpolatedAttribute(r,o,l,c,g,new Kt)),a&&(m.normal=Li.getInterpolatedAttribute(a,o,l,c,g,new J),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new J,materialIndex:0};Li.getNormal(Nr,Fr,Or,u.normal),m.face=u,m.barycoord=g}return m}var ki=class n extends Jn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],m=[],g=[],u=0,_=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,s,a,2),f("x","z","y",1,-1,t,i,-e,s,a,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Yn(c,3)),this.setAttribute("normal",new Yn(m,3)),this.setAttribute("uv",new Yn(g,2));function f(y,d,p,w,b,M,C,S,E,U,V){let v=M/E,h=C/U,I=M/2,F=C/2,D=S/2,A=E+1,x=U+1,B=0,N=0,O=new J;for(let W=0;W<x;W++){let Y=W*h-F;for(let it=0;it<A;it++){let lt=it*v-I;O[y]=lt*w,O[d]=Y*b,O[p]=D,c.push(O.x,O.y,O.z),O[y]=0,O[d]=0,O[p]=S>0?1:-1,m.push(O.x,O.y,O.z),g.push(it/E),g.push(1-W/U),B+=1}}for(let W=0;W<U;W++)for(let Y=0;Y<E;Y++){let it=u+Y+A*W,lt=u+Y+A*(W+1),X=u+(Y+1)+A*(W+1),at=u+(Y+1)+A*W;l.push(it,lt,at),l.push(lt,X,at),N+=6}o.addGroup(_,N,V),_+=N,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Xe(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function uf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var df={clone:vs,merge:Xe},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},co=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new J,nh=new Kt,ih=new Kt,je=class extends co{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,pl=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(os,as,t,e);s.layers=this.layers,this.add(s);let r=new je(os,as,t,e);r.layers=this.layers,this.add(r);let a=new je(os,as,t,e);a.layers=this.layers,this.add(a);let o=new je(os,as,t,e);o.layers=this.layers,this.add(o);let l=new je(os,as,t,e);l.layers=this.layers,this.add(l);let c=new je(os,as,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,m]=this.children,g=t.getRenderTarget(),u=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,m),t.setRenderTarget(g,u,_),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ho=class extends en{constructor(t,e,i,s,r,a,o,l,c,m){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,i,s,r,a,o,l,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ml=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:di});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=bn),new pl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ga=new J,mf=new J,gf=new te,vn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ga.subVectors(i,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ga),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gf.getNormalMatrix(t),s=this.coplanarPoint(ga).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Qs,Hr=new J,er=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],m=s[5],g=s[6],u=s[7],_=s[8],f=s[9],y=s[10],d=s[11],p=s[12],w=s[13],b=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,d-_,M-p).normalize(),i[1].setComponents(l+r,u+c,d+_,M+p).normalize(),i[2].setComponents(l+a,u+m,d+f,M+w).normalize(),i[3].setComponents(l-a,u-m,d-f,M-w).normalize(),i[4].setComponents(l-o,u-g,d-y,M-b).normalize(),e===qn)i[5].setComponents(l+o,u+g,d+y,M+b).normalize();else if(e===no)i[5].setComponents(o,g,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _f(n){let t=new WeakMap;function e(o,l){let c=o.array,m=o.usage,g=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,m),o.onUploadCallback();let _;if(c instanceof Float32Array)_=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?_=n.HALF_FLOAT:_=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=n.SHORT;else if(c instanceof Uint32Array)_=n.UNSIGNED_INT;else if(c instanceof Int32Array)_=n.INT;else if(c instanceof Int8Array)_=n.BYTE;else if(c instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function i(o,l,c){let m=l.array,g=l.updateRanges;if(n.bindBuffer(c,o),g.length===0)n.bufferSubData(c,0,m);else{g.sort((_,f)=>_.start-f.start);let u=0;for(let _=1;_<g.length;_++){let f=g[u],y=g[_];y.start<=f.start+f.count+1?f.count=Math.max(f.count,y.start+y.count-f.start):(++u,g[u]=y)}g.length=u+1;for(let _=0,f=g.length;_<f;_++){let y=g[_];n.bufferSubData(c,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let m=t.get(o);(!m||m.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var bs=class n extends Jn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,m=l+1,g=t/o,u=e/l,_=[],f=[],y=[],d=[];for(let p=0;p<m;p++){let w=p*u-a;for(let b=0;b<c;b++){let M=b*g-r;f.push(M,-w,0),y.push(0,0,1),d.push(b/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let b=w+c*p,M=w+c*(p+1),C=w+1+c*(p+1),S=w+1+c*p;_.push(b,M,S),_.push(M,C,S)}this.setIndex(_),this.setAttribute("position",new Yn(f,3)),this.setAttribute("normal",new Yn(y,3)),this.setAttribute("uv",new Yn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xf=`#ifdef USE_ALPHAHASH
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
}`,Qt={alphahash_fragment:xf,alphahash_pars_fragment:yf,alphamap_fragment:vf,alphamap_pars_fragment:bf,alphatest_fragment:Mf,alphatest_pars_fragment:wf,aomap_fragment:Sf,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:Af,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:kf,color_pars_vertex:Bf,color_vertex:zf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Zf,colorspace_pars_fragment:jf,envmap_fragment:$f,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hp,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:yp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:wp,map_fragment:Sp,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:Ap,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Pp,morphcolor_vertex:Ip,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Up,normal_fragment_begin:Np,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:kp,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:jp,dithering_pars_fragment:$p,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:xm,backgroundCube_vert:ym,backgroundCube_frag:vm,cube_vert:bm,cube_frag:Mm,depth_vert:wm,depth_frag:Sm,distanceRGBA_vert:Tm,distanceRGBA_frag:Em,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:km,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:jm,sprite_frag:$m},Dt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Pn={basic:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Xe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Xe([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Xe([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Xe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Xe([Dt.points,Dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Xe([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Xe([Dt.common,Dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Xe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Xe([Dt.sprite,Dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Xe([Dt.common,Dt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Xe([Dt.lights,Dt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Pn.physical={uniforms:Xe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Vr={r:0,b:0,g:0},Ci=new Ln,Km=new ve;function Jm(n,t,e,i,s,r,a){let o=new ee(0),l=r===!0?0:1,c,m,g=null,u=0,_=null;function f(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function y(w){let b=!1,M=f(w);M===null?p(o,l):M&&M.isColor&&(p(M,1),b=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(w,b){let M=f(b);M&&(M.isCubeTexture||M.mapping===vo)?(m===void 0&&(m=new me(new ki(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:vs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(C,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),Ci.copy(b.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.material.uniforms.envMap.value=M,m.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ci)),m.material.toneMapped=ue.getTransfer(M.colorSpace)!==ye,(g!==M||u!==M.version||_!==n.toneMapping)&&(m.material.needsUpdate=!0,g=M,u=M.version,_=n.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new me(new bs(2,2),new Dn({name:"BackgroundMaterial",uniforms:vs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ue.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(g!==M||u!==M.version||_!==n.toneMapping)&&(c.material.needsUpdate=!0,g=M,u=M.version,_=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB(Vr,Zh(n)),i.buffers.color.setClear(Vr.r,Vr.g,Vr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:y,addToRenderList:d}}function Qm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(v,h,I,F,D){let A=!1,x=g(F,I,h);r!==x&&(r=x,c(r.object)),A=_(v,F,I,D),A&&f(v,F,I,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,M(v,h,I,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function m(v){return n.deleteVertexArray(v)}function g(v,h,I){let F=I.wireframe===!0,D=i[v.id];D===void 0&&(D={},i[v.id]=D);let A=D[h.id];A===void 0&&(A={},D[h.id]=A);let x=A[F];return x===void 0&&(x=u(l()),A[F]=x),x}function u(v){let h=[],I=[],F=[];for(let D=0;D<e;D++)h[D]=0,I[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:h,enabledAttributes:I,attributeDivisors:F,object:v,attributes:{},index:null}}function _(v,h,I,F){let D=r.attributes,A=h.attributes,x=0,B=I.getAttributes();for(let N in B)if(B[N].location>=0){let W=D[N],Y=A[N];if(Y===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;x++}return r.attributesNum!==x||r.index!==F}function f(v,h,I,F){let D={},A=h.attributes,x=0,B=I.getAttributes();for(let N in B)if(B[N].location>=0){let W=A[N];W===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(W=v.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),D[N]=Y,x++}r.attributes=D,r.attributesNum=x,r.index=F}function y(){let v=r.newAttributes;for(let h=0,I=v.length;h<I;h++)v[h]=0}function d(v){p(v,0)}function p(v,h){let I=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;I[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),D[v]!==h&&(n.vertexAttribDivisor(v,h),D[v]=h)}function w(){let v=r.newAttributes,h=r.enabledAttributes;for(let I=0,F=h.length;I<F;I++)h[I]!==v[I]&&(n.disableVertexAttribArray(I),h[I]=0)}function b(v,h,I,F,D,A,x){x===!0?n.vertexAttribIPointer(v,h,I,D,A):n.vertexAttribPointer(v,h,I,F,D,A)}function M(v,h,I,F){y();let D=F.attributes,A=I.getAttributes(),x=h.defaultAttributeValues;for(let B in A){let N=A[B];if(N.location>=0){let O=D[B];if(O===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),O!==void 0){let W=O.normalized,Y=O.itemSize,it=t.get(O);if(it===void 0)continue;let lt=it.buffer,X=it.type,at=it.bytesPerElement,ft=X===n.INT||X===n.UNSIGNED_INT||O.gpuType===Bl;if(O.isInterleavedBufferAttribute){let Tt=O.data,Et=Tt.stride,yt=O.offset;if(Tt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<N.locationSize;Ut++)p(N.location+Ut,Tt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Ut=0;Ut<N.locationSize;Ut++)d(N.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Ut=0;Ut<N.locationSize;Ut++)b(N.location+Ut,Y/N.locationSize,X,W,Et*at,(yt+Y/N.locationSize*Ut)*at,ft)}else{if(O.isInstancedBufferAttribute){for(let Tt=0;Tt<N.locationSize;Tt++)p(N.location+Tt,O.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Tt=0;Tt<N.locationSize;Tt++)d(N.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,lt);for(let Tt=0;Tt<N.locationSize;Tt++)b(N.location+Tt,Y/N.locationSize,X,W,Y*at,Y/N.locationSize*Tt*at,ft)}}else if(x!==void 0){let W=x[B];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(N.location,W);break;case 3:n.vertexAttrib3fv(N.location,W);break;case 4:n.vertexAttrib4fv(N.location,W);break;default:n.vertexAttrib1fv(N.location,W)}}}}w()}function C(){U();for(let v in i){let h=i[v];for(let I in h){let F=h[I];for(let D in F)m(F[D].object),delete F[D];delete h[I]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let h=i[v.id];for(let I in h){let F=h[I];for(let D in F)m(F[D].object),delete F[D];delete h[I]}delete i[v.id]}function E(v){for(let h in i){let I=i[h];if(I[v.id]===void 0)continue;let F=I[v.id];for(let D in F)m(F[D].object),delete F[D];delete I[v.id]}}function U(){V(),a=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:V,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:d,disableUnusedAttributes:w}}function tg(n,t,e){let i;function s(c){i=c}function r(c,m){n.drawArrays(i,c,m),e.update(m,i,1)}function a(c,m,g){g!==0&&(n.drawArraysInstanced(i,c,m,g),e.update(m,i,g))}function o(c,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,m,0,g);let _=0;for(let f=0;f<g;f++)_+=m[f];e.update(_,i,1)}function l(c,m,g,u){if(g===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let f=0;f<c.length;f++)a(c[f],m[f],u[f]);else{_.multiDrawArraysInstancedWEBGL(i,c,0,m,0,u,0,g);let f=0;for(let y=0;y<g;y++)f+=m[y];for(let y=0;y<u.length;y++)e.update(f,i,u[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function eg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Mn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let U=E===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Zn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Xn&&!U)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",m=l(c);m!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let g=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){let E=t.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=f>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:u,maxTextures:_,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:C,maxSamples:S}}function ng(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let _=g.length!==0||u||i!==0||s;return s=u,i=g.length,_},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){e=m(g,u,0)},this.setState=function(g,u,_){let f=g.clippingPlanes,y=g.clipIntersection,d=g.clipShadows,p=n.get(g);if(!s||f===null||f.length===0||r&&!d)r?m(null):c();else{let w=r?0:i,b=w*4,M=p.clippingState||null;l.value=M,M=m(f,u,b,_);for(let C=0;C!==b;++C)M[C]=e[C];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function m(g,u,_,f){let y=g!==null?g.length:0,d=null;if(y!==0){if(d=l.value,f!==!0||d===null){let p=_+y*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(d===null||d.length<p)&&(d=new Float32Array(p));for(let b=0,M=_;b!==y;++b,M+=4)a.copy(g[b]).applyMatrix4(w,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,d}}function ig(n){let t=new WeakMap;function e(a,o){return o===Ua?a.mapping=gs:o===Na&&(a.mapping=_s),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ua||o===Na)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ms=class extends co{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=m*this.view.offsetY,l=o-m*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,sh=[.125,.215,.35,.446,.526,.582],Di=20,_a=new Ms,rh=new ee,xa=null,ya=0,va=0,ba=!1,Pi=(1+Math.sqrt(5))/2,ls=1/Pi,oh=[new J(-Pi,ls,0),new J(Pi,ls,0),new J(-ls,0,Pi),new J(ls,0,Pi),new J(0,Pi,-ls),new J(0,Pi,ls),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,ya,va),this._renderer.xr.enabled=ba,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:sr,format:Mn,colorSpace:_i,depthBuffer:!1},s=ah(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,i,s){let o=new je(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,u=m.toneMapping;m.getClearColor(rh),m.toneMapping=fi,m.autoClear=!1;let _=new mi({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),f=new me(new ki,_),y=!1,d=t.background;d?d.isColor&&(_.color.copy(d),t.background=null,y=!0):(_.color.copy(rh),y=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;Gr(s,w*b,p>2?b:0,b,b),m.setRenderTarget(s),y&&m.render(f,o),m.render(t,o)}f.geometry.dispose(),f.material.dispose(),m.toneMapping=u,m.autoClear=g,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Gr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,_a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=oh[(s-r-1)%oh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,g=new me(this._lodPlanes[s],c),u=c.uniforms,_=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Di-1),y=r/f,d=isFinite(r)?1+Math.floor(m*y):Di;d>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Di}`);let p=[],w=0;for(let E=0;E<Di;++E){let U=E/y,V=Math.exp(-U*U/2);p.push(V),E===0?w+=V:E<d&&(w+=2*V)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=f,u.mipInt.value=b-i;let M=this._sizeLods[s],C=3*M*(s>b-hs?s-b+hs:0),S=4*(this._cubeSize-M);Gr(e,C,S,3*M,2*M),l.setRenderTarget(e),l.render(g,_a)}};function sg(n){let t=[],e=[],i=[],s=n,r=n-hs+1+sh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-hs?l=sh[a-n+hs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),m=-c,g=1+c,u=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,f=6,y=3,d=2,p=1,w=new Float32Array(y*f*_),b=new Float32Array(d*f*_),M=new Float32Array(p*f*_);for(let S=0;S<_;S++){let E=S%3*2/3-1,U=S>2?0:-1,V=[E,U,0,E+2/3,U,0,E+2/3,U+1,0,E,U,0,E+2/3,U+1,0,E,U+1,0];w.set(V,y*f*S),b.set(u,d*f*S);let v=[S,S,S,S,S,S];M.set(v,p*f*S)}let C=new Jn;C.setAttribute("position",new Ue(w,y)),C.setAttribute("uv",new Ue(b,d)),C.setAttribute("faceIndex",new Ue(M,p)),t.push(C),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ah(n,t,e){let i=new $n(n,t,e);return i.texture.mapping=vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rg(n,t,e){let i=new Float32Array(Di),s=new J(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function lh(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ch(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yl(),fragmentShader:`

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
	`}function og(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ua||l===Na,m=l===gs||l===_s;if(c||m){let g=t.get(o),u=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ws(n)),g=c?e.fromEquirectangular(o,g):e.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),g.texture;if(g!==void 0)return g.texture;{let _=o.image;return c&&_&&_.height>0||m&&_&&s(_)?(e===null&&(e=new ws(n)),g=c?e.fromEquirectangular(o):e.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),o.addEventListener("dispose",r),g.texture):null}}}return o}function s(o){let l=0,c=6;for(let m=0;m<c;m++)o[m]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function ag(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,t,e,i){let s={},r=new WeakMap;function a(g){let u=g.target;u.index!==null&&t.remove(u.index);for(let f in u.attributes)t.remove(u.attributes[f]);for(let f in u.morphAttributes){let y=u.morphAttributes[f];for(let d=0,p=y.length;d<p;d++)t.remove(y[d])}u.removeEventListener("dispose",a),delete s[u.id];let _=r.get(u);_&&(t.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(g,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(g){let u=g.attributes;for(let f in u)t.update(u[f],n.ARRAY_BUFFER);let _=g.morphAttributes;for(let f in _){let y=_[f];for(let d=0,p=y.length;d<p;d++)t.update(y[d],n.ARRAY_BUFFER)}}function c(g){let u=[],_=g.index,f=g.attributes.position,y=0;if(_!==null){let w=_.array;y=_.version;for(let b=0,M=w.length;b<M;b+=3){let C=w[b+0],S=w[b+1],E=w[b+2];u.push(C,S,S,E,E,C)}}else if(f!==void 0){let w=f.array;y=f.version;for(let b=0,M=w.length/3-1;b<M;b+=3){let C=b+0,S=b+1,E=b+2;u.push(C,S,S,E,E,C)}}else return;let d=new(qh(u)?lo:ao)(u,1);d.version=y;let p=r.get(g);p&&t.remove(p),r.set(g,d)}function m(g){let u=r.get(g);if(u){let _=g.index;_!==null&&u.version<_.version&&c(g)}else c(g);return r.get(g)}return{get:o,update:l,getWireframeAttribute:m}}function cg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,_){n.drawElements(i,_,r,u*a),e.update(_,i,1)}function c(u,_,f){f!==0&&(n.drawElementsInstanced(i,_,r,u*a,f),e.update(_,i,f))}function m(u,_,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,u,0,f);let d=0;for(let p=0;p<f;p++)d+=_[p];e.update(d,i,1)}function g(u,_,f,y){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)c(u[p]/a,_[p],y[p]);else{d.multiDrawElementsInstancedWEBGL(i,_,0,r,u,0,y,0,f);let p=0;for(let w=0;w<f;w++)p+=_[w];for(let w=0;w<y.length;w++)e.update(p,i,y[w])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function hg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ug(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,m=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=m!==void 0?m.length:0,u=i.get(o);if(u===void 0||u.count!==g){let V=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let _=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;_===!0&&(b=1),f===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*C*4*g),E=new ro(S,M,C,g);E.type=Xn,E.needsUpdate=!0;let U=b*4;for(let v=0;v<g;v++){let h=d[v],I=p[v],F=w[v],D=M*C*4*v;for(let A=0;A<h.count;A++){let x=A*U;_===!0&&(s.fromBufferAttribute(h,A),S[D+x+0]=s.x,S[D+x+1]=s.y,S[D+x+2]=s.z,S[D+x+3]=0),f===!0&&(s.fromBufferAttribute(I,A),S[D+x+4]=s.x,S[D+x+5]=s.y,S[D+x+6]=s.z,S[D+x+7]=0),y===!0&&(s.fromBufferAttribute(F,A),S[D+x+8]=s.x,S[D+x+9]=s.y,S[D+x+10]=s.z,S[D+x+11]=F.itemSize===4?s.w:1)}}u={count:g,texture:E,size:new Kt(M,C)},i.set(o,u),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let _=0;for(let y=0;y<c.length;y++)_+=c[y];let f=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function dg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,m=l.geometry,g=t.get(l,m);if(s.get(g)!==c&&(t.update(g),s.set(g,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return g}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var uo=class extends en{constructor(t,e,i,s,r,a,o,l,c,m=ds){if(m!==ds&&m!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&m===ds&&(i=Fi),i===void 0&&m===ys&&(i=xs),super(null,s,r,a,o,l,m,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$h=new en,hh=new uo(1,1),Kh=new ro,Jh=new fl,Qh=new ho,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function As(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mo(n,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function _g(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;mh.set(i),n.uniformMatrix2fv(this.addr,!1,mh),Pe(e,i)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;ph.set(i),n.uniformMatrix3fv(this.addr,!1,ph),Pe(e,i)}}function yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Pe(e,i)}}function vg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function Sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hh.compareFunction=Wh,r=hh):r=$h,e.setTexture2D(t||r,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jh,s)}function Pg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qh,s)}function Ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kh,s)}function Lg(n){switch(n){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return bg;case 35668:case 35672:return Mg;case 35669:case 35673:return wg;case 5125:return Sg;case 36294:return Tg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(n,t){n.uniform1fv(this.addr,t)}function Ug(n,t){let e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function Ng(n,t){let e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function Fg(n,t){let e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function Og(n,t){let e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kg(n,t){let e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bg(n,t){let e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zg(n,t){n.uniform1iv(this.addr,t)}function Hg(n,t){n.uniform2iv(this.addr,t)}function Vg(n,t){n.uniform3iv(this.addr,t)}function Gg(n,t){n.uniform4iv(this.addr,t)}function Wg(n,t){n.uniform1uiv(this.addr,t)}function Xg(n,t){n.uniform2uiv(this.addr,t)}function qg(n,t){n.uniform3uiv(this.addr,t)}function Yg(n,t){n.uniform4uiv(this.addr,t)}function Zg(n,t,e){let i=this.cache,s=t.length,r=Mo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$h,r[a])}function jg(n,t,e){let i=this.cache,s=t.length,r=Mo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jh,r[a])}function $g(n,t,e){let i=this.cache,s=t.length,r=Mo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Qh,r[a])}function Kg(n,t,e){let i=this.cache,s=t.length,r=Mo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Pe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kh,r[a])}function Jg(n){switch(n){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Kg}}var gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},_l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ma=/(\w+)(\])?(\[|\.)?/g;function gh(n,t){n.seq.push(t),n.map[t.id]=t}function Qg(n,t,e){let i=n.name,s=i.length;for(Ma.lastIndex=0;;){let r=Ma.exec(i),a=Ma.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gh(e,c===void 0?new gl(o,n,t):new _l(o,n,t));break}else{let g=e.map[o];g===void 0&&(g=new xl(o),gh(e,g)),e=g}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Qg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function _h(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var t0=37297,e0=0;function n0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function i0(n){let t=ue.getPrimaries(ue.workingColorSpace),e=ue.getPrimaries(n),i;switch(t===e?i="":t===eo&&e===to?i="LinearDisplayP3ToLinearSRGB":t===to&&e===eo&&(i="LinearSRGBToLinearDisplayP3"),n){case _i:case bo:return[i,"LinearTransferOETF"];case an:case Xl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n0(n.getShaderSource(t),a)}else return s}function s0(n,t){let e=i0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function r0(n,t){let e;switch(t){case fd:e="Linear";break;case pd:e="Reinhard";break;case md:e="Cineon";break;case gd:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wr=new J;function o0(){ue.getLuminanceCoefficients(Wr);let n=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function l0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ys(n){return n!==""}function yh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(h0,d0)}var u0=new Map;function d0(n,t){let e=Qt[t];if(e===void 0){let i=u0.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(f0,p0)}function p0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function m0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function g0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function x0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function y0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function v0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=m0(e),c=g0(e),m=_0(e),g=x0(e),u=y0(e),_=a0(e),f=l0(r),y=s.createProgram(),d,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ys).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(d=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+m:"",e.envMap?"#define "+g:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==fi?r0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,s0("linearToOutputTexel",e.outputColorSpace),o0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=yl(a),a=yh(a,e),a=vh(a,e),o=yl(o),o=yh(o,e),o=vh(o,e),a=bh(a),o=bh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+d+a,M=w+p+o,C=_h(s,s.VERTEX_SHADER,b),S=_h(s,s.FRAGMENT_SHADER,M);s.attachShader(y,C),s.attachShader(y,S),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(h){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(C).trim(),D=s.getShaderInfoLog(S).trim(),A=!0,x=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,C,S);else{let B=xh(s,C,"vertex"),N=xh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+h.name+`
Material Type: `+h.type+`

Program Info Log: `+I+`
`+B+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||D==="")&&(x=!1);x&&(h.diagnostics={runnable:A,programLog:I,vertexShader:{log:F,prefix:d},fragmentShader:{log:D,prefix:p}})}s.deleteShader(C),s.deleteShader(S),U=new ps(s,y),V=c0(s,y)}let U;this.getUniforms=function(){return U===void 0&&E(this),U};let V;this.getAttributes=function(){return V===void 0&&E(this),V};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,t0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=S,this}var b0=0,vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bl(t),e.set(t,i)),i}},bl=class{constructor(t){this.id=b0++,this.code=t,this.usedTimes=0}};function M0(n,t,e,i,s,r,a){let o=new oo,l=new vl,c=new Set,m=[],g=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,_=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,h,I,F,D){let A=F.fog,x=D.geometry,B=v.isMeshStandardMaterial?F.environment:null,N=(v.isMeshStandardMaterial?e:t).get(v.envMap||B),O=N&&N.mapping===vo?N.image.height:null,W=y[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let Y=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,it=Y!==void 0?Y.length:0,lt=0;x.morphAttributes.position!==void 0&&(lt=1),x.morphAttributes.normal!==void 0&&(lt=2),x.morphAttributes.color!==void 0&&(lt=3);let X,at,ft,Tt;if(W){let Ae=Pn[W];X=Ae.vertexShader,at=Ae.fragmentShader}else X=v.vertexShader,at=v.fragmentShader,l.update(v),ft=l.getVertexShaderID(v),Tt=l.getFragmentShaderID(v);let Et=n.getRenderTarget(),yt=D.isInstancedMesh===!0,Ut=D.isBatchedMesh===!0,Ct=!!v.map,Rt=!!v.matcap,G=!!N,se=!!v.aoMap,Bt=!!v.lightMap,Wt=!!v.bumpMap,It=!!v.normalMap,Zt=!!v.displacementMap,zt=!!v.emissiveMap,L=!!v.metalnessMap,T=!!v.roughnessMap,q=v.anisotropy>0,st=v.clearcoat>0,et=v.dispersion>0,Q=v.iridescence>0,xt=v.sheen>0,ht=v.transmission>0,ct=q&&!!v.anisotropyMap,vt=st&&!!v.clearcoatMap,rt=st&&!!v.clearcoatNormalMap,dt=st&&!!v.clearcoatRoughnessMap,mt=Q&&!!v.iridescenceMap,Pt=Q&&!!v.iridescenceThicknessMap,pt=xt&&!!v.sheenColorMap,qt=xt&&!!v.sheenRoughnessMap,Lt=!!v.specularMap,_t=!!v.specularColorMap,k=!!v.specularIntensityMap,wt=ht&&!!v.transmissionMap,$=ht&&!!v.thicknessMap,ot=!!v.gradientMap,bt=!!v.alphaMap,St=v.alphaTest>0,Jt=!!v.alphaHash,ae=!!v.extensions,_e=fi;v.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(_e=n.toneMapping);let $t={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:at,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&D._colorsTexture!==null,instancing:yt,instancingColor:yt&&D.instanceColor!==null,instancingMorph:yt&&D.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:_i,alphaToCoverage:!!v.alphaToCoverage,map:Ct,matcap:Rt,envMap:G,envMapMode:G&&N.mapping,envMapCubeUVHeight:O,aoMap:se,lightMap:Bt,bumpMap:Wt,normalMap:It,displacementMap:_&&Zt,emissiveMap:zt,normalMapObjectSpace:It&&v.normalMapType===wd,normalMapTangentSpace:It&&v.normalMapType===Gh,metalnessMap:L,roughnessMap:T,anisotropy:q,anisotropyMap:ct,clearcoat:st,clearcoatMap:vt,clearcoatNormalMap:rt,clearcoatRoughnessMap:dt,dispersion:et,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Pt,sheen:xt,sheenColorMap:pt,sheenRoughnessMap:qt,specularMap:Lt,specularColorMap:_t,specularIntensityMap:k,transmission:ht,transmissionMap:wt,thicknessMap:$,gradientMap:ot,opaque:v.transparent===!1&&v.blending===us&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:St,alphaHash:Jt,combine:v.combine,mapUv:Ct&&d(v.map.channel),aoMapUv:se&&d(v.aoMap.channel),lightMapUv:Bt&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:It&&d(v.normalMap.channel),displacementMapUv:Zt&&d(v.displacementMap.channel),emissiveMapUv:zt&&d(v.emissiveMap.channel),metalnessMapUv:L&&d(v.metalnessMap.channel),roughnessMapUv:T&&d(v.roughnessMap.channel),anisotropyMapUv:ct&&d(v.anisotropyMap.channel),clearcoatMapUv:vt&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:rt&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&d(v.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:qt&&d(v.sheenRoughnessMap.channel),specularMapUv:Lt&&d(v.specularMap.channel),specularColorMapUv:_t&&d(v.specularColorMap.channel),specularIntensityMapUv:k&&d(v.specularIntensityMap.channel),transmissionMapUv:wt&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:bt&&d(v.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(It||q),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!x.attributes.uv&&(Ct||bt),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:u,skinning:D.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:lt,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ct&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wn,flipSided:v.side===ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function w(v){let h=[];if(v.shaderID?h.push(v.shaderID):(h.push(v.customVertexShaderID),h.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)h.push(I),h.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(b(h,v),M(h,v),h.push(n.outputColorSpace)),h.push(v.customProgramCacheKey),h.join()}function b(v,h){v.push(h.precision),v.push(h.outputColorSpace),v.push(h.envMapMode),v.push(h.envMapCubeUVHeight),v.push(h.mapUv),v.push(h.alphaMapUv),v.push(h.lightMapUv),v.push(h.aoMapUv),v.push(h.bumpMapUv),v.push(h.normalMapUv),v.push(h.displacementMapUv),v.push(h.emissiveMapUv),v.push(h.metalnessMapUv),v.push(h.roughnessMapUv),v.push(h.anisotropyMapUv),v.push(h.clearcoatMapUv),v.push(h.clearcoatNormalMapUv),v.push(h.clearcoatRoughnessMapUv),v.push(h.iridescenceMapUv),v.push(h.iridescenceThicknessMapUv),v.push(h.sheenColorMapUv),v.push(h.sheenRoughnessMapUv),v.push(h.specularMapUv),v.push(h.specularColorMapUv),v.push(h.specularIntensityMapUv),v.push(h.transmissionMapUv),v.push(h.thicknessMapUv),v.push(h.combine),v.push(h.fogExp2),v.push(h.sizeAttenuation),v.push(h.morphTargetsCount),v.push(h.morphAttributeCount),v.push(h.numDirLights),v.push(h.numPointLights),v.push(h.numSpotLights),v.push(h.numSpotLightMaps),v.push(h.numHemiLights),v.push(h.numRectAreaLights),v.push(h.numDirLightShadows),v.push(h.numPointLightShadows),v.push(h.numSpotLightShadows),v.push(h.numSpotLightShadowsWithMaps),v.push(h.numLightProbes),v.push(h.shadowMapType),v.push(h.toneMapping),v.push(h.numClippingPlanes),v.push(h.numClipIntersection),v.push(h.depthPacking)}function M(v,h){o.disableAll(),h.supportsVertexTextures&&o.enable(0),h.instancing&&o.enable(1),h.instancingColor&&o.enable(2),h.instancingMorph&&o.enable(3),h.matcap&&o.enable(4),h.envMap&&o.enable(5),h.normalMapObjectSpace&&o.enable(6),h.normalMapTangentSpace&&o.enable(7),h.clearcoat&&o.enable(8),h.iridescence&&o.enable(9),h.alphaTest&&o.enable(10),h.vertexColors&&o.enable(11),h.vertexAlphas&&o.enable(12),h.vertexUv1s&&o.enable(13),h.vertexUv2s&&o.enable(14),h.vertexUv3s&&o.enable(15),h.vertexTangents&&o.enable(16),h.anisotropy&&o.enable(17),h.alphaHash&&o.enable(18),h.batching&&o.enable(19),h.dispersion&&o.enable(20),h.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),h.fog&&o.enable(0),h.useFog&&o.enable(1),h.flatShading&&o.enable(2),h.logarithmicDepthBuffer&&o.enable(3),h.reverseDepthBuffer&&o.enable(4),h.skinning&&o.enable(5),h.morphTargets&&o.enable(6),h.morphNormals&&o.enable(7),h.morphColors&&o.enable(8),h.premultipliedAlpha&&o.enable(9),h.shadowMapEnabled&&o.enable(10),h.doubleSided&&o.enable(11),h.flipSided&&o.enable(12),h.useDepthPacking&&o.enable(13),h.dithering&&o.enable(14),h.transmission&&o.enable(15),h.sheen&&o.enable(16),h.opaque&&o.enable(17),h.pointsUvs&&o.enable(18),h.decodeVideoTexture&&o.enable(19),h.alphaToCoverage&&o.enable(20),v.push(o.mask)}function C(v){let h=y[v.type],I;if(h){let F=Pn[h];I=df.clone(F.uniforms)}else I=v.uniforms;return I}function S(v,h){let I;for(let F=0,D=m.length;F<D;F++){let A=m[F];if(A.cacheKey===h){I=A,++I.usedTimes;break}}return I===void 0&&(I=new v0(n,h,v,r),m.push(I)),I}function E(v){if(--v.usedTimes===0){let h=m.indexOf(v);m[h]=m[m.length-1],m.pop(),v.destroy()}}function U(v){l.remove(v)}function V(){l.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:C,acquireProgram:S,releaseProgram:E,releaseShaderCache:U,programs:m,dispose:V}}function w0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(g,u,_,f,y,d){let p=n[t];return p===void 0?(p={id:g.id,object:g,geometry:u,material:_,groupOrder:f,renderOrder:g.renderOrder,z:y,group:d},n[t]=p):(p.id=g.id,p.object=g,p.geometry=u,p.material=_,p.groupOrder=f,p.renderOrder=g.renderOrder,p.z=y,p.group=d),t++,p}function o(g,u,_,f,y,d){let p=a(g,u,_,f,y,d);_.transmission>0?i.push(p):_.transparent===!0?s.push(p):e.push(p)}function l(g,u,_,f,y,d){let p=a(g,u,_,f,y,d);_.transmission>0?i.unshift(p):_.transparent===!0?s.unshift(p):e.unshift(p)}function c(g,u){e.length>1&&e.sort(g||S0),i.length>1&&i.sort(u||wh),s.length>1&&s.sort(u||wh)}function m(){for(let g=t,u=n.length;g<u;g++){let _=n[g];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:m,sort:c}}function T0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sh,n.set(i,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function E0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new ee};break;case"SpotLight":e={position:new J,direction:new J,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new J,halfWidth:new J,halfHeight:new J};break}return n[t.id]=e,e}}}function A0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C0=0;function R0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P0(n){let t=new E0,e=A0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);let s=new J,r=new ve,a=new ve;function o(c){let m=0,g=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let _=0,f=0,y=0,d=0,p=0,w=0,b=0,M=0,C=0,S=0,E=0;c.sort(R0);for(let V=0,v=c.length;V<v;V++){let h=c[V],I=h.color,F=h.intensity,D=h.distance,A=h.shadow&&h.shadow.map?h.shadow.map.texture:null;if(h.isAmbientLight)m+=I.r*F,g+=I.g*F,u+=I.b*F;else if(h.isLightProbe){for(let x=0;x<9;x++)i.probe[x].addScaledVector(h.sh.coefficients[x],F);E++}else if(h.isDirectionalLight){let x=t.get(h);if(x.color.copy(h.color).multiplyScalar(h.intensity),h.castShadow){let B=h.shadow,N=e.get(h);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.directionalShadow[_]=N,i.directionalShadowMap[_]=A,i.directionalShadowMatrix[_]=h.shadow.matrix,w++}i.directional[_]=x,_++}else if(h.isSpotLight){let x=t.get(h);x.position.setFromMatrixPosition(h.matrixWorld),x.color.copy(I).multiplyScalar(F),x.distance=D,x.coneCos=Math.cos(h.angle),x.penumbraCos=Math.cos(h.angle*(1-h.penumbra)),x.decay=h.decay,i.spot[y]=x;let B=h.shadow;if(h.map&&(i.spotLightMap[C]=h.map,C++,B.updateMatrices(h),h.castShadow&&S++),i.spotLightMatrix[y]=B.matrix,h.castShadow){let N=e.get(h);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=A,M++}y++}else if(h.isRectAreaLight){let x=t.get(h);x.color.copy(I).multiplyScalar(F),x.halfWidth.set(h.width*.5,0,0),x.halfHeight.set(0,h.height*.5,0),i.rectArea[d]=x,d++}else if(h.isPointLight){let x=t.get(h);if(x.color.copy(h.color).multiplyScalar(h.intensity),x.distance=h.distance,x.decay=h.decay,h.castShadow){let B=h.shadow,N=e.get(h);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,i.pointShadow[f]=N,i.pointShadowMap[f]=A,i.pointShadowMatrix[f]=h.shadow.matrix,b++}i.point[f]=x,f++}else if(h.isHemisphereLight){let x=t.get(h);x.skyColor.copy(h.color).multiplyScalar(F),x.groundColor.copy(h.groundColor).multiplyScalar(F),i.hemi[p]=x,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=g,i.ambient[2]=u;let U=i.hash;(U.directionalLength!==_||U.pointLength!==f||U.spotLength!==y||U.rectAreaLength!==d||U.hemiLength!==p||U.numDirectionalShadows!==w||U.numPointShadows!==b||U.numSpotShadows!==M||U.numSpotMaps!==C||U.numLightProbes!==E)&&(i.directional.length=_,i.spot.length=y,i.rectArea.length=d,i.point.length=f,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,U.directionalLength=_,U.pointLength=f,U.spotLength=y,U.rectAreaLength=d,U.hemiLength=p,U.numDirectionalShadows=w,U.numPointShadows=b,U.numSpotShadows=M,U.numSpotMaps=C,U.numLightProbes=E,i.version=C0++)}function l(c,m){let g=0,u=0,_=0,f=0,y=0,d=m.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let M=i.directional[g];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),g++}else if(b.isSpotLight){let M=i.spot[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),_++}else if(b.isRectAreaLight){let M=i.rectArea[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),f++}else if(b.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),u++}else if(b.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(d),y++}}}return{setup:o,setupView:l,state:i}}function Th(n){let t=new P0(n),e=[],i=[];function s(m){c.camera=m,e.length=0,i.length=0}function r(m){e.push(m)}function a(m){i.push(m)}function o(){t.setup(e)}function l(m){t.setupView(e,m)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function I0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Th(n),t.set(s,[o])):r>=a.length?(o=new Th(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ml=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L0=`void main() {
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
}`;function U0(n,t,e){let i=new er,s=new Kt,r=new Kt,a=new pe,o=new Ml({depthPacking:Md}),l=new wl,c={},m=e.maxTextureSize,g={[pi]:ze,[ze]:pi,[Wn]:Wn},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:L0,fragmentShader:D0}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let f=new Jn;f.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new me(f,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(S,E,U){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let V=n.getRenderTarget(),v=n.getActiveCubeFace(),h=n.getActiveMipmapLevel(),I=n.state;I.setBlending(di),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==Gn&&this.type===Gn,D=p===Gn&&this.type!==Gn;for(let A=0,x=S.length;A<x;A++){let B=S[A],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();if(s.multiply(O),r.copy(N.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/O.y),s.y=r.y*O.y,N.mapSize.y=r.y)),N.map===null||F===!0||D===!0){let Y=this.type!==Gn?{minFilter:ln,magFilter:ln}:{};N.map!==null&&N.map.dispose(),N.map=new $n(s.x,s.y,Y),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let W=N.getViewportCount();for(let Y=0;Y<W;Y++){let it=N.getViewport(Y);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),I.viewport(a),N.updateMatrices(B,Y),i=N.getFrustum(),M(E,U,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===Gn&&w(N,U),N.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(V,v,h)};function w(S,E){let U=t.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new $n(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,U,u,y,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value=S.mapSize,_.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,U,_,y,null)}function b(S,E,U,V){let v=null,h=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(h!==void 0)v=h;else if(v=U.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let I=v.uuid,F=E.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let A=D[F];A===void 0&&(A=v.clone(),D[F]=A,E.addEventListener("dispose",C)),v=A}if(v.visible=E.visible,v.wireframe=E.wireframe,V===Gn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:g[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=n.properties.get(v);I.light=U}return v}function M(S,E,U,V,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Gn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let F=t.update(S),D=S.material;if(Array.isArray(D)){let A=F.groups;for(let x=0,B=A.length;x<B;x++){let N=A[x],O=D[N.materialIndex];if(O&&O.visible){let W=b(S,O,V,v);S.onBeforeShadow(n,S,E,U,F,W,N),n.renderBufferDirect(U,null,F,W,S,N),S.onAfterShadow(n,S,E,U,F,W,N)}}}else if(D.visible){let A=b(S,D,V,v);S.onBeforeShadow(n,S,E,U,F,A,null),n.renderBufferDirect(U,null,F,A,S,null),S.onAfterShadow(n,S,E,U,F,A,null)}}let I=S.children;for(let F=0,D=I.length;F<D;F++)M(I[F],E,U,V,v)}function C(S){S.target.removeEventListener("dispose",C);for(let U in c){let V=c[U],v=S.target.uuid;v in V&&(V[v].dispose(),delete V[v])}}}var N0={[Aa]:Ca,[Ra]:La,[Pa]:Da,[ms]:Ia,[Ca]:Aa,[La]:Ra,[Da]:Pa,[Ia]:ms};function F0(n){function t(){let k=!1,wt=new pe,$=null,ot=new pe(0,0,0,0);return{setMask:function(bt){$!==bt&&!k&&(n.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){k=bt},setClear:function(bt,St,Jt,ae,_e){_e===!0&&(bt*=ae,St*=ae,Jt*=ae),wt.set(bt,St,Jt,ae),ot.equals(wt)===!1&&(n.clearColor(bt,St,Jt,ae),ot.copy(wt))},reset:function(){k=!1,$=null,ot.set(-1,0,0,0)}}}function e(){let k=!1,wt=!1,$=null,ot=null,bt=null;return{setReversed:function(St){wt=St},setTest:function(St){St?ft(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(St){$!==St&&!k&&(n.depthMask(St),$=St)},setFunc:function(St){if(wt&&(St=N0[St]),ot!==St){switch(St){case Aa:n.depthFunc(n.NEVER);break;case Ca:n.depthFunc(n.ALWAYS);break;case Ra:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case Ia:n.depthFunc(n.GEQUAL);break;case La:n.depthFunc(n.GREATER);break;case Da:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=St}},setLocked:function(St){k=St},setClear:function(St){bt!==St&&(n.clearDepth(St),bt=St)},reset:function(){k=!1,$=null,ot=null,bt=null}}}function i(){let k=!1,wt=null,$=null,ot=null,bt=null,St=null,Jt=null,ae=null,_e=null;return{setTest:function($t){k||($t?ft(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function($t){wt!==$t&&!k&&(n.stencilMask($t),wt=$t)},setFunc:function($t,Ae,Ye){($!==$t||ot!==Ae||bt!==Ye)&&(n.stencilFunc($t,Ae,Ye),$=$t,ot=Ae,bt=Ye)},setOp:function($t,Ae,Ye){(St!==$t||Jt!==Ae||ae!==Ye)&&(n.stencilOp($t,Ae,Ye),St=$t,Jt=Ae,ae=Ye)},setLocked:function($t){k=$t},setClear:function($t){_e!==$t&&(n.clearStencil($t),_e=$t)},reset:function(){k=!1,wt=null,$=null,ot=null,bt=null,St=null,Jt=null,ae=null,_e=null}}}let s=new t,r=new e,a=new i,o=new WeakMap,l=new WeakMap,c={},m={},g=new WeakMap,u=[],_=null,f=!1,y=null,d=null,p=null,w=null,b=null,M=null,C=null,S=new ee(0,0,0),E=0,U=!1,V=null,v=null,h=null,I=null,F=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,x=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(x=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=x>=1):B.indexOf("OpenGL ES")!==-1&&(x=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=x>=2);let N=null,O={},W=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),it=new pe().fromArray(W),lt=new pe().fromArray(Y);function X(k,wt,$,ot){let bt=new Uint8Array(4),St=n.createTexture();n.bindTexture(k,St),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<$;Jt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(wt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return St}let at={};at[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),at[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),at[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ft(n.DEPTH_TEST),r.setFunc(ms),Bt(!1),Wt(Pc),ft(n.CULL_FACE),G(di);function ft(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function Tt(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function Et(k,wt){return m[k]!==wt?(n.bindFramebuffer(k,wt),m[k]=wt,k===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=wt),k===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function yt(k,wt){let $=u,ot=!1;if(k){$=g.get(wt),$===void 0&&($=[],g.set(wt,$));let bt=k.textures;if($.length!==bt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Jt=bt.length;St<Jt;St++)$[St]=n.COLOR_ATTACHMENT0+St;$.length=bt.length,ot=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ot=!0);ot&&n.drawBuffers($)}function Ut(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let Ct={[Ii]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[ju]:n.FUNC_REVERSE_SUBTRACT};Ct[$u]=n.MIN,Ct[Ku]=n.MAX;let Rt={[Ju]:n.ZERO,[Qu]:n.ONE,[td]:n.SRC_COLOR,[Ta]:n.SRC_ALPHA,[od]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[nd]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[id]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[ld]:n.ONE_MINUS_CONSTANT_COLOR,[cd]:n.CONSTANT_ALPHA,[hd]:n.ONE_MINUS_CONSTANT_ALPHA};function G(k,wt,$,ot,bt,St,Jt,ae,_e,$t){if(k===di){f===!0&&(Tt(n.BLEND),f=!1);return}if(f===!1&&(ft(n.BLEND),f=!0),k!==Yu){if(k!==y||$t!==U){if((d!==Ii||b!==Ii)&&(n.blendEquation(n.FUNC_ADD),d=Ii,b=Ii),$t)switch(k){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.ONE,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}p=null,w=null,M=null,C=null,S.set(0,0,0),E=0,y=k,U=$t}return}bt=bt||wt,St=St||$,Jt=Jt||ot,(wt!==d||bt!==b)&&(n.blendEquationSeparate(Ct[wt],Ct[bt]),d=wt,b=bt),($!==p||ot!==w||St!==M||Jt!==C)&&(n.blendFuncSeparate(Rt[$],Rt[ot],Rt[St],Rt[Jt]),p=$,w=ot,M=St,C=Jt),(ae.equals(S)===!1||_e!==E)&&(n.blendColor(ae.r,ae.g,ae.b,_e),S.copy(ae),E=_e),y=k,U=!1}function se(k,wt){k.side===Wn?Tt(n.CULL_FACE):ft(n.CULL_FACE);let $=k.side===ze;wt&&($=!$),Bt($),k.blending===us&&k.transparent===!1?G(di):G(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);let ot=k.stencilWrite;a.setTest(ot),ot&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(k){V!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),V=k)}function Wt(k){k!==Wu?(ft(n.CULL_FACE),k!==v&&(k===Pc?n.cullFace(n.BACK):k===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),v=k}function It(k){k!==h&&(A&&n.lineWidth(k),h=k)}function Zt(k,wt,$){k?(ft(n.POLYGON_OFFSET_FILL),(I!==wt||F!==$)&&(n.polygonOffset(wt,$),I=wt,F=$)):Tt(n.POLYGON_OFFSET_FILL)}function zt(k){k?ft(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+D-1),N!==k&&(n.activeTexture(k),N=k)}function T(k,wt,$){$===void 0&&(N===null?$=n.TEXTURE0+D-1:$=N);let ot=O[$];ot===void 0&&(ot={type:void 0,texture:void 0},O[$]=ot),(ot.type!==k||ot.texture!==wt)&&(N!==$&&(n.activeTexture($),N=$),n.bindTexture(k,wt||at[k]),ot.type=k,ot.texture=wt)}function q(){let k=O[N];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(k){it.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),it.copy(k))}function pt(k){lt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),lt.copy(k))}function qt(k,wt){let $=l.get(wt);$===void 0&&($=new WeakMap,l.set(wt,$));let ot=$.get(k);ot===void 0&&(ot=n.getUniformBlockIndex(wt,k.name),$.set(k,ot))}function Lt(k,wt){let ot=l.get(wt).get(k);o.get(wt)!==ot&&(n.uniformBlockBinding(wt,ot,k.__bindingPointIndex),o.set(wt,ot))}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},N=null,O={},m={},g=new WeakMap,u=[],_=null,f=!1,y=null,d=null,p=null,w=null,b=null,M=null,C=null,S=new ee(0,0,0),E=0,U=!1,V=null,v=null,h=null,I=null,F=null,it.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ft,disable:Tt,bindFramebuffer:Et,drawBuffers:yt,useProgram:Ut,setBlending:G,setMaterial:se,setFlipSided:Bt,setCullFace:Wt,setLineWidth:It,setPolygonOffset:Zt,setScissorTest:zt,activeTexture:L,bindTexture:T,unbindTexture:q,compressedTexImage2D:st,compressedTexImage3D:et,texImage2D:dt,texImage3D:mt,updateUBOMapping:qt,uniformBlockBinding:Lt,texStorage2D:vt,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:xt,compressedTexSubImage2D:ht,compressedTexSubImage3D:ct,scissor:Pt,viewport:pt,reset:_t}}function Eh(n,t,e,i){let s=O0(i);switch(e){case Fh:return n*t;case kh:return n*t;case Bh:return n*t*2;case zh:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case Hh:return n*t*2/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case Oh:return n*t*3/s.components*s.byteLength;case Mn:return n*t*4/s.components*s.byteLength;case Wl:return n*t*4/s.components*s.byteLength;case qr:case Yr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ha:return Math.max(n,16)*Math.max(t,8)/4;case ka:case za:return Math.max(n,8)*Math.max(t,8)/2;case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $r:case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vh:case al:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ll:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(n){switch(n){case Zn:case Dh:return{byteLength:1,components:1};case Ks:case Uh:case sr:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case Fi:case Bl:case Xn:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function k0(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,m=new WeakMap,g,u=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,T){return _?new OffscreenCanvas(L,T):io("canvas")}function y(L,T,q){let st=1,et=zt(L);if((et.width>q||et.height>q)&&(st=q/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(st*et.width),xt=Math.floor(st*et.height);g===void 0&&(g=f(Q,xt));let ht=T?f(Q,xt):g;return ht.width=Q,ht.height=xt,ht.getContext("2d").drawImage(L,0,0,Q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+xt+")."),ht}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function d(L){return L.generateMipmaps&&L.minFilter!==ln&&L.minFilter!==bn}function p(L){n.generateMipmap(L)}function w(L,T,q,st,et=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=T;if(T===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),T===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),T===n.RGBA){let xt=et?Qr:ue.getTransfer(st);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=xt===ye?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(L,T){let q;return L?T===null||T===Fi||T===xs?q=n.DEPTH24_STENCIL8:T===Xn?q=n.DEPTH32F_STENCIL8:T===Ks&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===xs?q=n.DEPTH_COMPONENT24:T===Xn?q=n.DEPTH_COMPONENT32F:T===Ks&&(q=n.DEPTH_COMPONENT16),q}function M(L,T){return d(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=L.target;T.removeEventListener("dispose",C),E(T),T.isVideoTexture&&m.delete(T)}function S(L){let T=L.target;T.removeEventListener("dispose",S),V(T)}function E(L){let T=i.get(L);if(T.__webglInit===void 0)return;let q=L.source,st=u.get(q);if(st){let et=st[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(L),Object.keys(st).length===0&&u.delete(q)}i.remove(L)}function U(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let q=L.source,st=u.get(q);delete st[T.__cacheKey],a.memory.textures--}function V(L){let T=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let et=0;et<T.__webglFramebuffer[st].length;et++)n.deleteFramebuffer(T.__webglFramebuffer[st][et]);else n.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)n.deleteFramebuffer(T.__webglFramebuffer[st]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=L.textures;for(let st=0,et=q.length;st<et;st++){let Q=i.get(q[st]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(q[st])}i.remove(L)}let v=0;function h(){v=0}function I(){let L=v;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),v+=1,L}function F(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function D(L,T){let q=i.get(L);if(L.isVideoTexture&&It(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){let st=L.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(q,L,T);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function A(L,T){let q=i.get(L);if(L.version>0&&q.__version!==L.version){lt(q,L,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function x(L,T){let q=i.get(L);if(L.version>0&&q.__version!==L.version){lt(q,L,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function B(L,T){let q=i.get(L);if(L.version>0&&q.__version!==L.version){X(q,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let N={[Fa]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},O={[ln]:n.NEAREST,[vd]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Zo]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},W={[Sd]:n.NEVER,[Pd]:n.ALWAYS,[Td]:n.LESS,[Wh]:n.LEQUAL,[Ed]:n.EQUAL,[Rd]:n.GEQUAL,[Ad]:n.GREATER,[Cd]:n.NOTEQUAL};function Y(L,T){if(T.type===Xn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===bn||T.magFilter===Zo||T.magFilter===Sr||T.magFilter===Ni||T.minFilter===bn||T.minFilter===Zo||T.minFilter===Sr||T.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,N[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,N[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,N[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,O[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==Sr&&T.minFilter!==Ni||T.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function it(L,T){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C));let st=T.source,et=u.get(st);et===void 0&&(et={},u.set(st,et));let Q=F(T);if(Q!==L.__cacheKey){et[Q]===void 0&&(et[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),et[Q].usedTimes++;let xt=et[L.__cacheKey];xt!==void 0&&(et[L.__cacheKey].usedTimes--,xt.usedTimes===0&&U(T)),L.__cacheKey=Q,L.__webglTexture=et[Q].texture}return q}function lt(L,T,q){let st=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=n.TEXTURE_3D);let et=it(L,T),Q=T.source;e.bindTexture(st,L.__webglTexture,n.TEXTURE0+q);let xt=i.get(Q);if(Q.version!==xt.__version||et===!0){e.activeTexture(n.TEXTURE0+q);let ht=ue.getPrimaries(ue.workingColorSpace),ct=T.colorSpace===In?null:ue.getPrimaries(T.colorSpace),vt=T.colorSpace===In||ht===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let rt=y(T.image,!1,s.maxTextureSize);rt=Zt(T,rt);let dt=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),Pt=w(T.internalFormat,dt,mt,T.colorSpace,T.isVideoTexture);Y(st,T);let pt,qt=T.mipmaps,Lt=T.isVideoTexture!==!0,_t=xt.__version===void 0||et===!0,k=Q.dataReady,wt=M(T,rt);if(T.isDepthTexture)Pt=b(T.format===ys,T.type),_t&&(Lt?e.texStorage2D(n.TEXTURE_2D,1,Pt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,rt.width,rt.height,0,dt,mt,null));else if(T.isDataTexture)if(qt.length>0){Lt&&_t&&e.texStorage2D(n.TEXTURE_2D,wt,Pt,qt[0].width,qt[0].height);for(let $=0,ot=qt.length;$<ot;$++)pt=qt[$],Lt?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,pt.width,pt.height,dt,mt,pt.data):e.texImage2D(n.TEXTURE_2D,$,Pt,pt.width,pt.height,0,dt,mt,pt.data);T.generateMipmaps=!1}else Lt?(_t&&e.texStorage2D(n.TEXTURE_2D,wt,Pt,rt.width,rt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,dt,mt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,rt.width,rt.height,0,dt,mt,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Lt&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Pt,qt[0].width,qt[0].height,rt.depth);for(let $=0,ot=qt.length;$<ot;$++)if(pt=qt[$],T.format!==Mn)if(dt!==null)if(Lt){if(k)if(T.layerUpdates.size>0){let bt=Eh(pt.width,pt.height,T.format,T.type);for(let St of T.layerUpdates){let Jt=pt.data.subarray(St*bt/pt.data.BYTES_PER_ELEMENT,(St+1)*bt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,St,pt.width,pt.height,1,dt,Jt,0,0)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,pt.width,pt.height,rt.depth,dt,pt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Pt,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,pt.width,pt.height,rt.depth,dt,mt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Pt,pt.width,pt.height,rt.depth,0,dt,mt,pt.data)}else{Lt&&_t&&e.texStorage2D(n.TEXTURE_2D,wt,Pt,qt[0].width,qt[0].height);for(let $=0,ot=qt.length;$<ot;$++)pt=qt[$],T.format!==Mn?dt!==null?Lt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Pt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,pt.width,pt.height,dt,mt,pt.data):e.texImage2D(n.TEXTURE_2D,$,Pt,pt.width,pt.height,0,dt,mt,pt.data)}else if(T.isDataArrayTexture)if(Lt){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Pt,rt.width,rt.height,rt.depth),k)if(T.layerUpdates.size>0){let $=Eh(rt.width,rt.height,T.format,T.type);for(let ot of T.layerUpdates){let bt=rt.data.subarray(ot*$/rt.data.BYTES_PER_ELEMENT,(ot+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,rt.width,rt.height,1,dt,mt,bt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,mt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,rt.width,rt.height,rt.depth,0,dt,mt,rt.data);else if(T.isData3DTexture)Lt?(_t&&e.texStorage3D(n.TEXTURE_3D,wt,Pt,rt.width,rt.height,rt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,mt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,rt.width,rt.height,rt.depth,0,dt,mt,rt.data);else if(T.isFramebufferTexture){if(_t)if(Lt)e.texStorage2D(n.TEXTURE_2D,wt,Pt,rt.width,rt.height);else{let $=rt.width,ot=rt.height;for(let bt=0;bt<wt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Pt,$,ot,0,dt,mt,null),$>>=1,ot>>=1}}else if(qt.length>0){if(Lt&&_t){let $=zt(qt[0]);e.texStorage2D(n.TEXTURE_2D,wt,Pt,$.width,$.height)}for(let $=0,ot=qt.length;$<ot;$++)pt=qt[$],Lt?k&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,dt,mt,pt):e.texImage2D(n.TEXTURE_2D,$,Pt,dt,mt,pt);T.generateMipmaps=!1}else if(Lt){if(_t){let $=zt(rt);e.texStorage2D(n.TEXTURE_2D,wt,Pt,$.width,$.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,mt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,dt,mt,rt);d(T)&&p(st),xt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function X(L,T,q){if(T.image.length!==6)return;let st=it(L,T),et=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let Q=i.get(et);if(et.version!==Q.__version||st===!0){e.activeTexture(n.TEXTURE0+q);let xt=ue.getPrimaries(ue.workingColorSpace),ht=T.colorSpace===In?null:ue.getPrimaries(T.colorSpace),ct=T.colorSpace===In||xt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let vt=T.isCompressedTexture||T.image[0].isCompressedTexture,rt=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let ot=0;ot<6;ot++)!vt&&!rt?dt[ot]=y(T.image[ot],!0,s.maxCubemapSize):dt[ot]=rt?T.image[ot].image:T.image[ot],dt[ot]=Zt(T,dt[ot]);let mt=dt[0],Pt=r.convert(T.format,T.colorSpace),pt=r.convert(T.type),qt=w(T.internalFormat,Pt,pt,T.colorSpace),Lt=T.isVideoTexture!==!0,_t=Q.__version===void 0||st===!0,k=et.dataReady,wt=M(T,mt);Y(n.TEXTURE_CUBE_MAP,T);let $;if(vt){Lt&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,qt,mt.width,mt.height);for(let ot=0;ot<6;ot++){$=dt[ot].mipmaps;for(let bt=0;bt<$.length;bt++){let St=$[bt];T.format!==Mn?Pt!==null?Lt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,0,0,St.width,St.height,Pt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,qt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,0,0,St.width,St.height,Pt,pt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,qt,St.width,St.height,0,Pt,pt,St.data)}}}else{if($=T.mipmaps,Lt&&_t){$.length>0&&wt++;let ot=zt(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(rt){Lt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,dt[ot].width,dt[ot].height,Pt,pt,dt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,dt[ot].width,dt[ot].height,0,Pt,pt,dt[ot].data);for(let bt=0;bt<$.length;bt++){let Jt=$[bt].image[ot].image;Lt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,0,0,Jt.width,Jt.height,Pt,pt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,qt,Jt.width,Jt.height,0,Pt,pt,Jt.data)}}else{Lt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Pt,pt,dt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,Pt,pt,dt[ot]);for(let bt=0;bt<$.length;bt++){let St=$[bt];Lt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,0,0,Pt,pt,St.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,qt,Pt,pt,St.image[ot])}}}d(T)&&p(n.TEXTURE_CUBE_MAP),Q.__version=et.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function at(L,T,q,st,et,Q){let xt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),ct=w(q.internalFormat,xt,ht,q.colorSpace);if(!i.get(T).__hasExternalTextures){let rt=Math.max(1,T.width>>Q),dt=Math.max(1,T.height>>Q);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,ct,rt,dt,T.depth,0,xt,ht,null):e.texImage2D(et,Q,ct,rt,dt,0,xt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Wt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,i.get(q).__webglTexture,0,Bt(T)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,i.get(q).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(L,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let st=T.depthTexture,et=st&&st.isDepthTexture?st.type:null,Q=b(T.stencilBuffer,et),xt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=Bt(T);Wt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Q,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,L)}else{let st=T.textures;for(let et=0;et<st.length;et++){let Q=st[et],xt=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),ct=w(Q.internalFormat,xt,ht,Q.colorSpace),vt=Bt(T);q&&Wt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,ct,T.width,T.height):Wt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,ct,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ct,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let st=i.get(T.depthTexture).__webglTexture,et=Bt(T);if(T.depthTexture.format===ds)Wt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(T.depthTexture.format===ys)Wt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Et(L){let T=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let st=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=st}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,L)}else if(q){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=n.createRenderbuffer(),ft(T.__webglDepthbuffer[st],L,!1);else{let et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ft(T.__webglDepthbuffer,L,!1);else{let st=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(L,T,q){let st=i.get(L);T!==void 0&&at(st.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Et(L)}function Ut(L){let T=L.texture,q=i.get(L),st=i.get(T);L.addEventListener("dispose",S);let et=L.textures,Q=L.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=T.version,a.memory.textures++),Q){q.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[ht]=[];for(let ct=0;ct<T.mipmaps.length;ct++)q.__webglFramebuffer[ht][ct]=n.createFramebuffer()}else q.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)q.__webglFramebuffer[ht]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(xt)for(let ht=0,ct=et.length;ht<ct;ht++){let vt=i.get(et[ht]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Wt(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let ct=et[ht];q.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ht]);let vt=r.convert(ct.format,ct.colorSpace),rt=r.convert(ct.type),dt=w(ct.internalFormat,vt,rt,ct.colorSpace,L.isXRRenderTarget===!0),mt=Bt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,dt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,q.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Y(n.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)at(q.__webglFramebuffer[ht][ct],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ct);else at(q.__webglFramebuffer[ht],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);d(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ht=0,ct=et.length;ht<ct;ht++){let vt=et[ht],rt=i.get(vt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),Y(n.TEXTURE_2D,vt),at(q.__webglFramebuffer,L,vt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),d(vt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,st.__webglTexture),Y(ht,T),T.mipmaps&&T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)at(q.__webglFramebuffer[ct],L,T,n.COLOR_ATTACHMENT0,ht,ct);else at(q.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,ht,0);d(T)&&p(ht),e.unbindTexture()}L.depthBuffer&&Et(L)}function Ct(L){let T=L.textures;for(let q=0,st=T.length;q<st;q++){let et=T[q];if(d(et)){let Q=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xt=i.get(et).__webglTexture;e.bindTexture(Q,xt),p(Q),e.unbindTexture()}}}let Rt=[],G=[];function se(L){if(L.samples>0){if(Wt(L)===!1){let T=L.textures,q=L.width,st=L.height,et=n.COLOR_BUFFER_BIT,Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(L),ht=T.length>1;if(ht)for(let ct=0;ct<T.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ct=0;ct<T.length;ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ct]);let vt=i.get(T[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,q,st,0,0,q,st,et,n.NEAREST),l===!0&&(Rt.length=0,G.length=0,Rt.push(n.COLOR_ATTACHMENT0+ct),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Rt.push(Q),G.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let ct=0;ct<T.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ct]);let vt=i.get(T[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Bt(L){return Math.min(s.maxSamples,L.samples)}function Wt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function It(L){let T=a.render.frame;m.get(L)!==T&&(m.set(L,T),L.update())}function Zt(L,T){let q=L.colorSpace,st=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==_i&&q!==In&&(ue.getTransfer(q)===ye?(st!==Mn||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=h,this.setTexture2D=D,this.setTexture2DArray=A,this.setTexture3D=x,this.setTextureCube=B,this.rebindTextures=yt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Wt}function B0(n,t){function e(i,s=In){let r,a=ue.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===sr)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===Mn)return n.RGBA;if(i===kh)return n.LUMINANCE;if(i===Bh)return n.LUMINANCE_ALPHA;if(i===ds)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===Hh)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===qr||i===Yr||i===Zr||i===jr)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===Ba||i===za||i===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Ga||i===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Ga)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===qa||i===Ya||i===Za||i===ja||i===$a||i===Ka||i===Ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ja)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ja)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===el)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$r||i===rl||i===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$r)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===al||i===ll||i===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$r)return r.COMPRESSED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Sl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ui=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},z0={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let d=e.getJointPose(y,i),p=this._getHandJoint(c,y);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let m=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],u=m.position.distanceTo(g.position),_=.02,f=.005;c.inputState.pinching&&u>_+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=_-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},H0=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Dn({vertexShader:H0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends jn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,m=null,g=null,u=null,_=null,f=null,y=new Tl,d=e.getContextAttributes(),p=null,w=null,b=[],M=[],C=new Kt,S=null,E=new je;E.layers.enable(1),E.viewport=new pe;let U=new je;U.layers.enable(2),U.viewport=new pe;let V=[E,U],v=new Sl;v.layers.enable(1),v.layers.enable(2);let h=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=b[X];return at===void 0&&(at=new $s,b[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=b[X];return at===void 0&&(at=new $s,b[X]=at),at.getGripSpace()},this.getHand=function(X){let at=b[X];return at===void 0&&(at=new $s,b[X]=at),at.getHandSpace()};function F(X){let at=M.indexOf(X.inputSource);if(at===-1)return;let ft=b[at];ft!==void 0&&(ft.update(X.inputSource,X.frame,c||a),ft.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",A);for(let X=0;X<b.length;X++){let at=M[X];at!==null&&(M[X]=null,b[X].disconnect(at))}h=null,I=null,y.reset(),t.setRenderTarget(p),_=null,u=null,g=null,s=null,w=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:_},this.getBinding=function(){return g},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",A),d.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let at={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new $n(_.framebufferWidth,_.framebufferHeight,{format:Mn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let at=null,ft=null,Tt=null;d.depth&&(Tt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=d.stencil?ys:ds,ft=d.stencil?xs:Fi);let Et={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};g=new XRWebGLBinding(s,e),u=g.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new $n(u.textureWidth,u.textureHeight,{format:Mn,type:Zn,depthTexture:new uo(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function A(X){for(let at=0;at<X.removed.length;at++){let ft=X.removed[at],Tt=M.indexOf(ft);Tt>=0&&(M[Tt]=null,b[Tt].disconnect(ft))}for(let at=0;at<X.added.length;at++){let ft=X.added[at],Tt=M.indexOf(ft);if(Tt===-1){for(let yt=0;yt<b.length;yt++)if(yt>=M.length){M.push(ft),Tt=yt;break}else if(M[yt]===null){M[yt]=ft,Tt=yt;break}if(Tt===-1)break}let Et=b[Tt];Et&&Et.connect(ft)}}let x=new J,B=new J;function N(X,at,ft){x.setFromMatrixPosition(at.matrixWorld),B.setFromMatrixPosition(ft.matrixWorld);let Tt=x.distanceTo(B),Et=at.projectionMatrix.elements,yt=ft.projectionMatrix.elements,Ut=Et[14]/(Et[10]-1),Ct=Et[14]/(Et[10]+1),Rt=(Et[9]+1)/Et[5],G=(Et[9]-1)/Et[5],se=(Et[8]-1)/Et[0],Bt=(yt[8]+1)/yt[0],Wt=Ut*se,It=Ut*Bt,Zt=Tt/(-se+Bt),zt=Zt*-se;if(at.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(zt),X.translateZ(Zt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let L=Ut+Zt,T=Ct+Zt,q=Wt-zt,st=It+(Tt-zt),et=Rt*Ct/T*L,Q=G*Ct/T*L;X.projectionMatrix.makePerspective(q,st,et,Q,L,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function O(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let at=X.near,ft=X.far;y.texture!==null&&(y.depthNear>0&&(at=y.depthNear),y.depthFar>0&&(ft=y.depthFar)),v.near=U.near=E.near=at,v.far=U.far=E.far=ft,(h!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),h=v.near,I=v.far);let Tt=X.parent,Et=v.cameras;O(v,Tt);for(let yt=0;yt<Et.length;yt++)O(Et[yt],Tt);Et.length===2?N(v,E,U):v.projectionMatrix.copy(E.projectionMatrix),W(X,v,Tt)};function W(X,at,ft){ft===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(ft.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Js*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&_===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let Y=null;function it(X,at){if(m=at.getViewerPose(c||a),f=at,m!==null){let ft=m.views;_!==null&&(t.setRenderTargetFramebuffer(w,_.framebuffer),t.setRenderTarget(w));let Tt=!1;ft.length!==v.cameras.length&&(v.cameras.length=0,Tt=!0);for(let yt=0;yt<ft.length;yt++){let Ut=ft[yt],Ct=null;if(_!==null)Ct=_.getViewport(Ut);else{let G=g.getViewSubImage(u,Ut);Ct=G.viewport,yt===0&&(t.setRenderTargetTextures(w,G.colorTexture,u.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(w))}let Rt=V[yt];Rt===void 0&&(Rt=new je,Rt.layers.enable(yt),Rt.viewport=new pe,V[yt]=Rt),Rt.matrix.fromArray(Ut.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Ut.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),yt===0&&(v.matrix.copy(Rt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Tt===!0&&v.cameras.push(Rt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let yt=g.getDepthInformation(ft[0]);yt&&yt.isValid&&yt.texture&&y.init(t,yt,s.renderState)}}for(let ft=0;ft<b.length;ft++){let Tt=M[ft],Et=b[ft];Tt!==null&&Et!==void 0&&Et.update(Tt,at,c||a)}Y&&Y(X,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),f=null}let lt=new jh;lt.setAnimationLoop(it),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},Ri=new Ln,G0=new ve;function W0(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Zh(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,w,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),g(d,p)):p.isMeshPhongMaterial?(r(d,p),m(d,p)):p.isMeshStandardMaterial?(r(d,p),u(d,p),p.isMeshPhysicalMaterial&&_(d,p,M)):p.isMeshMatcapMaterial?(r(d,p),f(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),y(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,w,b):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===ze&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===ze&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,M=w.envMapRotation;b&&(d.envMap.value=b,Ri.copy(M),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),d.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Ri)),d.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,w,b){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*w,d.scale.value=b*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function m(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function g(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function _(d,p,w){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function f(d,p){p.matcap&&(d.matcap.value=p.matcap)}function y(d,p){let w=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X0(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let M=b.program;i.uniformBlockBinding(w,M)}function c(w,b){let M=s[w.id];M===void 0&&(f(w),M=m(w),s[w.id]=M,w.addEventListener("dispose",d));let C=b.program;i.updateUBOMapping(w,C);let S=t.render.frame;r[w.id]!==S&&(u(w),r[w.id]=S)}function m(w){let b=g();w.__bindingPointIndex=b;let M=n.createBuffer(),C=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,C,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function g(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let b=s[w.id],M=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,E=M.length;S<E;S++){let U=Array.isArray(M[S])?M[S]:[M[S]];for(let V=0,v=U.length;V<v;V++){let h=U[V];if(_(h,S,V,C)===!0){let I=h.__offset,F=Array.isArray(h.value)?h.value:[h.value],D=0;for(let A=0;A<F.length;A++){let x=F[A],B=y(x);typeof x=="number"||typeof x=="boolean"?(h.__data[0]=x,n.bufferSubData(n.UNIFORM_BUFFER,I+D,h.__data)):x.isMatrix3?(h.__data[0]=x.elements[0],h.__data[1]=x.elements[1],h.__data[2]=x.elements[2],h.__data[3]=0,h.__data[4]=x.elements[3],h.__data[5]=x.elements[4],h.__data[6]=x.elements[5],h.__data[7]=0,h.__data[8]=x.elements[6],h.__data[9]=x.elements[7],h.__data[10]=x.elements[8],h.__data[11]=0):(x.toArray(h.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,h.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function _(w,b,M,C){let S=w.value,E=b+"_"+M;if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:C[E]=S.clone(),!0;{let U=C[E];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return C[E]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function f(w){let b=w.uniforms,M=0,C=16;for(let E=0,U=b.length;E<U;E++){let V=Array.isArray(b[E])?b[E]:[b[E]];for(let v=0,h=V.length;v<h;v++){let I=V[v],F=Array.isArray(I.value)?I.value:[I.value];for(let D=0,A=F.length;D<A;D++){let x=F[D],B=y(x),N=M%C,O=N%B.boundary,W=N+O;M+=O,W!==0&&C-W<B.storage&&(M+=C-W),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=B.storage}}}let S=M%C;return S>0&&(M+=C-S),w.__size=M,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function d(w){let b=w.target;b.removeEventListener("dispose",d);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var fo=class{constructor(t={}){let{canvas:e=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let _=new Uint32Array(4),f=new Int32Array(4),y=null,d=null,p=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=fi,this.toneMappingExposure=1;let b=this,M=!1,C=0,S=0,E=null,U=-1,V=null,v=new pe,h=new pe,I=null,F=new ee(0),D=0,A=e.width,x=e.height,B=1,N=null,O=null,W=new pe(0,0,A,x),Y=new pe(0,0,A,x),it=!1,lt=new er,X=!1,at=!1,ft=new ve,Tt=new ve,Et=new J,yt=new pe,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Rt(){return E===null?B:1}let G=i;function se(R,Z){return e.getContext(R,Z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){let Z="webgl2";if(G=se(Z,R),G===null)throw se(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Bt,Wt,It,Zt,zt,L,T,q,st,et,Q,xt,ht,ct,vt,rt,dt,mt,Pt,pt,qt,Lt,_t,k;function wt(){Bt=new ag(G),Bt.init(),Lt=new B0(G,Bt),Wt=new eg(G,Bt,t,Lt),It=new F0(G),Wt.reverseDepthBuffer&&It.buffers.depth.setReversed(!0),Zt=new hg(G),zt=new w0,L=new k0(G,Bt,It,zt,Wt,Lt,Zt),T=new ig(b),q=new og(b),st=new _f(G),_t=new Qm(G,st),et=new lg(G,st,Zt,_t),Q=new dg(G,et,st,Zt),Pt=new ug(G,Wt,L),rt=new ng(zt),xt=new M0(b,T,q,Bt,Wt,_t,rt),ht=new W0(b,zt),ct=new T0,vt=new I0(Bt),mt=new Jm(b,T,q,It,Q,u,l),dt=new U0(b,Q,Wt),k=new X0(G,Zt,Wt,It),pt=new tg(G,Bt,Zt),qt=new cg(G,Bt,Zt),Zt.programs=xt.programs,b.capabilities=Wt,b.extensions=Bt,b.properties=zt,b.renderLists=ct,b.shadowMap=dt,b.state=It,b.info=Zt}wt();let $=new El(b,G);this.xr=$,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(A,x,!1))},this.getSize=function(R){return R.set(A,x)},this.setSize=function(R,Z,tt=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,x=Z,e.width=Math.floor(R*B),e.height=Math.floor(Z*B),tt===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(A*B,x*B).floor()},this.setDrawingBufferSize=function(R,Z,tt){A=R,x=Z,B=tt,e.width=Math.floor(R*tt),e.height=Math.floor(Z*tt),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(v)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,Z,tt,nt){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,Z,tt,nt),It.viewport(v.copy(W).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(Y)},this.setScissor=function(R,Z,tt,nt){R.isVector4?Y.set(R.x,R.y,R.z,R.w):Y.set(R,Z,tt,nt),It.scissor(h.copy(Y).multiplyScalar(B).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(R){It.setScissorTest(it=R)},this.setOpaqueSort=function(R){N=R},this.setTransparentSort=function(R){O=R},this.getClearColor=function(R){return R.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(R=!0,Z=!0,tt=!0){let nt=0;if(R){let j=!1;if(E!==null){let Mt=E.texture.format;j=Mt===Wl||Mt===Gl||Mt===Vl}if(j){let Mt=E.texture.type,Nt=Mt===Zn||Mt===Fi||Mt===Ks||Mt===xs||Mt===zl||Mt===Hl,kt=mt.getClearColor(),Ot=mt.getClearAlpha(),Gt=kt.r,Yt=kt.g,Ht=kt.b;Nt?(_[0]=Gt,_[1]=Yt,_[2]=Ht,_[3]=Ot,G.clearBufferuiv(G.COLOR,0,_)):(f[0]=Gt,f[1]=Yt,f[2]=Ht,f[3]=Ot,G.clearBufferiv(G.COLOR,0,f))}else nt|=G.COLOR_BUFFER_BIT}Z&&(nt|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),tt&&(nt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),ct.dispose(),vt.dispose(),zt.dispose(),T.dispose(),q.dispose(),Q.dispose(),_t.dispose(),k.dispose(),xt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Un),$.removeEventListener("sessionend",ne),He.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Zt.autoReset,Z=dt.enabled,tt=dt.autoUpdate,nt=dt.needsUpdate,j=dt.type;wt(),Zt.autoReset=R,dt.enabled=Z,dt.autoUpdate=tt,dt.needsUpdate=nt,dt.type=j}function St(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Jt(R){let Z=R.target;Z.removeEventListener("dispose",Jt),ae(Z)}function ae(R){_e(R),zt.remove(R)}function _e(R){let Z=zt.get(R).programs;Z!==void 0&&(Z.forEach(function(tt){xt.releaseProgram(tt)}),R.isShaderMaterial&&xt.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,tt,nt,j,Mt){Z===null&&(Z=Ut);let Nt=j.isMesh&&j.matrixWorld.determinant()<0,kt=Ao(R,Z,tt,nt,j);It.setMaterial(nt,Nt);let Ot=tt.index,Gt=1;if(nt.wireframe===!0){if(Ot=et.getWireframeAttribute(tt),Ot===void 0)return;Gt=2}let Yt=tt.drawRange,Ht=tt.attributes.position,le=Yt.start*Gt,ce=(Yt.start+Yt.count)*Gt;Mt!==null&&(le=Math.max(le,Mt.start*Gt),ce=Math.min(ce,(Mt.start+Mt.count)*Gt)),Ot!==null?(le=Math.max(le,0),ce=Math.min(ce,Ot.count)):Ht!=null&&(le=Math.max(le,0),ce=Math.min(ce,Ht.count));let xe=ce-le;if(xe<0||xe===1/0)return;_t.setup(j,nt,kt,tt,Ot);let ie,oe=pt;if(Ot!==null&&(ie=st.get(Ot),oe=qt,oe.setIndex(ie)),j.isMesh)nt.wireframe===!0?(It.setLineWidth(nt.wireframeLinewidth*Rt()),oe.setMode(G.LINES)):oe.setMode(G.TRIANGLES);else if(j.isLine){let Xt=nt.linewidth;Xt===void 0&&(Xt=1),It.setLineWidth(Xt*Rt()),j.isLineSegments?oe.setMode(G.LINES):j.isLineLoop?oe.setMode(G.LINE_LOOP):oe.setMode(G.LINE_STRIP)}else j.isPoints?oe.setMode(G.POINTS):j.isSprite&&oe.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)oe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))oe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xt=j._multiDrawStarts,Te=j._multiDrawCounts,re=j._multiDrawCount,Ze=Ot?st.get(Ot).bytesPerElement:1,P=zt.get(nt).currentProgram.getUniforms();for(let H=0;H<re;H++)P.setValue(G,"_gl_DrawID",H),oe.render(Xt[H]/Ze,Te[H])}else if(j.isInstancedMesh)oe.renderInstances(le,xe,j.count);else if(tt.isInstancedBufferGeometry){let Xt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Te=Math.min(tt.instanceCount,Xt);oe.renderInstances(le,xe,Te)}else oe.render(le,xe)};function $t(R,Z,tt){R.transparent===!0&&R.side===Wn&&R.forceSinglePass===!1?(R.side=ze,R.needsUpdate=!0,Xi(R,Z,tt),R.side=pi,R.needsUpdate=!0,Xi(R,Z,tt),R.side=Wn):Xi(R,Z,tt)}this.compile=function(R,Z,tt=null){tt===null&&(tt=R),d=vt.get(tt),d.init(Z),w.push(d),tt.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),R!==tt&&R.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let nt=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let kt=Mt[Nt];$t(kt,tt,j),nt.add(kt)}else $t(Mt,tt,j),nt.add(Mt)}),w.pop(),d=null,nt},this.compileAsync=function(R,Z,tt=null){let nt=this.compile(R,Z,tt);return new Promise(j=>{function Mt(){if(nt.forEach(function(Nt){zt.get(Nt).currentProgram.isReady()&&nt.delete(Nt)}),nt.size===0){j(R);return}setTimeout(Mt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ae=null;function Ye(R){Ae&&Ae(R)}function Un(){He.stop()}function ne(){He.start()}let He=new jh;He.setAnimationLoop(Ye),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(R){Ae=R,$.setAnimationLoop(R),R===null?He.stop():He.start()},$.addEventListener("sessionstart",Un),$.addEventListener("sessionend",ne),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(Z),Z=$.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,Z,E),d=vt.get(R,w.length),d.init(Z),w.push(d),Tt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),lt.setFromProjectionMatrix(Tt),at=this.localClippingEnabled,X=rt.init(this.clippingPlanes,at),y=ct.get(R,p.length),y.init(),p.push(y),$.enabled===!0&&$.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&Qn(Mt,Z,-1/0,b.sortObjects)}Qn(R,Z,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(N,O),Ct=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ct&&mt.addToRenderList(y,R),this.info.render.frame++,X===!0&&rt.beginShadows();let tt=d.state.shadowsArray;dt.render(tt,R,Z),X===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=y.opaque,j=y.transmissive;if(d.setupLights(),Z.isArrayCamera){let Mt=Z.cameras;if(j.length>0)for(let Nt=0,kt=Mt.length;Nt<kt;Nt++){let Ot=Mt[Nt];ti(nt,j,R,Ot)}Ct&&mt.render(R);for(let Nt=0,kt=Mt.length;Nt<kt;Nt++){let Ot=Mt[Nt];nn(y,R,Ot,Ot.viewport)}}else j.length>0&&ti(nt,j,R,Z),Ct&&mt.render(R),nn(y,R,Z);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(b,R,Z),_t.resetDefaultState(),U=-1,V=null,w.pop(),w.length>0?(d=w[w.length-1],X===!0&&rt.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Qn(R,Z,tt,nt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)d.pushLight(R),R.castShadow&&d.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||lt.intersectsSprite(R)){nt&&yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Tt);let Nt=Q.update(R),kt=R.material;kt.visible&&y.push(R,Nt,kt,tt,yt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||lt.intersectsObject(R))){let Nt=Q.update(R),kt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),yt.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),yt.copy(Nt.boundingSphere.center)),yt.applyMatrix4(R.matrixWorld).applyMatrix4(Tt)),Array.isArray(kt)){let Ot=Nt.groups;for(let Gt=0,Yt=Ot.length;Gt<Yt;Gt++){let Ht=Ot[Gt],le=kt[Ht.materialIndex];le&&le.visible&&y.push(R,Nt,le,tt,yt.z,Ht)}}else kt.visible&&y.push(R,Nt,kt,tt,yt.z,null)}}let Mt=R.children;for(let Nt=0,kt=Mt.length;Nt<kt;Nt++)Qn(Mt[Nt],Z,tt,nt)}function nn(R,Z,tt,nt){let j=R.opaque,Mt=R.transmissive,Nt=R.transparent;d.setupLightsView(tt),X===!0&&rt.setGlobalState(b.clippingPlanes,tt),nt&&It.viewport(v.copy(nt)),j.length>0&&Wi(j,Z,tt),Mt.length>0&&Wi(Mt,Z,tt),Nt.length>0&&Wi(Nt,Z,tt),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function ti(R,Z,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[nt.id]===void 0&&(d.state.transmissionRenderTarget[nt.id]=new $n(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?sr:Zn,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let Mt=d.state.transmissionRenderTarget[nt.id],Nt=nt.viewport||v;Mt.setSize(Nt.z,Nt.w);let kt=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(F),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&mt.render(tt);let Ot=b.toneMapping;b.toneMapping=fi;let Gt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),d.setupLightsView(nt),X===!0&&rt.setGlobalState(b.clippingPlanes,nt),Wi(R,tt,nt),L.updateMultisampleRenderTarget(Mt),L.updateRenderTargetMipmap(Mt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ht=0,le=Z.length;Ht<le;Ht++){let ce=Z[Ht],xe=ce.object,ie=ce.geometry,oe=ce.material,Xt=ce.group;if(oe.side===Wn&&xe.layers.test(nt.layers)){let Te=oe.side;oe.side=ze,oe.needsUpdate=!0,ar(xe,tt,nt,ie,oe,Xt),oe.side=Te,oe.needsUpdate=!0,Yt=!0}}Yt===!0&&(L.updateMultisampleRenderTarget(Mt),L.updateRenderTargetMipmap(Mt))}b.setRenderTarget(kt),b.setClearColor(F,D),Gt!==void 0&&(nt.viewport=Gt),b.toneMapping=Ot}function Wi(R,Z,tt){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,Mt=R.length;j<Mt;j++){let Nt=R[j],kt=Nt.object,Ot=Nt.geometry,Gt=nt===null?Nt.material:nt,Yt=Nt.group;kt.layers.test(tt.layers)&&ar(kt,Z,tt,Ot,Gt,Yt)}}function ar(R,Z,tt,nt,j,Mt){R.onBeforeRender(b,Z,tt,nt,j,Mt),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(b,Z,tt,nt,R,Mt),j.transparent===!0&&j.side===Wn&&j.forceSinglePass===!1?(j.side=ze,j.needsUpdate=!0,b.renderBufferDirect(tt,Z,nt,j,R,Mt),j.side=pi,j.needsUpdate=!0,b.renderBufferDirect(tt,Z,nt,j,R,Mt),j.side=Wn):b.renderBufferDirect(tt,Z,nt,j,R,Mt),R.onAfterRender(b,Z,tt,nt,j,Mt)}function Xi(R,Z,tt){Z.isScene!==!0&&(Z=Ut);let nt=zt.get(R),j=d.state.lights,Mt=d.state.shadowsArray,Nt=j.state.version,kt=xt.getParameters(R,j.state,Mt,Z,tt),Ot=xt.getProgramCacheKey(kt),Gt=nt.programs;nt.environment=R.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(R.isMeshStandardMaterial?q:T).get(R.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&R.envMap===null?Z.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",Jt),Gt=new Map,nt.programs=Gt);let Yt=Gt.get(Ot);if(Yt!==void 0){if(nt.currentProgram===Yt&&nt.lightsStateVersion===Nt)return cr(R,kt),Yt}else kt.uniforms=xt.getUniforms(R),R.onBeforeCompile(kt,b),Yt=xt.acquireProgram(kt,Ot),Gt.set(Ot,Yt),nt.uniforms=kt.uniforms;let Ht=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=rt.uniform),cr(R,kt),nt.needsLights=Ro(R),nt.lightsStateVersion=Nt,nt.needsLights&&(Ht.ambientLightColor.value=j.state.ambient,Ht.lightProbe.value=j.state.probe,Ht.directionalLights.value=j.state.directional,Ht.directionalLightShadows.value=j.state.directionalShadow,Ht.spotLights.value=j.state.spot,Ht.spotLightShadows.value=j.state.spotShadow,Ht.rectAreaLights.value=j.state.rectArea,Ht.ltc_1.value=j.state.rectAreaLTC1,Ht.ltc_2.value=j.state.rectAreaLTC2,Ht.pointLights.value=j.state.point,Ht.pointLightShadows.value=j.state.pointShadow,Ht.hemisphereLights.value=j.state.hemi,Ht.directionalShadowMap.value=j.state.directionalShadowMap,Ht.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ht.spotShadowMap.value=j.state.spotShadowMap,Ht.spotLightMatrix.value=j.state.spotLightMatrix,Ht.spotLightMap.value=j.state.spotLightMap,Ht.pointShadowMap.value=j.state.pointShadowMap,Ht.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Yt,nt.uniformsList=null,Yt}function lr(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=ps.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function cr(R,Z){let tt=zt.get(R);tt.outputColorSpace=Z.outputColorSpace,tt.batching=Z.batching,tt.batchingColor=Z.batchingColor,tt.instancing=Z.instancing,tt.instancingColor=Z.instancingColor,tt.instancingMorph=Z.instancingMorph,tt.skinning=Z.skinning,tt.morphTargets=Z.morphTargets,tt.morphNormals=Z.morphNormals,tt.morphColors=Z.morphColors,tt.morphTargetsCount=Z.morphTargetsCount,tt.numClippingPlanes=Z.numClippingPlanes,tt.numIntersection=Z.numClipIntersection,tt.vertexAlphas=Z.vertexAlphas,tt.vertexTangents=Z.vertexTangents,tt.toneMapping=Z.toneMapping}function Ao(R,Z,tt,nt,j){Z.isScene!==!0&&(Z=Ut),L.resetTextureUnits();let Mt=Z.fog,Nt=nt.isMeshStandardMaterial?Z.environment:null,kt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:_i,Ot=(nt.isMeshStandardMaterial?q:T).get(nt.envMap||Nt),Gt=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Yt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ht=!!tt.morphAttributes.position,le=!!tt.morphAttributes.normal,ce=!!tt.morphAttributes.color,xe=fi;nt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(xe=b.toneMapping);let ie=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,oe=ie!==void 0?ie.length:0,Xt=zt.get(nt),Te=d.state.lights;if(X===!0&&(at===!0||R!==V)){let At=R===V&&nt.id===U;rt.setState(nt,R,At)}let re=!1;nt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Te.state.version||Xt.outputColorSpace!==kt||j.isBatchedMesh&&Xt.batching===!1||!j.isBatchedMesh&&Xt.batching===!0||j.isBatchedMesh&&Xt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xt.instancing===!1||!j.isInstancedMesh&&Xt.instancing===!0||j.isSkinnedMesh&&Xt.skinning===!1||!j.isSkinnedMesh&&Xt.skinning===!0||j.isInstancedMesh&&Xt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xt.instancingMorph===!1&&j.morphTexture!==null||Xt.envMap!==Ot||nt.fog===!0&&Xt.fog!==Mt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==Gt||Xt.vertexTangents!==Yt||Xt.morphTargets!==Ht||Xt.morphNormals!==le||Xt.morphColors!==ce||Xt.toneMapping!==xe||Xt.morphTargetsCount!==oe)&&(re=!0):(re=!0,Xt.__version=nt.version);let Ze=Xt.currentProgram;re===!0&&(Ze=Xi(nt,Z,j));let P=!1,H=!1,z=!1,K=Ze.getUniforms(),ut=Xt.uniforms;if(It.useProgram(Ze.program)&&(P=!0,H=!0,z=!0),nt.id!==U&&(U=nt.id,H=!0),P||V!==R){Wt.reverseDepthBuffer?(ft.copy(R.projectionMatrix),jd(ft),$d(ft),K.setValue(G,"projectionMatrix",ft)):K.setValue(G,"projectionMatrix",R.projectionMatrix),K.setValue(G,"viewMatrix",R.matrixWorldInverse);let At=K.map.cameraPosition;At!==void 0&&At.setValue(G,Et.setFromMatrixPosition(R.matrixWorld)),Wt.logarithmicDepthBuffer&&K.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&K.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,H=!0,z=!0)}if(j.isSkinnedMesh){K.setOptional(G,j,"bindMatrix"),K.setOptional(G,j,"bindMatrixInverse");let At=j.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),K.setValue(G,"boneTexture",At.boneTexture,L))}j.isBatchedMesh&&(K.setOptional(G,j,"batchingTexture"),K.setValue(G,"batchingTexture",j._matricesTexture,L),K.setOptional(G,j,"batchingIdTexture"),K.setValue(G,"batchingIdTexture",j._indirectTexture,L),K.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&K.setValue(G,"batchingColorTexture",j._colorsTexture,L));let Ft=tt.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&Pt.update(j,tt,Ze),(H||Xt.receiveShadow!==j.receiveShadow)&&(Xt.receiveShadow=j.receiveShadow,K.setValue(G,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ut.envMap.value=Ot,ut.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&Z.environment!==null&&(ut.envMapIntensity.value=Z.environmentIntensity),H&&(K.setValue(G,"toneMappingExposure",b.toneMappingExposure),Xt.needsLights&&Co(ut,z),Mt&&nt.fog===!0&&ht.refreshFogUniforms(ut,Mt),ht.refreshMaterialUniforms(ut,nt,B,x,d.state.transmissionRenderTarget[R.id]),ps.upload(G,lr(Xt),ut,L)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ps.upload(G,lr(Xt),ut,L),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&K.setValue(G,"center",j.center),K.setValue(G,"modelViewMatrix",j.modelViewMatrix),K.setValue(G,"normalMatrix",j.normalMatrix),K.setValue(G,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let At=nt.uniformsGroups;for(let Vt=0,jt=At.length;Vt<jt;Vt++){let we=At[Vt];k.update(we,Ze),k.bind(we,Ze)}}return Ze}function Co(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function Ro(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,Z,tt){zt.get(R.texture).__webglTexture=Z,zt.get(R.depthTexture).__webglTexture=tt;let nt=zt.get(R);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Z){let tt=zt.get(R);tt.__webglFramebuffer=Z,tt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,tt=0){E=R,C=Z,S=tt;let nt=!0,j=null,Mt=!1,Nt=!1;if(R){let Ot=zt.get(R);if(Ot.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(G.FRAMEBUFFER,null),nt=!1;else if(Ot.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Ot.__hasExternalTextures)L.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ht=R.depthTexture;if(Ot.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(R.width!==Ht.image.width||R.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Nt=!0);let Yt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[Z])?j=Yt[Z][tt]:j=Yt[Z],Mt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?j=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[tt]:j=Yt,v.copy(R.viewport),h.copy(R.scissor),I=R.scissorTest}else v.copy(W).multiplyScalar(B).floor(),h.copy(Y).multiplyScalar(B).floor(),I=it;if(It.bindFramebuffer(G.FRAMEBUFFER,j)&&nt&&It.drawBuffers(R,j),It.viewport(v),It.scissor(h),It.setScissorTest(I),Mt){let Ot=zt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,tt)}else if(Nt){let Ot=zt.get(R.texture),Gt=Z||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.__webglTexture,tt||0,Gt)}U=-1},this.readRenderTargetPixels=function(R,Z,tt,nt,j,Mt,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){It.bindFramebuffer(G.FRAMEBUFFER,kt);try{let Ot=R.texture,Gt=Ot.format,Yt=Ot.type;if(!Wt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-nt&&tt>=0&&tt<=R.height-j&&G.readPixels(Z,tt,nt,j,Lt.convert(Gt),Lt.convert(Yt),Mt)}finally{let Ot=E!==null?zt.get(E).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,Z,tt,nt,j,Mt,Nt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){let Ot=R.texture,Gt=Ot.format,Yt=Ot.type;if(!Wt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=R.width-nt&&tt>=0&&tt<=R.height-j){It.bindFramebuffer(G.FRAMEBUFFER,kt);let Ht=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),G.readPixels(Z,tt,nt,j,Lt.convert(Gt),Lt.convert(Yt),0);let le=E!==null?zt.get(E).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,le);let ce=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zd(G,ce,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ht),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.deleteBuffer(Ht),G.deleteSync(ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Z=null,tt=0){R.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1]);let nt=Math.pow(2,-tt),j=Math.floor(R.image.width*nt),Mt=Math.floor(R.image.height*nt),Nt=Z!==null?Z.x:0,kt=Z!==null?Z.y:0;L.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Nt,kt,j,Mt),It.unbindTexture()},this.copyTextureToTexture=function(R,Z,tt=null,nt=null,j=0){R.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,R=arguments[1],Z=arguments[2],j=arguments[3]||0,tt=null);let Mt,Nt,kt,Ot,Gt,Yt;tt!==null?(Mt=tt.max.x-tt.min.x,Nt=tt.max.y-tt.min.y,kt=tt.min.x,Ot=tt.min.y):(Mt=R.image.width,Nt=R.image.height,kt=0,Ot=0),nt!==null?(Gt=nt.x,Yt=nt.y):(Gt=0,Yt=0);let Ht=Lt.convert(Z.format),le=Lt.convert(Z.type);L.setTexture2D(Z,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let ce=G.getParameter(G.UNPACK_ROW_LENGTH),xe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ie=G.getParameter(G.UNPACK_SKIP_PIXELS),oe=G.getParameter(G.UNPACK_SKIP_ROWS),Xt=G.getParameter(G.UNPACK_SKIP_IMAGES),Te=R.isCompressedTexture?R.mipmaps[j]:R.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Te.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Te.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,kt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ot),R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,Gt,Yt,Mt,Nt,Ht,le,Te.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,Gt,Yt,Te.width,Te.height,Ht,Te.data):G.texSubImage2D(G.TEXTURE_2D,j,Gt,Yt,Mt,Nt,Ht,le,Te),G.pixelStorei(G.UNPACK_ROW_LENGTH,ce),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),G.pixelStorei(G.UNPACK_SKIP_ROWS,oe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Xt),j===0&&Z.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,tt=null,nt=null,j=0){R.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,nt=arguments[1]||null,R=arguments[2],Z=arguments[3],j=arguments[4]||0);let Mt,Nt,kt,Ot,Gt,Yt,Ht,le,ce,xe=R.isCompressedTexture?R.mipmaps[j]:R.image;tt!==null?(Mt=tt.max.x-tt.min.x,Nt=tt.max.y-tt.min.y,kt=tt.max.z-tt.min.z,Ot=tt.min.x,Gt=tt.min.y,Yt=tt.min.z):(Mt=xe.width,Nt=xe.height,kt=xe.depth,Ot=0,Gt=0,Yt=0),nt!==null?(Ht=nt.x,le=nt.y,ce=nt.z):(Ht=0,le=0,ce=0);let ie=Lt.convert(Z.format),oe=Lt.convert(Z.type),Xt;if(Z.isData3DTexture)L.setTexture3D(Z,0),Xt=G.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)L.setTexture2DArray(Z,0),Xt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let Te=G.getParameter(G.UNPACK_ROW_LENGTH),re=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ze=G.getParameter(G.UNPACK_SKIP_PIXELS),P=G.getParameter(G.UNPACK_SKIP_ROWS),H=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,xe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ot),G.pixelStorei(G.UNPACK_SKIP_ROWS,Gt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Yt),R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Xt,j,Ht,le,ce,Mt,Nt,kt,ie,oe,xe.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(Xt,j,Ht,le,ce,Mt,Nt,kt,ie,xe.data):G.texSubImage3D(Xt,j,Ht,le,ce,Mt,Nt,kt,ie,oe,xe),G.pixelStorei(G.UNPACK_ROW_LENGTH,Te),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,re),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),G.pixelStorei(G.UNPACK_SKIP_ROWS,P),G.pixelStorei(G.UNPACK_SKIP_IMAGES,H),j===0&&Z.generateMipmaps&&G.generateMipmap(Xt),It.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),It.unbindTexture()},this.resetState=function(){C=0,S=0,E=null,It.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Xl?"display-p3":"srgb",e.unpackColorSpace=ue.workingColorSpace===bo?"display-p3":"srgb"}};var Ss=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Bi=class extends en{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function q0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends Ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,o=2*e-i;break;case Fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=t,l=2*i-e;break;case Fc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,m=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*m,this._offsetNext=a*m}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,m=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,_=this._weightNext,f=(i-e)/(s-e),y=f*f,d=y*f,p=-u*d+2*u*y-u*f,w=(1+u)*d+(-1.5-2*u)*y+(-.5+u)*f+1,b=(-1-_)*d+(1.5+_)*y+.5*f,M=_*d-_*y;for(let C=0;C!==o;++C)r[C]=p*a[m+C]+w*a[c+C]+b*a[l+C]+M*a[g+C];return r}},Cl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,m=(i-e)/(s-e),g=1-m;for(let u=0;u!==o;++u)r[u]=a[c+u]*g+a[l+u]*m;return r}},Rl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&q0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],m=t[o+1];if(c!==m&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*i,u=g-i,_=g+i;for(let f=0;f!==i;++f){let y=e[g+f];if(y!==e[u+f]||y!==e[_+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*i,u=a*i;for(let _=0;_!==i;++_)e[u+_]=e[g+_]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=hl;var zi=class extends Sn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Jr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends Sn{};Pl.prototype.ValueTypeName="color";var Il=class extends Sn{};Il.prototype.ValueTypeName="number";var Ll=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let m=c+o;c!==m;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},po=class extends Sn{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Sn{constructor(t,e,i){super(t,e,i)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Jr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Sn{};Dl.prototype.ValueTypeName="vector";var Ul=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(m){o++,r===!1&&s.onStart!==void 0&&s.onStart(m,a,o),r=!0},this.itemEnd=function(m){a++,s.onProgress!==void 0&&s.onProgress(m,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return l?l(m):m},this.setURLModifier=function(m){return l=m,this},this.addHandler=function(m,g){return c.push(m,g),this},this.removeHandler=function(m){let g=c.indexOf(m);return g!==-1&&c.splice(g,2),this},this.getHandler=function(m){for(let g=0,u=c.length;g<u;g+=2){let _=c[g],f=c[g+1];if(_.global&&(_.lastIndex=0),_.test(m))return f}return null}}},Y0=new Ul,Nl=class{constructor(t){this.manager=t!==void 0?t:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},mo=class extends nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wa=new ve,Ah=new J,Ch=new J,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rh=new ve,qs=new J,Sa=new J,Fl=class extends go{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),i.position.copy(qs),Sa.copy(i.position),Sa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Sa),i.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),Rh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}},_o=class extends nr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ol=class extends go{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Ol}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zl="\\[\\]\\.:\\/",Z0=new RegExp("["+Zl+"]","g"),jl="[^"+Zl+"]",j0="[^"+Zl.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",jl),K0=/(WCOD+)?/.source.replace("WCOD",j0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),t_=new RegExp("^"+$0+K0+J0+Q0+"$"),e_=["material","materials","bones","map"],kl=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=t_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===c){c=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=kl;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var ir=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yo=class extends jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function eu(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,a=0,o=new WeakMap;function l(m,g){let u=Math.min(1.35,devicePixelRatio||1,1024/Math.max(m,g));e=n.width=Math.max(1,Math.round(u*m)),i=n.height=Math.max(1,Math.round(u*g)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function c(m,g){a||(a=requestAnimationFrame(()=>{if(a=0,!s)return;let u=s.data;u.fill(0),r.fill(1/0),m.updateMatrixWorld(!0),g.updateMatrixWorld(!0);let _=new ve().multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);m.traverse(f=>{if(!f.isMesh||!f.userData.zone)return;let y=f.geometry,d=f.material,p=y.attributes.position.array,w=y.index.array,b=y.attributes.color?.array,M=y.attributes.uv?.array,C=new ve().multiplyMatrices(_,f.matrixWorld).elements,S=new Float32Array(p.length),E;if(M&&d.map){let v=d.map.image;o.has(v)||o.set(v,v.getContext("2d").getImageData(0,0,v.width,v.height)),E=o.get(v)}let U=d.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),V=d.userData.flux;for(let v=0;v<p.length;v+=3){let h=p[v],I=p[v+1],F=p[v+2];S[v]=(C[0]*h+C[4]*I+C[8]*F+C[12]+1)*e*.5,S[v+1]=(1-C[1]*h-C[5]*I-C[9]*F-C[13])*i*.5,S[v+2]=(C[2]*h+C[6]*I+C[10]*F+C[14])*g.far*i*g.zoom/(2*(g.top-g.bottom))}for(let v=0;v<w.length;v+=3){let h=3*w[v],I=3*w[v+1],F=3*w[v+2],D=S[h],A=S[h+1],x=S[h+2],B=S[I]-D,N=S[I+1]-A,O=S[I+2]-x,W=S[F]-D,Y=S[F+1]-A,it=S[F+2]-x,lt=B*Y-N*W;if(lt>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(D,S[I],S[F])-.5)),at=Math.min(e-1,Math.floor(Math.max(D,S[I],S[F])-.5)),ft=Math.max(0,Math.ceil(Math.min(A,S[I+1],S[F+1])-.5)),Tt=Math.min(i-1,Math.floor(Math.max(A,S[I+1],S[F+1])-.5));if(X>at||ft>Tt)continue;let Et=N*it-O*Y,yt=O*W-B*it,Ut=Math.sqrt(Et*Et+yt*yt+lt*lt),Ct=Math.max(0,(-.42*Et-.67*yt-.6*lt)/Ut),Rt=V?V*(.65-.35*lt/Ut):.63+.49*Ct,G=U[0]*Rt,se=U[1]*Rt,Bt=U[2]*Rt;for(let Wt=ft;Wt<=Tt;Wt++)for(let It=X;It<=at;It++){let Zt=It+.5-D,zt=Wt+.5-A,L=(Zt*Y-zt*W)/lt,T=(zt*B-Zt*N)/lt,q=1-L-T;if(L<-1e-5||T<-1e-5||q<-1e-5)continue;let st=Wt*e+It,et=x+O*L+it*T;if(et>=r[st])continue;r[st]=et;let Q=4*st;if(b)for(let xt=0;xt<3;xt++)u[Q+xt]=255*Math.sqrt(Math.max(0,Rt*(q*b[h+xt]+L*b[I+xt]+T*b[F+xt])));else if(E){let xt=2*w[v],ht=2*w[v+1],ct=2*w[v+2],vt=Math.min(E.width-1,Math.max(0,Math.floor(E.width*(M[xt]*q+M[ht]*L+M[ct]*T)))),dt=4*(Math.min(E.height-1,Math.max(0,Math.floor(E.height*(1-M[xt+1]*q-M[ht+1]*L-M[ct+1]*T))))*E.width+vt);for(let mt=0;mt<3;mt++)u[Q+mt]=Rt*E.data[dt+mt]}else u[Q]=G,u[Q+1]=se,u[Q+2]=Bt;u[Q+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function n_(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),a=r*r,o=0;for(let c=0;c<=48;c++)for(let m=0;m<=48;m++){let g=(c/48-.5)*t.h,u=(m/48-.5)*t.w,_=n.kit===2?1/(1+(.25*u*u+(g+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(g+t.h/2)**2:u*u+g*g)/1600):0;if(t.route.runs)_=globalThis.Wind.flux(t.route,u,g,a);else for(let f=1;f<t.route.points.length;f++){let[y,d,p,w]=t.route.points[f],b=t.route.points[f-1],M=Math.hypot(y-b[0],d-b[1],p-b[2]),C=2*t.rt*Math.sin((Math.PI*2*m/48-1.5*Math.PI-w)*.5),S=9+n.tape*.5+p-c/48*t.h,E=a+C*C+S*S;_+=M/(E*Math.sqrt(E))}o=Math.max(o,_),s[m+49*c]=_}let l=.61/Math.max(1e-5,o);return(c,m,g)=>{let u=t.tube?Math.atan2(c,-m)/(2*Math.PI)+.5:c/t.w+.5,_=t.tube?(g-t.zi)/t.h:m/t.h+.5,f=Math.min(48-1e-5,Math.max(0,u*48)),y=Math.min(48-1e-5,Math.max(0,_*48)),d=f|0,p=y|0,w=49*p+d;return f-=d,y-=p,(.39+l*((1-y)*((1-f)*s[w]+f*s[w+1])+y*((1-f)*s[w+49]+f*s[w+49+1])))*n.exposure}}function nu(n,t,e,i,s){let r=n.v,a=new Float32Array(r.length),o=s?n_(t,e):null;for(let l=0;l<r.length;l+=3){let c=r[l],m=r[l+1],g=r[l+2],u=e.tube?Math.hypot(c,m)-e.ri:g-e.D,_=n.ink?.[l]||0,f=n.ink?.[l+1]||0,y=n.ink?.[l+2]||0;if(s){let d=Math.max(.2,u-.1*(_+f+y)),p=t.colour?2.16:1.55,w=o(c,m,g)*Math.exp(-p*(d-1)-.132*(_+f+y)),b=Math.max(.003,w);a[l]=.005+b*(.35+.82*i.r)*Math.exp(-.3*_-.052*f-.028*y),a[l+1]=.004+b*(.3+.74*i.g)*Math.exp(-.045*_-.55*f-.045*y),a[l+2]=.003+b*(.23+.664*i.b)*Math.exp(-.035*_-.053*f-1.045*y)}else{let d=.74+.18*Math.max(0,Math.min(1,(t.hi-u)/(t.hi-t.lo)));a[l]=d*i.r*Math.exp(-.06*_),a[l+1]=d*i.g*Math.exp(-.06*f),a[l+2]=d*i.b*Math.exp(-.06*y)}}if(s&&t.scatter>0){let l=new Float32Array(a.length),c=new Uint16Array(a.length/3),m=n.t;for(let g=0;g<2;g++){l.fill(0),c.fill(0);for(let u=0;u<m.length;u+=3){let _=m[u],f=m[u+1],y=m[u+2];if(!(!e.tube&&(r[3*_+2]<=e.D+.01||r[3*f+2]<=e.D+.01||r[3*y+2]<=e.D+.01))){c[_]+=2,c[f]+=2,c[y]+=2;for(let d=0;d<3;d++){let p=3*_+d,w=3*f+d,b=3*y+d;l[p]+=a[w]+a[b],l[w]+=a[p]+a[b],l[b]+=a[p]+a[w]}}}for(let u=0;u<a.length;u++)c[u/3|0]&&(a[u]+=t.scatter*(l[u]/c[u/3|0]-a[u]))}}return a}var iu={type:"change"},Kl={type:"start"},ru={type:"end"},wo=new tr,su=new vn,i_=Math.cos(70*Xh.DEG2RAD),Ie=new J,$e=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$l=1e-6,So=class extends yo{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.enabled=!0,this.target=new J,this.cursor=new J,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new J,this._lastQuaternion=new wn,this._lastTargetPosition=new J,this._quat=new wn().setFromUnitVectors(t.up,new J(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ir,this._sphericalDelta=new ir,this._scale=1,this._panOffset=new J,this._rotateStart=new Kt,this._rotateEnd=new Kt,this._rotateDelta=new Kt,this._panStart=new Kt,this._panEnd=new Kt,this._panDelta=new Kt,this._dollyStart=new Kt,this._dollyEnd=new Kt,this._dollyDelta=new Kt,this._dollyDirection=new J,this._mouse=new Kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=r_.bind(this),this._onPointerDown=s_.bind(this),this._onPointerUp=o_.bind(this),this._onContextMenu=f_.bind(this),this._onMouseWheel=c_.bind(this),this._onKeyDown=h_.bind(this),this._onTouchStart=u_.bind(this),this._onTouchMove=d_.bind(this),this._onMouseDown=a_.bind(this),this._onMouseMove=l_.bind(this),this._interceptControlDown=p_.bind(this),this._interceptControlUp=m_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(iu),this.update(),this.state=ge.NONE}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$e:i>Math.PI&&(i-=$e),s<-Math.PI?s+=$e:s>Math.PI&&(s-=$e),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ie.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new J(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new J(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(wo.origin.copy(this.object.position),wo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wo.direction))<i_?this.object.lookAt(this.target):(su.setFromNormalAndCoplanarPoint(this.object.up,this.target),wo.intersectPlane(su,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$l||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$l||this._lastTargetPosition.distanceToSquared(this.target)>$l?(this.dispatchEvent(iu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function s_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function r_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function o_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ru),this.state=ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function a_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case Vi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case Vi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Kl)}function l_(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function c_(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(Kl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ru))}function h_(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function u_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(Kl)}function d_(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function f_(n){this.enabled!==!1&&n.preventDefault()}function p_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function m_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var To=class extends Ss{constructor(){super();let t=new ki;t.deleteAttribute("uv");let e=new gi({side:ze}),i=new gi,s=new _o(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new me(t,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new me(t,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new me(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new me(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let m=new me(t,i);m.position.set(2.291,-.756,-2.621),m.rotation.set(0,-.286,0),m.scale.set(1.546,1.552,1.496),this.add(m);let g=new me(t,i);g.position.set(-2.193,-.369,-5.547),g.rotation.set(0,.516,0),g.scale.set(3.875,3.487,2.986),this.add(g);let u=new me(t,Cs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let _=new me(t,Cs(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let f=new me(t,Cs(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let y=new me(t,Cs(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let d=new me(t,Cs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new me(t,Cs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Cs(n){let t=new mi;return t.color.setScalar(n),t}var{sin:cn,cos:Jl,abs:ou}=Math,g_=0,rr=new Float32Array(65536),Ql=1124;for(let n=0;n<65536;n++)Ql=Math.imul(Ql,1664525)+1013904223>>>0,rr[n]=Ql/2147483648-1;function Se(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(rr[s&65535]*(1-n)+rr[s+1&65535]*n)*(1-t)+(rr[s+257&65535]*(1-n)+rr[s+258&65535]*n)*t}var tc=n=>Math.max(0,Math.min(n,1));function au(n,t){return Se(n*.065,t*.065)+.47*Se(.16*n,.16*t)+.21*Se(n*.36,t*.36)+.1*Se(n*.86,t*.86)+.05*Se(n*1.65,t*1.65)+.03*Se(n*4.9,t*4.9)}function lu(n,t){let e=t+1.39*Se(n/61,t/13)+.52*Se(n/24,t/8)+.22*Se(n/9.6,t/5),i=e+.09*Se(n/6,e/2)+.55*cn(n/26+t*.32),s=Se(n*.039,i*.74),r=Se(n*.12,i*4.8),a=Se(n*.31,i*9.5),o=((n+189.8)%104-47)/24,l=(e-6.7+1.4*cn(n*.025))/2.7,c=o*o+l*l,m=.8*Math.exp(-c)*cn(l*2),g=i*3.47+m*4.6+.43*s+1.7*Se(n*.015,i*.28),u=tc(cn(g)*.5+.5),_=Math.max(0,Se(n*.2,i*6.48)-.32);return .99+.24*Se(n/50,e*.28)+.12*s+.115*r+.065*a+.044*cn(g*4.74)-.19*u**6+.1*cn(g)-.44*_-.17*Math.exp(-c*3)+.09*cn(9*c)*Math.exp(-c)}function cu(n,t,e,i,s){let r=e*.034+i*.021,a=.86+.19*cn(r*1.92)+.14*cn(r*4.32+1.3)+.25*Math.pow(Math.max(0,Jl(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,cn(r*3.25)),8),o=.85+.26*Jl(2*s+.2)+.27*Math.pow(Math.max(0,Jl(4*s-2)),6);return .04+(.076*Se(n*.013,t*9)+.052*Se(n*.19,t*13)+.025*Se(n*.31,t*6))+(g_===1?.37*a+.63*o:a)}function hu(n,t,e){let i=n+.26*t,s=t-.27*n,r=au(i*.38+12,s*.38+5),a=au(i,s)*.62+r*.78,o=ou(cn((i+.83*s)*.105+a+Se(n*.027,t*.024+5))),l=ou(cn((i-.56*s)*.144+a*1.6-.41)),c=tc(.65+.6*Se(i*.04,s*.053)),m=(.27*Math.exp(-o*9)+.42*Math.exp(-o*37)+.19*Math.exp(-l*25))*c,g=tc(.58+.47*Se(i*.026,s*.031+62))*Math.exp(-o*4);return e===0?1+.047*r+.055*a-m-.13*g:1+.16*r+.16*a+4.4*m+.7*g}var Eo=n=>n.shape!==2&&n.vertical;var or=(...n)=>new J(...n),__=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function uu(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new fo({canvas:e,context:s,...i}):eu(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let a=new Ss,o=new Ms(-1,1,1,-1,.1,9e3),l=new ui,c=new So(o,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,a.add(l),s){let h=new ws(r),I=new To;a.environment=h.fromScene(I,.03).texture,a.environmentIntensity=.46,I.dispose(),h.dispose()}a.add(new mo(16776437,13754592,.91));for(let[h,I,F]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let D=new xo(F,I);D.position.set(...h),a.add(D)}function m(){let h=document.createElement("canvas");h.width=h.height=256;let I=h.getContext("2d"),F=I.createRadialGradient(128,128,0,128,128,128);for(let[A,x]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])F.addColorStop(A,"rgba(22,39,42,"+x+")");I.fillStyle=F,I.fillRect(0,0,256,256);let D=new me(new bs(1,1),new mi({transparent:!0,map:new Bi(h),depthWrite:!1,opacity:.77}));return a.add(D),D.rotation.x=-Math.PI*.5,D}let g=m(),u=0,_,f,y,d,p=null,w="",b=null;function M(){r.render(a,o)}c.addEventListener("change",M);function C(){let h=[_.style,_.marble,f.w,f.h,f.round,Je(_)[0]].join();if(w===h)return p;p?.dispose(),w=h;let I=document.createElement("canvas"),F=I.width=640,D=I.height=640,A=I.getContext("2d"),x=A.createImageData(F,D),B=new ee(Je(_)[0]).convertLinearToSRGB().toArray();for(let N=0;N<D;N++)for(let O=0;O<F;O++){let W=4*(O+N*F),Y=f.A*(O/F*2-1),it=f.B*(1-N/D*2),lt=Y,X=it;f.round?(lt=Math.atan2(it,Y)*f.A,X=f.A-Math.hypot(Y,it)):f.A-Math.abs(Y)<f.B-Math.abs(it)?(lt=it,X=f.A-Math.abs(Y)):X=f.B-Math.abs(it);let at=_.style===3?lu(lt,X):_.style===4?cu(lt,X,Y,it,0):hu(Y,it,_.marble);for(let ft=0;ft<3;ft++)x.data[W+ft]=255*B[ft]*at;x.data[W+3]=255}return A.putImageData(x,0,0),p=new Bi(I),p.colorSpace=an,p.anisotropy=4,p}function S(h,I,F,D={}){let A=new Jn,x=h.v,B=Je(_);A.setAttribute("position",new Ue(x,3)),A.setIndex(new Ue(h.t,1)),A.computeVertexNormals();let N;if(I==="picture"){let W=y&&u!==8,Y=nu(h,_,f,new ee(_.colour?"#fffdf9":B[3]),W);A.setAttribute("color",new Ue(Y,3)),N=new gi({vertexColors:!0,color:W?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:W?.1:.22}),N.userData.flux=W?.15+.085*_.dimmer:0,N.customProgramCacheKey=()=>String(N.userData.flux),W&&(N.onBeforeCompile=it=>{it.fragmentShader=it.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(_.dimmer||10)).toFixed(3)};`)})}else{let W=!f.tea&&_.style>=3&&h.idx===0&&!_.monoView,Y={color:B[h.idx]||8556690,flatShading:I!=="picture",roughness:W&&_.style===4?.36:.57,metalness:W&&_.style===4?.52:.075,...D};if(W){let it=new Float32Array(x.length/3*2);for(let lt=0,X=0;lt<x.length;lt+=3,X+=2)it[X]=.5+.5*x[lt]/f.A,it[X+1]=.5+.5*(I==="foot"&&!f.tube?x[lt+2]-22:x[lt+1])/f.B;A.setAttribute("uv",new Ue(it,2)),Y.map=C(),Y.color=16777215}N=new gi(Y)}let O=new me(A,N);return O.userData={zone:I,name:F},l.add(O),O}function E(h){for(let I of[...l.children])(!h||h(I))&&(l.remove(I),I.geometry.dispose(),I.material.dispose())}function U(h,I,F,D,A,x=!0){_=h,f=Me(_),y=D,u=F,d=I,E(),l.rotation.x=f.tube||u===8&&!Eo(_)?-Math.PI/2:0,a.environmentIntensity=u===7&&!y||u===8?.19:.46;let B=[null,null,null,["rear","foot","light"],f.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][u];f.tea&&u===4&&(B=["foot"]);for(let O of I.parts)if(!(O.zone==="locks"||B&&!B.includes(O.zone)))for(let W of O.pieces)S(W,O.zone,O.name);if((!B||B.includes("picture"))&&S(Mr(_,A,!0).mono,"picture","Lithophane"),u===8&&Eo(_))for(let O of I.ribs||[])S(O,"rib",O.name,{color:14982472,metalness:.1});for(let O of I.refs){let W=O.name==="LED tape";if(O.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(u)&&S(O,"guide",O.name,{color:O.c,emissive:O.c,emissiveIntensity:.31});continue}(u===6||u===3||u===4||O.name==="LED tea light"&&u!==7&&u!==8)&&S(O,W?"strip":"kit",O.name,O.name==="LED tea light"?{color:15985366,...y?{emissive:16756294,emissiveIntensity:.035*_.dimmer}:{}}:{color:O.c,...W&&y?{emissive:16756294,emissiveIntensity:.054*_.dimmer}:{}})}if(u===6)for(let O of l.children){let W=O.userData.zone;f.tube?(O.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[W],W==="diffuser"&&(O.position.x=f.A*2.35),W==="picture"&&(O.position.x=f.A*4.64)):(O.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[W],W==="foot"&&(O.position.y=-38))}let N=new Kn().setFromObject(l,!0);b={center:N.getCenter(or()),size:N.getSize(or())},g.visible=u===9||u===8||u===0||u===1||u===2||u===5,g.position.set(b.center.x,N.min.y-.4,b.center.z),g.scale.set(b.size.x*1.72,b.size.z*1.94,1),x?v():M()}function V(){let h=t.clientWidth,I=t.clientHeight;if(!h||!I||(r.setSize(h,I,!1),!b))return;let{size:F}=b,D=o.position.clone().sub(c.target).normalize(),A=or().crossVectors(o.up,D).normalize(),x=or().crossVectors(D,A);function B(O){return Math.abs(O.x)*F.x+Math.abs(O.y)*F.y+Math.abs(O.z)*F.z}let N=Math.max(B(x)/(.86*I),B(A)/(.86*h))*I/2;o.left=-N*h/I,o.right=N*h/I,o.top=N,o.bottom=-N,o.updateProjectionMatrix(),M()}function v(){if(!b)return;o.zoom=1;let h=u===9?f.tube?[.48,.29,1]:[.42,.39,1]:u===8?Eo(_)?[1,.58,.9]:[.6,1,.84]:f.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][u]:__[u];c.target.copy(b.center),o.position.copy(b.center).addScaledVector(or(...h).normalize(),1200),c.update(),V()}new ResizeObserver(V).observe(t),n("home").onclick=v;for(let[h,I]of[["plus",1.22],["minus",1/1.22]])n(h).onclick=()=>{o.zoom=Math.max(.42,Math.min(9,o.zoom*I)),o.updateProjectionMatrix(),M()};return{show:U,home:v}}function du(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),a=i.height=Math.round(t*s),o=i.getContext("2d",{willReadFrequently:!0});if(e){let f=Math.max(r/e.width,a/e.height);o.drawImage(e,(r-f*e.width)/2,(a-f*e.height)/2,f*e.width,f*e.height);let y=o.getImageData(0,0,r,a),d=y.data;for(let p=0;p<d.length;p+=4){let w=d[p]*.21+d[p+1]*.72+d[p+2]*.07;d[p]=d[p+1]=d[p+2]=w}o.putImageData(y,0,0)}else{let d=function(D,A,x,B,N,O=1){o.strokeStyle=N,o.lineWidth=O,o.beginPath(),o.moveTo(D,A),o.lineTo(x,B),o.stroke()},p=function(D,A){o.fillStyle=A,o.beginPath();for(let x of D)o.lineTo(...x);o.closePath(),o.fill()},w=function(D,A,x,B){o.fillStyle=B,o.beginPath(),o.arc(D,A,x,0,Math.PI*2),o.fill()},v=function(D,A,x,B){let N=[[D,A-x]];for(let O of[-1,1]){let W=[];for(let Y=0;Y<16;Y++){let it=(Y+1)/17;W.push([D+x*O*(.015+.108*it)*(.6+.65*y()),A-x*(1-it)],[D+x*O*(.009+.046*it),A-x*(1-it+.022)])}O>0&&W.reverse(),N.push(...W)}p(N,B),d(D,A-x*.47,D,A+1,B,Math.max(1,x*.019))},h=function(D,A,x,B){let N=D.map(([W,Y])=>[W*r,Y*a]),O=[];for(let W=1;W<N.length;W++){let[Y,it]=N[W-1],[lt,X]=N[W];for(let at=Y;at<lt;at+=1.75){let ft=(at-Y)/(lt-Y),Tt=it+(X-it)*ft+a*(.003*Math.sin(.06*at)+.0025*Math.cos(.102*at)+.0035*(y()-.5)+.0045*Math.sin(.031*at))*Math.sin(Math.PI*ft);O.push([at,Tt])}}if(p([...O,[r+2,M],[-2,M]],b(A)),x)for(let[W,Y]of O){let it=Math.sin(W*.025)*.018+.019,lt=(it+y()*.026)*a,X=lt*(.55+.6*Math.sin(W*.033));Y<M-.13*a&&p([[W-1,Y],[W+2,Y],[W+X,Y+lt]],"rgba(255,255,255,"+(.4*y()+.16)+")")}if(B)for(let[W,Y]of O)y()<.7&&v(W,Y+5,B*a*(.17+.83*y()**2),b(A))};var c=d,m=p,g=w,u=v,_=h;let f=18042,y=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,b=D=>"rgb("+D+","+D+","+D+")",M=.673*a,C=r*.634,S=.3*a,E=.184*Math.min(r,a),U=o.createLinearGradient(0,0,0,M);for(let[D,A]of[[0,131],[.32,213],[.74,251],[1,185]])U.addColorStop(D,b(A));o.fillStyle=U,o.fillRect(0,0,r,a);let V=o.createRadialGradient(C,S,E*.92,C,S,2.1*E);V.addColorStop(0,"#fff7"),V.addColorStop(1,"#fff0"),o.fillStyle=V,o.fillRect(0,0,r,a),w(C,S,E,"white");for(let D=0;D<96;D++){let A=y()*r,x=y()*.22*a;w(A,x,.4+y()*1.6,"#ffffffaa")}for(let D=0;D<16;D++){let A=y()*r-.1*r,x=(.06+.34*y())*a,B=r*(.06+y()*.36);p([[A,x],[A+B*.55,x-a*.0035],[A+B,x+2],[A+B*.38,x+3]],"#ffffff4a")}for(let D=0;D<6;D++){let A=r*(.18+D*.041),x=a*(.205-.028*Math.sin(D*1.25)-D*.008),B=(.007+y()*.006)*r;o.strokeStyle="#414141",o.lineWidth=2.3,o.beginPath(),o.moveTo(A-B,x-.55*B),o.quadraticCurveTo(A-.2*B,x-.4*B,A,x),o.quadraticCurveTo(A+.3*B,x-.55*B,A+B,x-.45*B),o.stroke()}h([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),h([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),h([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),h([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),h([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),h([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let I=document.createElement("canvas");I.width=r,I.height=a,I.getContext("2d").drawImage(i,0,0);for(let D=Math.floor(M);D<a;D+=2){let A=D-M,x=A/(a-M);o.drawImage(I,0,M-A*.86,r,2,(y()-.5)*x*28,D,r,2),o.fillStyle="rgba(240,240,240,"+(.41-.09*x)+")",o.fillRect(0,D,r,2);for(let N=0;N<7;N++){let O=y()*r;d(O,D,O+y()*r*.14,D,"#ffffff42",1+y())}let B=(.11+.42*x)*r*y()**2;d(C-B*.5+(y()-.5)*r*.08,D,C+B*.47,D,"#ffffffaa",y()*2)}for(let D of[0,1]){let A=D*r,x=D?-1:1,B=D?.94:.87;p([[A,a*B],[A+x*r*.42,a],[A,a]],"#292929");for(let N=0;N<74;N++){let O=y()**2*.42;v(A+x*O*r,a*(B+(1-B)*O/.42)+.026*a,(.1+.36*y()**3)*a*(1-O/.42),b(26+Math.round(y()*22)))}}let F=o.createLinearGradient(0,a*.8,0,a);F.addColorStop(0,"#12121200"),F.addColorStop(1,"#12121299"),o.fillStyle=F,o.fillRect(0,.8*a,r,a*.2)}let l=new Bi(i);return l.anisotropy=4,l.colorSpace=In,l}function fu(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(P,H)=>'<button class="secondary" id="'+P+'">'+H+"</button>",a=(P,H)=>'<button class="primary full" id="'+P+'">'+H+"</button>";function o(){let P=Wo(h),H=P.optimum.toFixed(2),z=h.pitch===P.optimum,K=P.mb>=1e3?(P.mb/1e3).toFixed(2)+" GB":P.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(P.heavy?"warn":"")+'"><div class="between"><b>'+P.level+"</b>"+(z?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+H+" mm</button>")+"</div><p>"+H+" mm is suggested for this nozzle and picture type. "+(P.ratio>1.01?P.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(P.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+Lt("Dense surface STL",K)+Lt("Working memory scale",P.mem>=1e3?(P.mem/1e3).toFixed(2)+" GB":P.mem+" MB")+k("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(x.tea?Cn:Zi)+"</p></div>";function c(){let P=zs(h),H=e.filter(Boolean).length;return _t("Assembly checklist","Exploded \u2197","explode")+k("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+H*10+'%"></div></div>'+Lt("Completed",H+" / 10")+'<div class="buildlist">'+P.map(([z,K,ut],Ft)=>'<div class="step '+(i===Ft?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+Ft+'" aria-label="Complete '+z+'" '+(e[Ft]?"checked":"")+'><button data-step="'+Ft+'"><span>'+String(Ft+1).padStart(2,"0")+"</span> "+z+"</button></div>"+(i===Ft?"<p>"+ut+"</p>":"")+"</div>").join("")+"</div>"+a("getManual","Illustrated build guide \u2193")+Pt(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+Os(h).map(([,z,K,ut])=>"<p><b>"+z+" \xD7 "+K+"</b><br>"+ut+"</p>").join("")+"</details>"+Lt("Lighting",globalThis.Wind.label(x.route))+l()}function m(P,H,z=!0){clearTimeout(ft);let K=f("task");K.hidden=!1,f("job").textContent=P,f("bar").value=H,f("percentage").textContent=H+"%",f("cancel").hidden=!z,H===100&&(ft=setTimeout(()=>K.hidden=!0,2500))}function g(P,H){G(P,H),m("Download ready \xB7 "+(H.size>999999?(H.size/1e6).toFixed(2)+" MB":Math.ceil(H.size/1e3)+" KB"),100,!1)}let u=()=>new Promise(P=>requestAnimationFrame(()=>setTimeout(P,0)));async function _(P){if(X)return;let H=X={terminate(){}};st(),m("Preparing download",10);try{if(await u(),X!==H)return;let z=Ke[h.shape],K,ut=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(P){case"getParts":K=[z+"_Parts.csv",ut?ut.table(wr(h)):wr(h),"text/csv;charset=utf-8"];break;case"getManual":K=[z+"_Build_Guide.html",ut?ut.page(Yo(h,ks(h),e)):Yo(h,ks(h),e),"text/html;charset=utf-8"];break;case"notes2":K=[z+"_Assembly.txt",ut?ut.doc(ks(h)):ks(h),"text/plain;charset=utf-8"];break}if(m("Preparing "+K[0],85),await u(),X!==H)return;Q(),g(K[0],new Blob([K[1]],{type:K[2]}))}catch(z){Q(),Rt(z.message)}}let f=P=>n.getElementById(P),y=f("panel"),d=(P,H,z)=>Math.max(H,Math.min(P,z)),p=P=>P?" selected":"",w=P=>P?' class="active" aria-pressed="true"':' aria-pressed="false"',b=P=>JSON.parse(JSON.stringify(P)),M=()=>b(An),C=!1,S=[],E=0;function U(){if(h.photoEdits?.[E])for(let P of Ut)h.photoEdits[E][P]=h[P]}function V(){h.photoEdits?.[E]&&Object.assign(h,h.photoEdits[E])}function v(){return x.tube&&S.length>1?'<div class="segment" role="group" aria-label="Photos">'+S.map((P,H)=>'<button data-photo-index="'+H+'" aria-pressed="'+(H===E)+'">Photo '+(H+1)+"</button>").join("")+"</div>":""}let h=M(),I=0,F=0,D=!0,A=null,x,B,N,O="",W={},Y="",it=!1,lt,X,at,ft,Tt=0;try{B=uu(f)}catch(P){f("alert").textContent="The 3D preview could not start in this browser. File exports still work.",f("alert").hidden=!1,console.warn(P)}let Et={...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,P])=>P.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[.05,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},yt={standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},Ut=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],Ct=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function Rt(P,H=!1){f("toast").hidden=!P,f("toast").firstElementChild.textContent=P,f("cancel").hidden=!H,H||setTimeout(()=>f("toast").hidden=!0,4700)}function G(P,H){let z=document.createElement("a");z.href=URL.createObjectURL(H),z.download=P,document.body.appendChild(z),z.click(),z.remove(),setTimeout(()=>URL.revokeObjectURL(z.href),9e4)}function se(){if(it||!A?.parts?.length)return null;let P=[1/0,1/0,1/0],H=[-1/0,-1/0,-1/0];for(let z of A.parts)for(let{v:K,t:ut}of z.pieces){let Ft=0;for(let Vt of ut)Vt>=Ft&&(Ft=Vt+1);let At=K.length/Ft;for(let Vt=0;Vt<Ft;Vt++)for(let jt=0;jt<3;jt++){let we=K[Vt*At+jt];we<P[jt]&&(P[jt]=we),we>H[jt]&&(H[jt]=we)}}return H.map((z,K)=>z-P[K])}let Bt=()=>({p:h,d:x,size:se(),housing:ct(),busy:!!X,problem:!it&&!!(Y||A?.issues?.length)}),Wt=t?()=>t(Bt()):Uo(Bt,G);function It(){h=sc(h),h.manualCut&&(h.cut=Fe(h.customCut)),h.compact||(h.cluster=!1),h.shape===2&&(h.band=Math.max(5,h.band)),h.shape===2&&(h.vertical=!0),h.colour&&(h.brace=!1),h.pitch=Math.max(.06,h.pitch),h.colour&&(h.lo=Math.max(h.lo,h.shape===2?1.5:1),h.edge=Math.max(h.edge,h.lo),h.hi=Math.max(h.lo+.4,h.hi)),h.hi=Math.max(h.hi,h.lo+.25),x=Me(h),F=Fo(F,!!x.tea,x.tube)}function Zt(P){let H=L(P),z;do z=H.next();while(!z.done);return z.value}let zt=new Image;zt.onload=()=>{let P=zt.naturalWidth/3,H=zt.naturalHeight/3;for(let[z,K,ut,Ft]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let At=document.createElement("canvas");At.width=Math.round(Ft*P)-10,At.height=Math.round(H)-10,At.getContext("2d").drawImage(zt,5+K*P,5+ut*H,At.width,At.height,0,0,At.width,At.height),W[z]=At}!O&&A&&q()},zt.src="data:image/webp;base64,LUMA_ART_WEBP";function*L(P){let{m:H,n:z}=h.colour?On(h,P):Rn(h,P),K=H+1,ut=z+1,Ft=h.colour?new Uint8Array(3*K*ut):null;if(!O){let de=String(h.shape);W[de]||(W[de]=du(...[[109,153],[165,165],[545,156]][h.shape],null).image),N=W[de]}let At=document.createElement("canvas"),Vt=new Uint8Array(K*ut),jt=P&&I===1&&f("thumb"),we,fe=P?K:Math.min(K,4096),Tn=P?ut:Math.min(ut,1024);for(let de=0;de<ut;de+=Tn)for(let he=0;he<K;he+=fe){let Ve=At.width=Math.min(K-he,fe),xi=At.height=Math.min(ut-de,Tn),Ne=At.getContext("2d",{willReadFrequently:!0});Ne.fillStyle="white",Ne.fillRect(0,0,K,ut);let yi=x.tube&&S.length>1,qi=yi?S.length:1;for(let Ce=0;Ce<qi;Ce++){let Nn=yi?h.photoEdits[Ce]:h,Rs=yi?S[Ce].img:N,un=K/qi;Ne.save(),Ne.beginPath(),Ne.rect(Ce*un-he,-de,un,ut),Ne.clip(),Ne.translate(Ce*un-he,-de),LumaPhoto.draw(Ne,Rs,un,ut,{zoom:Nn.zoom,x:Nn.dx,y:Nn.dy,rotation:Nn.rotation,mirror:Nn.mirror}),Ne.restore()}we=Ne.getImageData(0,0,Ve,xi);let hn=we.data;for(let Ce=0,Nn=0;Nn<xi;Nn++)for(let Rs=0,un=(de+Nn)*K+he;Rs<Ve;Rs++,Ce+=4,un++){let ei=x.tube&&S.length>1?h.photoEdits[Math.min(S.length-1,Math.floor((he+Rs)/K*S.length))]:h,dn=(.2126*hn[Ce]+.7152*hn[Ce+1]+.0722*hn[Ce+2])/255;if(dn=d(.5+(dn-.5)*ei.contrast+ei.brightness,0,1)**(1/ei.gamma),ei.invert&&(dn=1-dn),Vt[un]=Math.round(255*dn),Ft){let pu=un/(K*ut)<.47,ec=pu?[.53,.81,1]:[.24,.7,.69],mu=d(1.7*dn-.45,0,1);for(let En=0;En<3;En++){let vi=O?hn[Ce+En]/255:dn*(ec[En]+(1-ec[En])*mu);if(!O&&dn>.69){let nc=d((dn-.69)/.12,0,1);vi=vi*(1-nc)+nc*(dn*[1,.88,.67][En]+(dn-.69)*[0,.25,.49][En])}O&&(vi=d(.5+(vi-.5)*ei.contrast+ei.brightness,0,1)**(1/ei.gamma),ei.invert&&(vi=1-vi)),Ft[3*un+En]=Math.round(d(vi,0,1)*255),hn[Ce+En]=Ft[3*un+En]}}else jt&&(hn[Ce]=hn[Ce+1]=hn[Ce+2]=Vt[un])}P||(yield(de*K+xi*(he+Ve))/(ut*K))}if(jt){let de=x.tube&&S.length>1?S.length:1;jt.width=Math.round(K/de),jt.height=ut;let he=jt.getContext("2d");he.putImageData(we,-Math.round(E*K/de),0),x.circle&&(he.globalCompositeOperation="destination-in",he.beginPath(),he.arc(K/2,ut/2,K/2,0,2*mn),he.fill());let Ve=h.colour?1:h.band*K/x.lightWidth;he.globalCompositeOperation="source-over",he.strokeStyle="#e6be78",he.lineWidth=1.6,x.circle?(he.beginPath(),he.arc(K/2,ut/2,K/2-Ve,0,2*mn),he.stroke()):he.strokeRect(x.tube?-4:Ve,Ve,x.tube?jt.width+8:K-2*Ve,ut-2*Ve)}return{w:K,h:ut,p:Vt,rgb:Ft}}let T=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function q(P=!1){if(!A||it||Y){I===1&&Zt(!0);return}let H=Zt(!0);try{B?.show(h,A,F,D,H,P)}catch(z){console.error(z),Rt("Preview failed. "+z.message)}}function st(){Wt(),f("save").disabled=!!X,f("panel").inert=!!X,f("tabs").inert=!!X;for(let z of["reset","load","printFiles","guide","check"])f(z).disabled=!!X;let P=Y||A?.issues?.join(" \xB7 "),H=x.cutError;f("status").className="status "+(it?"wait":P||H?"error":""),f("sceneWait").hidden=!it,f("status").querySelector("span").textContent=it?"Checking part fit\u2026":P?"Check the layout before printing":H?"Review the light fit":A.checks+" fit checks \xB7 No overlaps found";for(let z of n.querySelectorAll("[data-dl]"))z.disabled=!!X||C&&["stl","3mf","picture","photo3mf","proof"].includes(z.dataset.dl)||!!H&&["3mf","frame","stl"].includes(z.dataset.dl)||(it||!!P)&&!["test","picture"].includes(z.dataset.dl);f("checks")&&(f("checks").textContent=it?"Rebuilding geometry\u2026":P||H||A.parts.length+1+" printable parts. "+A.checks+" pair checks passed. "+(x.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function et(){clearTimeout(Tt),lt?.terminate(),it=!0,Y="",st(),Tt=setTimeout(()=>{let P=lt=new Worker(T);function H(z){lt===P&&(P.terminate(),lt=null,it=!1,Y=z.error||"",A=z.data||null,Y?Rt(Y):q(!0),st(),Wt())}P.onmessage=z=>H(z.data),P.onerror=z=>H({error:z.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),P.postMessage({kind:"show",p:h})},95)}function Q(){X?.terminate(),X=null,f("task").hidden=!0,st()}async function xt(P){if(X)return;let H=X=new Worker(T);st(),m(P==="save"?"Collecting settings":"Preparing export",2),H.onmessage=({data:z})=>{if(X===H){if(z.status){m(z.status,z.progress);return}Q(),z.error?Rt(z.error):g(z.name,z.file)}},H.onerror=z=>{X===H&&(Q(),Rt(z.message||"Export failed. Try a coarser image spacing."))};try{if(await u(),X!==H)return;if(P==="save"){U(),H.postMessage({kind:P,p:h,photo:O,photos:S.map(K=>K.src),checks:e,waitingForPhoto:C});return}let z=null;if(!["test","frame","standmf","stand"].includes(P)&&!(P==="3mf"&&h.colour)){let K=L(!1);for(;;){let ut=K.next();if(ut.done){z=ut.value;break}if(m("Sampling image",Math.round(3+9*ut.value)),await u(),X!==H)return}}H.postMessage({p:h,img:z,kind:P,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},z?[z.p.buffer,...z.rgb?[z.rgb.buffer]:[]]:[])}catch(z){X===H&&(Q(),Rt(z.message))}}function ht(){f("return").hidden=F===0,f("light").hidden=![0,1,4,6,7].includes(F),f("views").innerHTML=No(!!x.tea,x.tube).map(([z,K])=>'<button data-mode="'+z+'"'+w(F===z)+">"+K+"</button>").join(""),f("tabs").innerHTML=pr.map(([z,K])=>'<button data-tab="'+z+'" aria-pressed="'+(I===z)+'"'+w(I===z)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[pr.findIndex(([ut])=>ut===z)][0])+"<span>"+K+"</span></button>").join(""),f("eyebrow").textContent="0"+(h.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER"][h.shape],f("family").textContent=Ke[h.shape]+"  \xB7  "+sn[h.style],f("light").setAttribute("aria-pressed",String(D)),f("light").lastElementChild.textContent=D?"Lamp on":"Lamp off";let P=ct(),H=[["Assembled lamp",x.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",x.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],h.fastener?["Five recessed M3 screws",x.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",x.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(x.route)+" \xB7 "+globalThis.Wind.details(x.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(x.route)+(h.kit?" \xB7 Check the plug and cable bend before fixing the disc.":x.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(x.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",x.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",D?"Simulated backlight through the relief and "+(h.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",x.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":h.colour&&!h.vertical?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":h.vertical?h.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(x.tube?pn:fn)[h.stand]+(x.tube?" base":" stand"),bt()+" Drag to rotate. Select Lamp to return."]][F];x.tea&&F!==7&&F!==8&&(H=[F===9?"LED tea-light "+(x.tube?"base":"stand"):h.frame?"Open-frame picture":"Frameless picture",(h.frame?"The open frame sits in its matching tea-light stand.":x.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+x.route.name+". "+Cn]),f("viewTitle").textContent=H[0],f("caption").textContent=H[1],f("metric").textContent=x.tea?vt()+" mm":F===9?"Fits "+P+" mm":(F>=7?vt():P)+" mm"}function ct(){return(x.round?"\xD8 ":"")+[2*x.A,...x.round?[]:[2*x.B],x.tube?x.zt+3.75:x.F].map(Fe).join(" \xD7 ")}function vt(){return(x.round?"\xD8 ":"")+x.w+(x.circle?"":" \xD7 "+x.h)}let rt=(P,H,z)=>'<button data-key="'+P+'" data-val="'+H+'"'+w(h[P]===H)+">"+z+"</button>",dt=(P,H,z=K=>K)=>'<div class="segment">'+H.map(K=>rt(P,K,z(K))).join("")+"</div>";function mt(P,H,z="mm"){let[K,ut,Ft]=Et[P];return P==="band"&&x.tube&&(K=5),"<label>"+H+'<div class="num"><input type="number" id="'+P+'" min="'+K+'" max="'+ut+'" step="'+Ft+'" value="'+h[P]+'"><span>'+z+"</span></div></label>"}let Pt=(...P)=>'<div class="two">'+P.join("")+"</div>",pt=(P,H)=>'<label class="field"><span>'+H+'</span><input type="range" id="'+P+'" min="'+Et[P][0]+'" max="'+Et[P][1]+'" step="'+Et[P][2]+'" value="'+h[P]+'"><output id="o'+P+'">'+h[P]+"</output></label>",qt=(P,H,z,K=ut=>ut)=>'<label class="field">'+z+'<select id="'+P+'">'+H.map(ut=>'<option value="'+ut+'"'+p(h[P]===ut)+">"+K(ut)+"</option>").join("")+"</select></label>",Lt=(P,H)=>'<div class="result"><span>'+P+"</span><b>"+H+"</b></div>",_t=(P,H,z)=>'<div class="between"><h3>'+P+"</h3>"+(H?'<button class="link" id="'+z+'">'+H+"</button>":"")+"</div>",k=P=>'<p class="note">'+P+"</p>",wt=(P,H,z=!1)=>'<button class="full '+(z?"primary":"secondary")+'" data-dl="'+P+'">'+H+" \u2193</button>",$=(P,H)=>'<label class="checkline"><input type="checkbox" id="'+P+'" '+(h[P]?"checked":"")+">"+H+"</label>";function ot(){let P=bi(h);return P.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':P.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function bt(){return h.stand===11?x.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+Fe(x.circle?1.3*x.A:1.97*x.A)+" mm wide \xD7 "+Fe(Math.max(x.F+10,(x.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":h.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][h.stand-8]+" Check balance at the chosen dimensions.":(x.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[h.stand]}function St(){let P=x.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return P.push(...x.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(H,z)=>"M"+(7+z*6)+" 9q"+(z<4?5:-5)+" 9 0 17h3q"+(z<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((H,z)=>"M"+(5+5*z)+" 27v-"+H+"h3v"+H+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),P.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),P.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+P.map((H,z)=>rt("stand",z,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+H+'"/></svg>'+(x.tube?pn:fn)[z])).join("")+"</div>"}function Jt(){return globalThis.LumaSettings.colourControls(h,{heading:P=>_t(P,"Reset","resetColour"),segments:(P,H)=>dt(P,H.map(([,z])=>z),z=>H.find(([,K])=>K===z)[0]),range:(P,H)=>P==="pitch"?qt(P,yt.pitch,H,z=>z.toFixed(2)+" mm"):pt(P,H),checkbox:$,note:k,proof:'<div class="box"><b>Try all three on one strip</b>'+wt("proof","Colour test strip \xB7 3MF")+"</div>"})}function ae(){return _t("Choose picture type","Reference settings","preset")+'<div class="segment">'+rt("colour",0,"Monochrome")+rt("colour",1,"Full colour")+"</div>"+(h.colour&&(x.tube||h.vertical)?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+(h.colour?Jt():k(x.tube?"Luna prints upright. Choose monochrome for lower colour-change waste.":"Print upright with removable braces or choose flat below."))}function _e(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+pt("exposure","Intensity")+pt("scatter","Scattering")+k("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function $t(){return _t("Picture setup","Print view \u2197","bed")+(x.tube?k("Upright on the bottom ring. Check brim and seam placement.")+(h.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":""):h.colour&&!h.vertical?k("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):dt("vertical",[!0,!1],P=>P?"Vertical":"Flat")+(h.vertical?$("brace","Include four removable braces")+k("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function Ae(){return _t("File size")+dt("compact",[!0,!1],P=>P?"Compact":"Original")+k(h.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(h.colour&&h.compact?$("cluster","Group colour dots for smaller files")+k(h.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function Ye(){return globalThis.LumaSettings.slicer==="stl"&&!h.colour?"":wt("photo3mf",h.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function Un(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function ne(P=!1){let H=P?0:y.scrollTop,z=P?[]:[...y.querySelectorAll("details[open] summary")].map(At=>At.textContent);ht();let K=Rn(h,!1),ut=Je(h),Ft="";if(I===0){let At=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>'];Ft=(t?"":_t("Lamp shape")+'<div class="cards">'+Ke.map((Vt,jt)=>rt("shape",jt,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+At[jt]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+Vt+"<small>"+["Rectangle","Circle","Cylinder"][jt]+"</small>")).join("")+"</div><hr>")+_t("Lithophane size",x.round?"":h.lock?"Unlock ratio":"Lock ratio","lock")+(x.tube?Pt(mt("diam","Edge diameter"),mt("tall","Height")):x.circle?'<div class="two">'+mt("d","Diameter")+"<div>"+k("The image crops to a circle.")+"</div></div>":Pt(mt("w","Width"),mt("h","Height")))+(x.cutError?'<div class="box warn">'+x.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+k("80\u2013350 mm per picture dimension."+(x.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(x.tea?Lt("Frame",h.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):Lt("Housing, no stand",ct()+" mm"))+Lt("Picture edge",h.edge+" mm")+(x.tube?Lt("Wrap length",Fe(x.lightWidth)+" mm"):"")+"</div>"+ot()+(x.tea?"":cr())+_t("Lighting","Change lighting \u2197","cutEdit")+k(globalThis.Wind.label(x.route))+_t("Stand","Edit stand \u2197","standSettings")+k(x.tea?x.tube?"LED tea-light ring base":"LED tea-light stand":(x.tube?pn:fn)[h.stand])+"<hr>"+_t("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(O?"Replace photo":"Add your own photo")+"</button>"+(x.tea?"":"<details><summary>Light and cable fit</summary>"+R()+"</details>")}else if(I===1)Ft=_t("Picture",O||C?"Use sample":"Reset edits","sample")+'<button class="upload full" id="pick">'+(C?"Choose original photo":O?"Change photo":"Upload a photo")+"</button>"+v()+'<canvas id="thumb" aria-label="Cropped image"></canvas><p>Drag to move the photo. Scroll to zoom in or out.</p><div class="segment"><button id="fitWholePhoto">Fit whole photo</button><button id="fillShapePhoto">Fill shape</button></div>'+ae()+_e()+k((x.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(h.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+nn(K)+"<hr>"+_t("Crop","Reset crop","resetCrop")+pt("zoom","Zoom")+pt("dx","Horizontal")+pt("dy","Vertical")+dt("rotation",yt.rotation,At=>At+"\xB0")+'<div class="two">'+["mirror","invert"].map((At,Vt)=>'<button data-key="'+At+'" data-val="'+!h[At]+'"'+w(h[At])+">"+["Mirror","Invert tones"][Vt]+"</button>").join("")+"</div>"+_t("Image tones")+(h.colour?pt("blend","Colour dither")+k("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+pt("brightness","Brightness")+pt("contrast","Contrast")+pt("gamma","Gamma")+"<hr>"+_t("Thickness and border")+Pt(mt("lo","Lightest"),mt("hi","Darkest"))+Pt(mt("edge","Edge thickness"),mt("band","Flat border"))+k(x.tea&&h.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":x.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+$t(),Ft+='<button id="review" class="primary full">Review print files \u2192</button>';else if(I===6)Ft=_t("Stand",F===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(x.tea?'<div class="box"><b>'+(x.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(h.frame?"The stand seat follows the selected open frame.":x.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+k("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':St()+lr()+k(bt()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(I===2&&x.tea){let At=h.matchBase?0:h.standInk;Ft=_t(h.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...h.frame?[0]:[],At,3])].map(Vt=>'<label><input id="col'+Vt+'" type="color" value="'+h.cols[Vt]+'">'+(Vt===3?"Picture":Vt===0&&h.frame?At===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+k("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+k("Use translucent white for the picture.")}else if(I===2){let At=h.style===1?h.pin:h.style===2?h.tide:1,Vt=["","","","wood","metal","marble"][h.style],jt=[h.cols[0],"linear-gradient(0deg,"+h.cols[0]+" 40%,"+h.cols[1]+" 40% 53%,"+h.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+h.cols[0]+" 42%,"+h.cols[1]+" 44% 64%,"+(h.tide>2?h.cols[2]:h.cols[0])+" 66% 80%,"+h.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],we=fe=>'<div class="grid">'+fe.map(Tn=>rt("style",Tn,'<i style="background:'+jt[Tn]+'"></i>'+sn[Tn])).join("")+"</div>";Ft=_t("Colour patterns")+we([0,1,2])+_t("Material finishes")+we([3,4,5])+"<hr>",At>1&&(Ft+=_t("Frame colours")+dt(h.style===1?"pin":"tide",[2,3,4],fe=>fe+" colours")+k(At===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),Vt&&(Ft+=_t(sn[h.style]+" texture")+dt("grain",[0,1,2],fe=>hr[h.style-3][fe])+qt("texture",[.65,1,1.35],"Cut depth",fe=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(fe)])+$("smoothBack","Smooth rear face \xB7 faster slicing")+(x.tube?$("smoothCap","Smooth cap face \xB7 faster slicing"):"")+k(x.tube?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":h.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+_t(sn[h.style]+" finish")+dt(Vt,[0,1,2],fe=>Ps[h.style-3][fe][0])+$("monoView","Use a single custom filament colour")+k("Custom colour turns off the simulated material and keeps the printed relief.")),Vt||(Ft+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+Ct.map(([fe],Tn)=>'<option value="'+Tn+'">'+fe+"</option>").join("")+"</select></label>"),Ft+='<div class="colors">'+[0,1,2,3].filter(fe=>fe===3||(!Vt||h.monoView)&&fe<At).map(fe=>'<label><input id="col'+fe+'" type="color" value="'+h.cols[fe]+'">'+["Body","Accent","Outer band",At===4?"Light + stripe":"Light parts"][fe]+"</label>").join("")+"</div>"+k("Use translucent white for the picture and diffuser.")+$("matchBase","Match stand to frame")+(h.matchBase?"":qt("standInk",[1,2,3],"Stand filament",fe=>"Slot "+(fe+1)+" \xB7 "+h.cols[fe])+(h.standInk>=At&&h.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+h.standInk+'" value="'+h.cols[h.standInk]+'"></label>':"")+k("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+Lt("Distinct filaments",new Set(ut).size+" of 4")+Lt("Frame finish",sn[h.style])+"</div>"}else I===4?Ft=R():I===3&&s?Ft=Un()+c():Ft=Un()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+_t("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+o()+((x.tube||h.vertical)&&h.colour?'<div class="box warn">'+LumaPhoto.warning+"</div>":"")+_t(h.colour?x.tube||h.vertical?"Full colour \xB7 vertical":"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+$t()+Ae()+ot()+Ye()+(globalThis.LumaSettings.slicer==="stl"?"":wt("3mf",bi(h).large?"Individual 3MFs \xB7 ZIP":x.tea?h.frame?"Frame + stand"+(h.colour?"":" + picture")+" 3MF":h.colour?"Stand 3MF":"Stand + picture 3MF":h.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0)+(h.colour||x.tea?"":wt("frame",bi(h).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF")))+wt("stl","Complete STL kit + guide",globalThis.LumaSettings.slicer==="stl")+(x.tea?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':Pt('<button class="secondary" data-dl="picture">Picture STL \u2193</button>','<button class="secondary" data-dl="test">Fit test \u2193</button>'))+(!x.tea&&h.style>=3?k(x.tube?"If slicing is slow, use Finish to smooth the cap or rear face.":h.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(qo(h)?k("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(Xo(h)?k("The Simple stand uses automatic "+(x.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+_t("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':Pt('<button class="secondary" data-dl="standmf">Stand 3MF \u2193</button>','<button class="secondary" data-dl="stand">Stand STL \u2193</button>'))+k("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(bi(h).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(h.colour?k("Selected colour profile \xB7 "+Is[h.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. "+(x.tube||h.vertical?"For vertical colour, inspect every material path throughout the height. Thin colour regions may need nozzle and filament calibration.":"Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief.")+" The frame downloads separately."):"")+k(x.tea&&h.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":x.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+nn(K)+"<hr>"+R()+"<hr>"+_t("Assembly notes")+k(x.tea?(h.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+Cn:h.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';C&&[0,1,3].includes(I)&&(Ft='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(I===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+Ft),I===2&&(Ft=_t("Frame")+dt("frame",[!0,!1],At=>At?"Frame":"Frameless")+k(h.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+Ft),y.innerHTML=Ft+globalThis.LumaSettings.stepNav(pr,I);for(let At of y.querySelectorAll("details"))z.includes(At.querySelector("summary")?.textContent)&&(At.open=!0);y.scrollTop=H,Qn(),I===1&&(Zt(!0),He()),(A||it||Y)&&st()}function He(){let P=f("thumb");P&&LumaPhoto.bind(P,()=>({zoom:h.zoom,xOffset:h.dx,yOffset:h.dy}),H=>{H.x!==void 0&&(h.dx=d(H.x,-1,1)),H.y!==void 0&&(h.dy=d(H.y,-1,1)),H.zoom!==void 0&&(h.zoom=d(H.zoom,.05,5)),U();for(let z of["zoom","dx","dy"])f(z)&&(f(z).value=h[z]),f("o"+z)&&(f("o"+z).textContent=h[z].toFixed(2));q()})}function Qn(){let P=f("sourceNote");if(!P)return;let H=Rn(h);if(!O){P.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let z=h.rotation%180!==0?N.height:N.width,K=h.rotation%180!==0?N.width:N.height,ut=Math.max(H.m/z,H.n/K)*h.zoom;P.classList.toggle("short",ut>1.003),P.textContent="Photo after crop \xB7 "+Math.round(H.m/ut)+" \xD7 "+Math.round(H.n/ut)+" px. "+(ut>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function nn(P){let H=yt.pitch,z=At=>At.toFixed(2)+" mm"+(At===.06?" \xB7 Finest":At===.08?" \xB7 Very fine":At===.1?" \xB7 Fine":h.colour&&At===.22?" \xB7 Reference":""),K=P.m*P.n,ut=h.colour?On(h):null,Ft=ut?br(h,ut)[0]*ut.u/ut.m:0;return _t("Image resolution")+dt("nozzle",[.4,.2],At=>At.toFixed(1)+" mm nozzle")+qt("pitch",H,"Sample spacing",z)+'<div class="box hdBox"><div class="result"><span>'+(h.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+P.m+" \xD7 "+P.n+"</span></div>"+Lt("Image samples",(K/1e6).toFixed(2)+" million")+(ut?Lt("Colour patch","\u2248 "+Ft.toFixed(2)+" mm"):"")+Lt("Effective spacing","\u2248 "+P.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(h.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(I===1?o():"")+k("0.06 mm is the finest image spacing. Layer height is separate."+(h.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(K>35e5?" Large files can take several minutes to build and slice.":""))+(h.nozzle===.2?$("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(h.nozzle!==.2||!h.x1?k("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function ti(){return'<div class="segment">'+[0,1,2].map(P=>h.frame===!1&&P<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][P]+"</button>":rt("kit",P,["USB strip","USB puck","LED tea light"][P])).join("")+"</div>"}function Wi(){return _t("Lighting")+ti()+'<div class="box warn"><b>'+(h.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+Cn+"</p></div>"+k(h.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(x.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+_t("LED tea lights")+dt("teaCount",[0,1,2,3,4],P=>P||"Auto")+k(x.cutError||x.tea.count+" LED tea light"+(x.tea.count===1?"":"s")+" \xB7 "+x.tea.max+(x.tea.max===1?" fits":" fit")+" by width."+(x.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(x.tube?mt("teaD","LED diameter"):Pt(mt("teaD","LED diameter"),mt("teaGap","Rear spacing")))+k("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(x.w,x.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+pt("dimmer","Preview brightness")}function ar(){let P=new Map;return'<label class="field">Cut interval<select id="cut">'+yt.cut.map(H=>'<option value="'+H+'"'+p(!h.manualCut&&h.cut===H)+">"+H+" mm</option>").join("")+'<option value="custom"'+p(h.manualCut)+">Custom</option></select></label>"+(h.manualCut?mt("customCut","Distance between cut marks")+k("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+x.route.capacity+" mm."):"")+(x.cutError?'<div class="box warn">'+x.cutError+"</div>":"")}function Xi(){return x.route.sparse||!h.kit&&!x.tube&&Math.max(x.w,x.h)>2.8*x.route.outer?k("The edges may look dim. Check illumination before printing the final picture."):""}function lr(){return h.stand<8||h.stand===11?"":'<div class="box">'+(x.tube?pt("baseWidth","Foot spread \xB7 %"):pt("baseWidth","Width \xB7 %")+pt("baseDepth","Foot depth \xB7 mm"))+(h.stand===8?"":pt("baseRise","Stand height \xB7 mm")+pt("stem","Stem thickness \xB7 mm")+pt("lean","Lean \xB7 %")+(h.stand===9?pt("branch","Branch spread \xB7 %"):""))+"</div>"}function cr(){return _t("Back attachment")+k("M3 screws \xB7 required for LED-lit frames")+k("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function Ao(){if(x.tube)return"";let P=globalThis.Wind,H=x.route;return _t("LED layout")+qt("routing",yt.routing,"Route",z=>P.layouts[z])+k("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(h.routing===0||h.routing>=3?qt("axis",yt.axis,"Direction",z=>["Auto","Vertical","Horizontal"][z])+mt("spacing","Target row spacing"):"")+mt("margin","Edge clearance")+(h.routing===4?_t("Electrical connection")+dt("join",[0,1],z=>z?"Solderless":"Solder wires")+k("Unplug and check polarity. "+P.alt)+(h.join?Pt(mt("plugW","Connector width"),mt("plugL","Connector length"))+mt("plugH","Connector height"):"")+qt("wireHold",yt.wireHold,"Wire retention",z=>P.wireNames[z])+mt("wireD","One insulated wire \xD8"):"")+(h.routing===4||h.mounts?mt("slack","Print clearance"):"")+(H.error?k(H.error):'<div class="box"><b>'+P.label(H)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-x.A,-x.B,2*x.A,2*x.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+P.diagram(H,x.tape)+'<path d="M0 '+-H.lead.at(-1)[1]+"V"+x.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+P.details(H)+"</div>")}function Co(){return _t("Strip mounting")+qt("mounts",x.tube?[1,0]:[1,2,3,0],"Retention",P=>globalThis.Wind.mountNames[P])+(h.mounts?pt("clipStep","Clip spacing \xB7 mm")+pt("clipLift","Height above strip \xB7 mm")+pt("grip","Edge grip \xB7 mm")+k("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):k("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function Ro(){return!x.tube&&h.routing===4?"":_t("Turn count")+dt("turnCount",[0,h.turnCount||3],P=>P?"Choose count":"Auto count")+(h.turnCount?mt("turnCount","Selected turns",""):"")+k("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function R(){return x.tea?Wi():_t("USB lighting","See inside \u2197","inside")+ti()+k("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(h.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+pt("dimmer","Preview brightness")+mt("fit","Fit per side")+qt("gap",yt.gap,"Light gap",P=>P+" mm"):'<div class="box"><b>'+wi(x.tube)+"</b>"+globalThis.Wind.supplies(x.tube).map(([P,H,z])=>'<p><a class="link" href="'+P+'" target="_blank" rel="noopener noreferrer">'+H+" \u2197</a><br>"+z+"</p>").join("")+"</div>"+pt("dimmer","Preview level \xB7 1\u201310")+k("The slider simulates the light. Use the inline dimmer on the actual strip.")+Xi()+Pt(mt(x.tube?"tape":"flatW","Strip width"),mt(x.tube?"ledH":"flatH","Mounted height"))+mt("fit","Fit per side")+ar()+qt("gap",yt.gap,"Minimum light gap",P=>P+" mm")+Pt(mt("length","Available strip"),mt("bend","Min. bend radius"))+Ao()+Ro()+Co()+wt("test","Print a small fit test")+'<div class="box">'+Lt(x.route.joins?.length?"Total cut length":"One continuous piece",x.cutError?"Check fit":x.total+" mm")+Lt("Full intervals",Math.round(x.total/h.cut))+Lt("Mounts",x.route.clips.length)+Lt("Turns",x.route.turns)+Lt("Pitch",x.route.pitch+" mm")+Lt("Unused",Fe(h.length-x.total)+" mm")+(x.tube?"":Lt("Actual clearance to diffuser",Fe(x.dz-2.1-x.thick)+" mm"))+"</div>"+k(globalThis.Wind.caution+" "+globalThis.Wind.note)+k(x.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(h,x.route)))}function Z(P,H){if(P==="turnCount"&&(H=Math.round(H)),(P==="w"||P==="h")&&h.lock){let z=P==="w"?"h":"w",K=h[z]/h[P],ut=d(H*K,Et[z][0],Et[z][1]);h[z]=Math.round(10*ut)/10,H=Math.round(ut/K*10)/10}if(!(P==="kit"&&H<2&&h.frame===!1)){if(h[P]=H,Ut.includes(P)&&U(),P==="frame"&&H===!1&&(h.kit=2),P==="nozzle"&&h.pitch!==.06&&(h.pitch=h.colour?H===.2?.1:.2:H===.2?.12:.2),P==="colour"&&(h.nozzle=.2,h.x1=!0,h.hi=H?2.5:3.2,h.lo=1,h.edge=h.hi,h.pitch=Math.min(h.pitch,H?.1:.12),h.vertical=h.shape===2||!H,h.brace=!H,F!==7&&(F=0),D=!0),P==="style"&&(h.grain=0),P==="shape"&&(E=0,S.length&&(N=S[0].img,O=S[0].src,V())),P==="shape"&&H===2&&h.mounts>1&&(h.mounts=1),P==="routing"&&(F=3),P==="shape"&&H!==2&&h.band===5&&(h.band=2),P==="shape"&&h.colour&&(h.lo=1),(P==="wood"||P==="metal"||P==="marble")&&(h.monoView=!1),(P==="shape"||P==="stand"||P==="style")&&(F=F===9?9:0),(P==="shape"||P==="style")&&(D=!0),P==="dimmer"){h.dimmer=Math.round(H),D=!0,ht(),q();return}[...Ut,"pitch","nozzle","lock","x1"].includes(P)||(e.fill(!1),i=-1),It(),ne(),[...Ut,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock"].includes(P)?q():et()}}let tt=null,nt=1,j=null,Mt=null,Nt=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function kt(P){if(!j)return;let{m:H,n:z,rgba:K,doses:ut,round:Ft}=j,At=+f("layer").value,Vt=At-3;for(let de of["layer","layerNumber","layerLegend"])f(de).hidden=!P;for(let[de,he]of[["whole",!P],["layerMode",P]])f(de).setAttribute("aria-pressed",String(he)),f(de).classList.toggle("active",he);f("inspectTitle").textContent=(P?"Material map":"Backlit detail")+" \xB7 "+H+" \xD7 "+z,f("layerNumber").textContent="Layer "+At+" \xB7 top Z "+(At*.1).toFixed(2)+" mm",f("inspectNote").textContent=P?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let jt=Gt.getContext("2d");if(!P){jt.putImageData(new ImageData(K,H,z),0,0);return}Mt||(Mt=jt.createImageData(H,z));let we=Mt.data,fe=[0,0,0,0];for(let de=0;de<z;de++){let he=Ft?((Math.abs(de+.5-z/2)+.5)*2/z)**2:0;for(let Ve=0;Ve<H;Ve++){let xi=3*(de*H+Ve),Ne=4*((z-de-1)*H+Ve);if(!K[Ne+3])continue;let yi=0;if(Vt>=0&&Vt<7&&(!Ft||((Math.abs(Ve+.5-H/2)+.5)*2/H)**2+he<=1)){let hn=ut[xi],Ce=hn+ut[xi+1];yi=Vt<hn?1:Vt<Ce?2:Vt<Ce+ut[xi+2]?3:0}fe[yi]++;let qi=Nt[yi];we[Ne]=qi[0],we[Ne+1]=qi[1],we[Ne+2]=qi[2],we[Ne+3]=255}}let Tn=fe.reduce((de,he)=>de+he,0);f("inspectNote").textContent="Before slicing \xB7 "+fe.map((de,he)=>["White","Cyan","Magenta","Yellow"][he]+" "+(100*de/Tn).toFixed(1)+"%").join(" \xB7 ")+". "+(At<=2?"White foundation.":At<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),jt.putImageData(Mt,0,0)}f("layer").oninput=()=>kt(!0),f("whole").onclick=()=>kt(!1),f("layerMode").onclick=()=>kt(!0);let Ot=f("detailArea"),Gt=f("detailCanvas"),Yt=f("inspect");function Ht(P,H=!1){let z=Ot,K=Gt,ut=H?.5:(z.scrollLeft+z.clientWidth/2)/Math.max(z.clientWidth,K.offsetWidth),Ft=H?.5:(z.scrollTop+z.clientHeight/2)/Math.max(z.clientHeight,K.offsetHeight);nt=P;let At=P||Math.min((z.clientWidth-16)/K.width,(z.clientHeight-16)/K.height,1);K.style.width=K.width*At+"px",K.style.height=K.height*At+"px",K.style.imageRendering=P===2?"pixelated":"auto",z.scrollLeft=ut*K.offsetWidth-z.clientWidth/2,z.scrollTop=Ft*K.offsetHeight-z.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Vt,jt)=>{f(Vt).classList.toggle("active",P===jt),f(Vt).setAttribute("aria-pressed",String(P===jt))})}function le(){if(!h.colour)return;let P=tt=new Worker(T);Gt.style.display="none",f("detailStatus").hidden=!1,f("detailStatus").textContent="Building full-resolution preview\u2026",f("inspectTitle").textContent="Backlit detail",Ot.setAttribute("aria-busy","true"),f("layer").value="3",f("whole").disabled=f("layerMode").disabled=!0;for(let z of["layer","layerNumber","layerLegend"])f(z).hidden=!0;Yt.showModal(),nt=1;function H(z){if(P!==tt)return;if(P.terminate(),tt=null,Ot.setAttribute("aria-busy","false"),z.error){f("detailStatus").textContent=z.error;return}f("detailStatus").hidden=!0,Gt.style.display="block";let{m:K,n:ut,rgba:Ft}=z;Gt.width=K,Gt.height=ut,j={...z,round:x.circle},f("whole").disabled=f("layerMode").disabled=!1,kt(!1),Ht(nt,!0)}P.onmessage=z=>H(z.data),P.onerror=z=>H({error:z.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(tt===P)try{let z=L(!1);for(;;){let K=z.next();if(K.done){let ut=K.value;f("detailStatus").textContent="Simulating the backlight\u2026",P.postMessage({kind:"inspect",p:h,img:ut},[ut.p.buffer,ut.rgb.buffer]);break}if(f("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*K.value)+"%",await u(),tt!==P)return}}catch(z){H({error:z.message})}},0))}Yt.addEventListener("close",()=>{tt?.terminate(),tt=null,j=Mt=null,Gt.width=Gt.height=1});let ce=null;Gt.onpointerdown=P=>{P.pointerType!=="touch"&&(Gt.setPointerCapture(P.pointerId),ce=[P.clientX+Ot.scrollLeft,P.clientY+Ot.scrollTop])},Gt.onpointermove=P=>{ce&&(Ot.scrollLeft=ce[0]-P.clientX,Ot.scrollTop=ce[1]-P.clientY)},Gt.onlostpointercapture=()=>ce=null;let xe=!0;function ie(P,H){F===0&&P!==0&&(xe=D),P===7&&(D=H===!0),P===0&&F!==0&&(D=xe),F=Fo(P,!!x.tea,x.tube),ht(),q(!0)}n.addEventListener("keydown",P=>{P.key==="Escape"&&!n.querySelector("dialog[open]")&&F!==0&&ie(0)});function oe(){for(let P of Ut)h[P]=An[P]}function Xt(P){return new Promise((H,z)=>{let K=new FileReader;K.onload=()=>H(K.result),K.onerror=z,K.readAsDataURL(P)})}function Te(P){return new Promise((H,z)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(P)){z(Error("Please use PNG, JPG or WebP."));return}let K=new Image;K.onload=()=>H(K),K.onerror=()=>z(Error("Could not decode the picture.")),K.src=P})}async function re(P,H,z){if(P)try{if(H){let K=Array.isArray(P)?P:[P];if(K.length>6)throw Error("Choose up to six photos.");if(!x.tube&&K.length>1)throw Error("This shape uses one photo. Choose one image.");let ut=[];for(let Ft of K){let At=await Xt(Ft),Vt=await Te(At);ut.push({src:At,img:Vt})}S=ut,E=0,N=ut[0].img,O=ut[0].src,(!C||h.photoEdits?.length!==ut.length)&&(oe(),h.photoEdits=ut.map(()=>Object.fromEntries(Ut.map(Ft=>[Ft,An[Ft]])))),V(),e.fill(!1),i=-1,C=!1,I=1,F=0,D=!0,ne(!0),q(!0)}else{let K=JSON.parse(await P.text());if(K.luma!==1||!K.settings)throw Error("Choose a Luma design JSON file.");let ut=M();for(let[Vt,jt]of Object.entries(K.settings))Object.hasOwn(Et,Vt)&&Number.isFinite(jt)&&(ut[Vt]=d(Vt==="dimmer"||Vt==="turnCount"?Math.round(jt):jt,Et[Vt][0],Et[Vt][1])),Object.hasOwn(yt,Vt)&&yt[Vt].includes(jt)&&(ut[Vt]=jt),Vt==="pitch"&&typeof jt=="number"&&jt<.06&&(ut[Vt]=.06),typeof An[Vt]=="boolean"&&typeof jt=="boolean"&&(ut[Vt]=jt),Vt==="cols"&&Array.isArray(jt)&&jt.length===4&&jt.every(we=>typeof we=="string"&&/^#[a-f0-9]{6}$/i.test(we))&&(ut.cols=jt);if(Object.hasOwn(K.settings,"routing")||(ut.routing=1),ut.shape===2&&ut.mounts>1&&(ut.mounts=1),Object.hasOwn(K.settings,"frame")||(ut.frame=ut.kit!==2),Object.hasOwn(K.settings,"fastener")||(ut.fastener=1),K.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let Ft=K.purpose==="quote";if(z&&!Ft)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");ut.photoEdits=LumaPhoto.readEdits(K.settings.photoEdits);let At=Ft?z?await Xt(z):"":K.photo||"";if(S=[],E=0,!Ft&&Array.isArray(K.photos)&&K.photos.length){if(K.photos.length>6)throw Error("Choose up to six photos.");for(let Vt of K.photos)S.push({src:Vt,img:await Te(Vt)});N=S[0].img}else At&&(N=await Te(At),S=[{src:At,img:N}]);S.length&&ut.photoEdits.length!==S.length&&(ut.photoEdits=S.map(()=>Object.fromEntries(Ut.map(Vt=>[Vt,ut[Vt]])))),C=Ft&&!At,e=Array.from({length:10},(Vt,jt)=>!Ft&&K.version>=13&&K.checks?.[jt]===!0),i=-1,O=S[0]?.src||At,h=ut,V(),I=Ft?1:0,F=0,D=!0,It(),ne(!0),et()}}catch(K){Rt(K.message)}}f("photo").onchange=P=>{re(Array.from(P.target.files),!0),P.target.value=""},f("project").onchange=P=>{let H=Array.from(P.target.files);P.target.value="";let z=H.filter(K=>/\.json$/i.test(K.name)||K.type==="application/json");if(z.length!==1||H.length>2){Rt("Select one design JSON and optionally its original photo.");return}re(z[0],!1,H.find(K=>K!==z[0]))};let Ze=0;y.addEventListener("input",P=>{let H=P.target,z=H.id;if(H.type==="range")h[z]=+H.value,Ut.includes(z)&&U(),f("o"+z).textContent=H.value,z==="zoom"&&Qn(),z==="dimmer"&&(D=!0,[0,1,7].includes(F)?ht():ie(1));else if(H.type==="color")h.cols[+z[3]]=H.value;else return;cancelAnimationFrame(Ze),Ze=requestAnimationFrame(()=>q())}),y.addEventListener("change",P=>{let H=P.target,z=H.id;if(H.type==="range"&&["grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(z)){let K=H.closest("details")?.open;Z(z,+H.value),K&&f(z)?.closest("details")&&(f(z).closest("details").open=!0);return}if(H.dataset.check!==void 0){e[+H.dataset.check]=H.checked,ne();return}if(H.type==="checkbox"){Z(z,H.checked);return}if(H.type==="number"){let[K,ut]=Et[z],Ft=H.valueAsNumber;if(!Number.isFinite(Ft)){H.value=h[z];return}if(z==="customCut"&&(Ft<K||Ft>ut)){H.value=h[z],Rt("Enter a cut interval from 0.01 to 350 mm.");return}let At=d(Fe(Ft),K,ut);z==="customCut"&&Ft!==At?Rt("Cut interval rounded to "+At+" mm."):At!==Ft&&Rt("Allowed range is "+K+"\u2013"+ut+" mm."),Z(z,At)}else if(H.type==="select-one"){if(z==="cut"){h.manualCut=H.value==="custom",Z("cut",h.manualCut?h.customCut:+H.value),h.manualCut&&(f("customCut").focus(),f("customCut").select());return}z==="palette"?+H.value>=0&&(h.cols=Ct[+H.value].slice(1),ne(),q()):Z(z,+H.value)}else H.type==="color"&&ne()}),n.addEventListener("click",P=>{let H=P.target.closest("button");if(!H||H.disabled)return;let z=H.dataset;if(z.photoIndex!==void 0){U(),E=+z.photoIndex,N=S[E].img,O=S[E].src,V(),ne(),q();return}if(!(z.key==="colour"&&+z.val===h.colour)){if(z.key)return Z(z.key,z.val==="true"?!0:z.val==="false"?!1:+z.val);if(z.tab!==void 0){I=+z.tab,I===6?ie(9):I===4?ie(4):I===3&&s?ie(i<0?6:zs(h)[i][1]):(I===2||I===1&&F!==7)&&ie(0),ne(!0);return}if(z.step!==void 0){i=i===+z.step?-1:+z.step,ie(i<0?6:zs(h)[i][1]),ne();return}if(["getParts","getManual"].includes(H.id))return _(H.id);if(z.mode!==void 0){ie(+z.mode===F?0:+z.mode),f("isolate")&&(f("isolate").textContent=F===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(z.slicer){globalThis.LumaSettings.setSlicer(z.slicer),ne(!0);return}if(z.dl)return xt(z.dl);switch(H.id){case"printDownloads":s=!1,ne(!0);break;case"printAssembly":s=!0,ne(!0);break;case"resetColour":Object.assign(h,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),ne(),q();break;case"explode":ie(6);break;case"recommend":Z("pitch",Wo(h).optimum);break;case"isolate":ie(F===9?0:9),ne();break;case"cutEdit":I=4,ie(4),ne(!0);break;case"standSettings":I=6,ie(9),ne(!0);break;case"standFinish":I=2,ie(9),ne(!0);break;case"reset":S=[],E=0,C=!1,e.fill(!1),i=-1,h=M(),O="",F=0,D=!0,I=0,It(),ne(!0),et();break;case"fitWholePhoto":case"fillShapePhoto":h.zoom=H.id==="fillShapePhoto"?1:LumaPhoto.fit(N,x.lightWidth/(x.tube&&S.length||1),x.lightHeight,h.rotation),h.dx=h.dy=0,U(),ne(),q();break;case"inspectBtn":le();break;case"closeImage":Yt.close();break;case"fitImage":Ht(0);break;case"actualSize":Ht(1);break;case"twiceSize":Ht(2);break;case"load":f("project").click();break;case"save":xt("save");break;case"sample":S=[],E=0,h.photoEdits=[],C=!1,O&&(O=""),oe(),ne(),q();break;case"resetCrop":for(let K of["zoom","rotation","dx","dy","mirror"])h[K]=An[K];U(),ne(),q();break;case"edit":I=1,ne(!0),ie(0);break;case"review":case"printFiles":case"check":I=3,s=!1,ne(!0),f("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":f("photo").click();break;case"lock":Z("lock",!h.lock);break;case"inside":ie(3);break;case"strips":ie(4);break;case"seeRelief":ie(7);break;case"bed":ie(8);break;case"return":ie(0);break;case"litPhoto":ie(7,!0);break;case"preset":h.shape||(h.w=108,h.h=144),h.band=x.tube?5:2,Object.assign(h,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),h.ink=1,h.blend=.78,h.nozzle=.2,h.x1=!0,h.lo=1,h.hi=h.edge=h.colour?2.5:3.2,h.pitch=h.colour?.22:.12,h.vertical=h.brace=!h.colour,It(),ne(),et();break;case"light":D=!D,ht(),q();break;case"guide":case"showGuide":I=3,s=!0,i=-1,ie(6),ne(!0);break;case"close":f("manual").close();break;case"notes":case"notes2":_("notes2");break;case"cancel":Q(),Rt("Cancelled");break}}});for(let P of n.querySelectorAll("header .action"))P.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return It(),ne(),et(),{load:re,photos:()=>S.map(P=>P.src),saved:()=>JSON.stringify({luma:1,version:14,settings:h,photos:S.map(P=>P.src),photo:O,checks:e}),action:P=>f(P).click(),family:P=>Z("shape",P),state:Bt,photo:()=>{if(!O)return"";if(!x.tube||S.length<2)return O;let P=document.createElement("canvas");P.width=1200,P.height=Math.round(1200*x.lightHeight/x.lightWidth);let H=P.getContext("2d");H.fillStyle="white",H.fillRect(0,0,P.width,P.height);for(let z=0;z<S.length;z++){H.save(),H.beginPath(),H.rect(z*P.width/S.length,0,P.width/S.length,P.height),H.clip(),H.translate(z*P.width/S.length,0);let K=h.photoEdits[z];LumaPhoto.draw(H,S[z].img,P.width/S.length,P.height,{zoom:K.zoom,x:K.dx,y:K.dy,rotation:K.rotation,mirror:K.mirror}),H.restore()}return P.toDataURL("image/png")}}}document.getElementById("diy-source")?globalThis.lumaTools={mount:fu,orderUI:Uo,designFile:Ls,colourSample:Rc}:fu(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
