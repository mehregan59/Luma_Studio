(()=>{var Tl={mode:"quote",contactEmail:"kontakt@revo3dprint.com",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};globalThis.Wind=(()=>{let n=2*Math.PI,t=S=>Math.round(S*100)/100,e=(S,A,D)=>{let k=U=>.5*(U*Math.hypot(U,D)+D*D*Math.asinh(U/D));return(k(A)-k(S))/D};function i(S){let{radius:A,core:D,height:k,tape:U,cut:H,bend:X,cy:J=0,mounts:ft=1,clipStep:ht=40,clear:K=5.25,turnCount:ct,sx:gt=1,sy:_t=1}=S,Et=D!=null,Tt=ct,Mt=Et?D:X+U/2+1,kt=U+(ft?Et?5:K:3),Nt=Et?(k-U)/Tt:(A-Mt)/Tt,z=at=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:Et,error:at});if(!Number.isInteger(Tt)||Tt<1||Tt>30)return z("Choose a whole turn count from 1 to 30.");if(D!=null&&D<X||Nt<kt)return z("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Kt=Math.max(256,256*Tt),Ht=at=>Array.from({length:Kt+1},(et,bt)=>{let rt=bt/Kt,pt=-Math.PI/2+n*Tt*(Et?rt:rt-1),lt=Et?Mt:Mt+Tt*at*rt;return[gt*lt*Math.cos(pt),J+_t*lt*Math.sin(pt),Et?Tt*at*rt:0,pt,Et?pt:pt-Math.atan2(at/n,lt)]}),Ut=at=>at.slice(1).reduce((et,bt,rt)=>et+Math.hypot(...bt.slice(0,3).map((pt,lt)=>pt-at[rt][lt])),0),Dt=Math.min(1e4,S.length),jt=Ut(Ht(kt)),Ct=Ut(Ht(Nt)),L=t(Math.floor((Math.min(Dt,Ct)+1e-7)/H)*H);if(!Number.isFinite(L)||L<jt-1e-4)return z("Selected turns need at least "+Math.ceil(jt/H)*H+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let M=kt,Y=Nt;for(let at=0;at<38;at++){let et=(M+Y)/2;Ut(Ht(et))<L?M=et:Y=et}let Z=(M+Y)/2,ot=Ht(Z),Q=[],ut=Math.min(13,L/6);if(ft){let at=Math.max(2,Math.ceil(L/ht)),et=1,bt=0;for(let rt=0;rt<at;rt++){let pt=ut+rt*(L-2*ut)/(at-1);for(;et<ot.length-1&&bt+Math.hypot(...ot[et].slice(0,3).map((At,Wt)=>At-ot[et-1][Wt]))<pt;)bt+=Math.hypot(...ot[et].slice(0,3).map((At,Wt)=>At-ot[et-1][Wt])),et++;let lt=ot[et-1],Ft=ot[et],wt=Math.hypot(...Ft.slice(0,3).map((At,Wt)=>At-lt[Wt])),Xt=(pt-bt)/wt;Q.push([lt[0]+Xt*(Ft[0]-lt[0]),lt[1]+Xt*(Ft[1]-lt[1]),lt[4]+Xt*(Ft[4]-lt[4]),lt[2]+Xt*(Ft[2]-lt[2])])}}return{points:ot,clips:Q,tower:Et,total:L,capacity:Math.floor(Ct),turns:Tt,pitch:t(Z),inner:Mt,outer:Et?Mt:Mt+Tt*Z,cy:J,rise:Et?Tt*Z:0,error:"",sparse:Z>30,name:Et?"Continuous helix":gt!==1||_t!==1?"Oval":"Centre-out spiral"}}function s(S){if(S.turnCount)return i(S);let{radius:A,core:D,height:k,tape:U,thick:H,length:X=2e3,cut:J=25,bend:ft=20,cy:ht=0,clear:K=5.25,mounts:ct=1,clipStep:gt=40}=S,_t=D!=null,Et=ft+U/2+1,Tt=U+(ct?K:3),Mt=Math.max(0,A||0),kt=_t?D:Et,Nt=Math.max(0,k-U),z=U+(ct?5:3),Kt=Math.max(0,Math.floor(_t?D<ft||!Nt?0:Nt*Math.hypot(n*kt,z)/z:Mt<=Et?0:e(Et,Mt,Tt/n))),Ht=Math.round(100*J),Ut=Ht>0?Math.floor(Math.min(1e4,X,Kt)*100/Ht)*Ht/100:0,Dt=Ut===0||Ut>Kt?"Space for "+Kt+" mm. "+(Ut?"A "+Ut+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!_t&&Mt<=Et&&(Dt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),_t&&D<ft&&(Dt="Core radius "+t(D)+" mm is below the selected "+ft+" mm minimum. Increase the diameter or change the light."),!Dt&&_t&&Ut<n*kt*.94&&(Dt="Too short for one wrap. Choose at least "+Math.ceil(n*kt)+" mm."),!Dt&&!_t&&Ut<Math.PI*Et*1.18&&(Dt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let jt=[],Ct=Dt?0:Ut,L=0,M=0,Y=0,Z=0;if(Ct&&_t)Z=Math.min(Nt,Ct*.29),M=Math.sqrt(Ct*Ct-Z*Z)/(n*kt),L=Z/M,Y=kt;else if(Ct){let ut=Tt,at=32;for(let et=0;et<28;et++){let bt=(ut+at)/2;e(Et,Mt,bt/n)>=Ct?ut=bt:at=bt}L=ut,ut=Et,at=Mt;for(let et=0;et<29;et++){let bt=(ut+at)/2;e(Et,bt,L/n)<Ct?ut=bt:at=bt}Y=(ut+at)/2,M=(Y-Et)/L}if(Ct){let ut=Math.max(96,Math.ceil(M*130),Math.ceil(Ct/3.2));for(let at=0;at<=ut;at++){let et=at/ut,bt=-Math.PI/2+n*M*(_t?et:et-1),rt=_t?kt:Et+(Y-Et)*et;jt.push([rt*Math.cos(bt),ht+rt*Math.sin(bt),et*Z,bt,_t?bt:bt-Math.atan2(L/n,rt)])}}let ot=[];if(ct&&jt.length){let ut=Math.max(2,Math.ceil(Ct/gt)),at=Math.min(13,Ct/6);for(let et=0;et<ut;et++){let bt=at+et*(Ct-2*at)/(ut-1),rt=L/n;if(_t){let Xt=bt/Ct,At=-Math.PI/2+n*M*Xt;ot.push([D*Math.cos(At),D*Math.sin(At),At,Xt*Z]);continue}let pt=Et,lt=Y;for(let Xt=0;Xt<30;Xt++){let At=(pt+lt)/2;e(Et,At,rt)<bt?pt=At:lt=At}let Ft=(pt+lt)/2,wt=-Math.PI/2+(Ft-Y)/rt;ot.push([Ft*Math.cos(wt),ht+Ft*Math.sin(wt),wt-Math.atan2(rt,Ft)])}}let Q=!Dt&&(M<1.2||L>30||!_t&&Y<Mt*.78||_t&&Z<Nt*.78);return{points:jt,clips:ot,tower:_t,total:Ut,capacity:Kt,turns:t(M),pitch:t(L),inner:kt,outer:Y,cy:ht,rise:Z,error:Dt,sparse:Q,name:_t?"Continuous helix":"Centre-out spiral"}}function r(S,A,D){let k=(U,H)=>[U[0]+Math.cos(U[4])*H,U[1]+Math.sin(U[4])*H];return[...S.map(U=>k(U,D)),...S.slice().reverse().map(U=>k(U,A))]}let a={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},o={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l=["Auto","Spiral","Oval","Serpentine","Cut & Join"],c=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],u=["No wire clips","Press-in clips","Locking covers"],p="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",f=S=>S?.joins?.length?S.runs.map((A,D)=>D+1+" \xB7 "+A.mm+" mm").join("   /   ")+". "+S.joins.length+" two-wire links \xB7 "+S.joins.map(A=>Math.ceil(d(A.path)-(S.join?2*S.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(S.join?2*S.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+u[S.wireHold]+".":"",d=S=>S.slice(1).reduce((A,D,k)=>A+Math.hypot(D[0]-S[k][0],D[1]-S[k][1]),0);function x(S,A){for(let D=1;D<S.length;D++){let k=S[D-1],U=S[D],H=Math.hypot(U[0]-k[0],U[1]-k[1]);if(A<=H&&H>1e-8){let X=Math.atan2(k[0]-U[0],U[1]-k[1]);return[k[0]+(U[0]-k[0])*A/H,k[1]+(U[1]-k[1])*A/H,0,X,X]}A-=H}return S.at(-1)}function y(S,A){let D=[S[0]];for(let k=1;k<S.length;k++){let U=S[k-1],H=S[k],X=Math.hypot(H[0]-U[0],H[1]-U[1]);if(A<X+1e-6){A>1e-4&&D.push(x([U,H],A));break}D.push(H),A-=X}return D}function m(S,A){if(A.error||A.tower)return A;A.runs??=[{points:A.points,mm:A.total}],A.joins??=[],A.plugW=S.plugW,A.plugL=S.plugL,A.join=S.join,A.wireHold=S.wireHold,A.mounts=S.mounts,A.clips=[];for(let D of A.runs){let k=D.mm,U=k<23?1:Math.max(2,Math.ceil(k/S.clipStep)),H=Math.min(13,k/4);if(S.mounts)for(let X=0;X<U;X++){let[J,ft,,,ht]=x(D.points,U===1?k/2:H+(k-2*H)*X/(U-1));A.clips.push([J,ft,ht])}}return A.entry=A.runs[0].points[0].slice(0,2),A.lead??=[A.entry,[0,A.entry[1]-S.tape/2-2]],A}function g(S,A,D){let{w:k,h:U,tape:H,bend:X,cut:J,spacing:ft,margin:ht,length:K,join:ct,plugW:gt,plugL:_t}=S,Et=D?([Z,ot])=>[-ot,Z]:Z=>Z,Tt=S.outline?.map(Et),Mt=(D?U:k)/2,kt=(D?k:U)/2,Nt=ht+Math.max(H/2+(S.mounts===2?4:S.mounts?2.45:.5),A&&ct?gt/2+2:0),z=A?(ct?_t:0)+Math.max(8,S.wireD+5+(S.wireHold===2?1.5:0)):0,Kt=2*(Mt-Nt-1),Ht=Math.max(ft,A?Math.max(16,2*(Nt-ht)+3):2*X);if(Kt<Ht)return;let Ut=new Map;function Dt(Z){if(Ut.has(Z))return Ut.get(Z);let ot=-kt,Q=kt;if(Tt){let at=[];for(let et=0;et<Tt.length;et++){let bt=Tt[et],rt=Tt[(et+1)%Tt.length];(bt[0]<=Z&&Z<rt[0]||rt[0]<=Z&&Z<bt[0])&&at.push(bt[1]+(rt[1]-bt[1])*(Z-bt[0])/(rt[0]-bt[0]))}at.sort((et,bt)=>et-bt),ot=Q=0;for(let et=1;et<at.length;et+=2)at[et]-at[et-1]>Q-ot&&(ot=at[et-1],Q=at[et])}let ut=[ot+Nt+z+(D?0:5),Q-Nt-z];return Ut.set(Z,ut),ut}function jt(Z,ot){let Q=-1/0,ut=1/0;for(let at=Math.floor(Z-Nt);at<=Math.ceil(ot+Nt);at++){let[et,bt]=Dt(at);Q=Math.max(Q,et),ut=Math.min(ut,bt)}return[Q,ut]}let Ct=(Z,ot,Q=0)=>D?[ot,-Z,0,Q-Math.PI/2,Q-Math.PI/2]:[Z,ot,0,Q,Q],L=Math.min(1e4,K),M=!A&&S.turnCount?S.turnCount+1:0,Y=Math.floor(Kt/Ht)+1;if(!(M>Y))for(let Z=M||Y;Z>=(M||2);Z--){let ot=Math.min(Kt/(Z-1),Ht*1.17),Q=ot/2,ut=Array.from({length:Z},(At,Wt)=>{let G=(Z-1-2*Wt)*Q,[mt,tt]=jt(G,G);return{x:G,lo:mt,hi:tt}}),at=0,et=[],bt=[],rt,pt=!1;if(A){if(ct&&S.plugH>S.clearHeight-.5)return;for(let mt=0;mt<Z-1;mt++){let tt=ut[mt],dt=ut[mt+1],yt=jt(dt.x,tt.x);mt%2?tt.lo=dt.lo=yt[0]:tt.hi=dt.hi=yt[1]}let At=Math.floor((L+1e-5)/J);if(At<Z)continue;let Wt=ut.map(mt=>Math.floor((mt.hi-mt.lo+1e-5)/J));if(Wt.some(mt=>mt*J<Math.max(12,ct?16:10))||(at=Wt.reduce((mt,tt)=>mt+tt,0)*J,at>L*1.3&&Z>2))continue;let G=At;for(let mt=0;mt<Z;mt++){let tt=ut[mt],dt=Math.min(Wt[mt],Math.floor(G/(Z-mt)));G-=dt;let yt=t(dt*J);if(yt<12){pt=!0;break}let Rt=(tt.hi+tt.lo-yt)/2,Ot=[Ct(tt.x,Rt),Ct(tt.x,Rt+yt)];if(mt%2){Ot.reverse();for(let We of Ot)We[4]+=Math.PI}if(et.push({points:Ot,mm:yt}),!mt)continue;let ie=et[mt-1].points.at(-1),de=Ot[0],ee=mt%2?1:-1,ve=(ct?_t:0)+5.5,De=(We,ii)=>[We[0]+(D?ii*ee:0),We[1]+(D?0:ii*ee)],dn=De(ie,ve),fn=De(de,ve),Je=[(dn[0]+fn[0])/2,(dn[1]+fn[1])/2,Math.atan2(fn[1]-dn[1],fn[0]-dn[0])-Math.PI/2];bt.push({path:[ie.slice(0,2),dn,fn,de.slice(0,2)],mid:Je,sockets:ct?[ie,de].map(We=>[...De(We,_t/2),D?-Math.PI/2:0]):[]})}if(pt)continue}else{let At=[],Wt=0;for(let mt=0;mt<Z;mt++){let tt=ut[mt],dt=ut[mt+1],yt=mt%2?-1:1,Rt=mt?At.at(-1):Ct(tt.x,tt.lo),Ot=yt===1?tt.hi:tt.lo;if(dt){let[ie,de]=jt(dt.x,tt.x);Ot=yt===1?de-Q:ie+Q}if(yt*(Ot-(D?Rt[0]:Rt[1]))<4){pt=!0;break}if(mt||At.push(Rt),At.push(Ct(tt.x,Ot,mt%2?Math.PI:0)),dt)for(let ie=1;ie<=96;ie++){let de=Math.PI*ie/96;At.push(Ct(tt.x-Q+Q*Math.cos(de),Ot+yt*Q*Math.sin(de),yt*de+(yt===1?0:Math.PI)))}dt&&(Wt=d(At))}if(pt)continue;at=d(At);let G=t(Math.floor((Math.min(L,at)+1e-7)/J)*J);if(M?G<Wt+4:G<Math.max(20,at*.56)||Z>2&&L<at*.92)continue;et=[{points:y(At,G),mm:G}]}let lt=t(et.reduce((At,Wt)=>At+Wt.mm,0)),Ft=et[0].points[0];rt=[Ft.slice(0,2)];let wt=Math.max(1,Math.ceil(Math.abs(Ft[0])/3));for(let At=0;At<=wt;At++){let Wt=Ft[0]*(1-At/wt),G=-S.h/2;if(S.outline){let mt=1/0;for(let tt=0;tt<S.outline.length;tt++){let dt=S.outline[tt],yt=S.outline[(tt+1)%S.outline.length];dt[0]!==yt[0]&&(Wt-dt[0])*(Wt-yt[0])<=0&&(mt=Math.min(mt,dt[1]+(yt[1]-dt[1])*(Wt-dt[0])/(yt[0]-dt[0])))}Number.isFinite(mt)&&(G=mt)}rt.push([Wt,G+4.4])}S.outline||(rt=[rt[0],rt[1],rt.at(-1)]);let Xt=Math.max(...et.flatMap(At=>At.points.map(Wt=>Math.max(Math.abs(Wt[0]),Math.abs(Wt[1])))));return{runs:et,joins:bt,lead:rt,total:lt,points:et[0].points,clips:[],capacity:t(at),outer:Xt,inner:0,cy:0,turns:A?0:Z-1,pitch:t(ot),horizontal:D,rows:Z,error:"",sparse:ot>45||Kt-(Z-1)*ot>ot||lt<at*.83,name:A?"Cut & Join":"Serpentine"}}}function C(S){let A={...a,...S},D=A.bend,k=A.cy||0;if(!Number.isInteger(A.turnCount)||A.turnCount<0||A.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(A.core!=null)return s(A);let U=A.margin-4+(A.mounts===2?2:0),H=A.radius-U;function X(ht){let K=ht?Math.max(1.05,Math.max(A.w,A.h)/Math.min(A.w,A.h)):1,ct=Math.min(K,Math.max(1,(H-3)/(D+1))),gt=A.w>=A.h?ct:1,_t=A.h>A.w?ct:1;if(ht&&ct<1.03)return;let Et=ht?(D+1)*ct:D,Tt=ht?Math.min(H,(A.w/2-A.tape/2-5-U)/gt,(A.h/2-A.tape/2-5-U)/_t):H;if(ht&&A.outline){let kt=5+U+A.tape/2;for(let[Nt,z]of A.outline)Tt=Math.min(Tt,Math.hypot(Nt/gt,(z-k)/_t)-kt)}let Mt=s({...A,bend:Et,radius:Tt,clear:A.mounts===2?9:5.25,...A.turnCount?{sx:gt,sy:_t}:{}});if(!Mt.error){if(ht&&!A.turnCount){let kt=Mt.points.map(([Kt,Ht])=>[gt*Kt,_t*(Ht-k)+k,0,0,0]),Nt=d(kt),z=d(Mt.points);if(Mt.total=t(Math.floor(Math.min(A.length,1e4,Nt)/A.cut)*A.cut),!Mt.total||Mt.total<Nt*.5)return;Mt.points=y(kt.reverse(),Mt.total);for(let Kt=0;Kt<Mt.points.length;Kt++){let Ht=Mt.points[Math.max(0,Kt-1)],Ut=Mt.points[Math.min(Kt+1,Mt.points.length-1)];Mt.points[Kt][4]=Math.atan2(Ht[0]-Ut[0],Ut[1]-Ht[1])}return Mt.capacity=Math.floor(Mt.capacity*Nt/z),Mt.outer=Math.max(...Mt.points.map(Kt=>Math.hypot(Kt[0],Kt[1]-k))),Mt.name="Oval",Mt.turns=t(Mt.turns*Mt.total/Nt),Mt}Mt.points.reverse();for(let kt of Mt.points)kt[4]+=Math.PI;if(A.turnCount)for(let kt=0;kt<Mt.points.length;kt++){let Nt=Mt.points[Math.max(0,kt-1)],z=Mt.points[Math.min(Mt.points.length-1,kt+1)];Mt.points[kt][4]=Math.atan2(Nt[0]-z[0],z[1]-Nt[1])}return Mt}}let J=A.kind==="round"?1:A.kind==="oval"?2:3,ft=A.routing?[A.routing]:[...new Set([J,3,1])];for(let ht of ft){let K=A.axis?[A.axis===2]:[A.w>A.h*1.25,A.w<=A.h*1.25];for(let ct of ht<3?[!1]:K){let gt=ht<3?X(ht===2):g(A,ht===4,ct);if(gt)return gt.style=ht,m(A,gt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:A.turnCount&&A.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":A.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let b=new WeakMap;function w(S,A,D,k){let U=b.get(S);if(!U){U=[];for(let X of S.runs){let J=Math.ceil(X.mm/3);for(let ft=0;ft<J;ft++)U.push([...x(X.points,(ft+.5)*X.mm/J).slice(0,2),X.mm/J])}b.set(S,U)}let H=0;for(let[X,J,ft]of U){let ht=k+(A-X)**2+(D-J)**2;H+=ft/(ht*Math.sqrt(ht))}return H}function _(S){return S.error||S.puck?S.error||S.name:S.name+" \xB7 "+S.total+" mm"+(S.joins?.length?" \xB7 "+S.runs.length+" sections":" in one piece")+(S.rows?" \xB7 "+S.rows+(S.horizontal?" rows":" columns"):" \xB7 "+S.turns+" turns")+" \xB7 "+S.pitch+" mm pitch"+(S.clips.length?" \xB7 "+S.clips.length+" mounts":" \xB7 adhesive only")}function T(S,A){return(A?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+f(A)+" "+p+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(S.mounts?c[S.mounts]+". Test a sample first. "+(S.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+S.clipLift+" mm headroom and "+S.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function R(S,A,D=1){if(!S.runs?.length)return"";let k=(H,X,J)=>'<polyline points="'+H.map(([ft,ht])=>t(ft)+","+t(-ht)).join(" ")+'" fill="none" stroke="'+X+'" stroke-width="'+J+'" stroke-linejoin="round"/>',U=k(S.lead,"#1ea7a4",2.7);for(let H of S.joins){U+=k(H.path,"#1ea7a4",2.8);for(let[X,J,ft]of H.sockets)U+='<rect x="'+-S.plugW/2+'" y="'+-S.plugL/2+'" width="'+S.plugW+'" height="'+S.plugL+'" fill="#758ca8" transform="translate('+X+" "+-J+") rotate("+-ft*180/Math.PI+')"/>';S.wireHold&&(U+='<circle cx="'+H.mid[0]+'" cy="'+-H.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let H of S.runs)U+=k(H.points,"#efaf50",A)+k(H.points,"#ffde95",A*.55);for(let[H,[X,J,ft]]of S.clips.entries())for(let ht of S.mounts===3?[H%2?-1:1]:[-1,1]){let K=[S.mounts===2?0:A/2-.45,A/2+1.6].map(ct=>[X+ht*ct*Math.cos(ft),J+ht*ct*Math.sin(ft)]);U+=k(K,"#7893aa",2.1)}return S.joins.length&&S.runs.forEach((H,X)=>{let J=H.points[0],ft=H.points.at(-1),ht=Math.min(8,Math.max(4,6/D));U+='<g transform="translate('+(J[0]+ft[0])/2+" "+-(J[1]+ft[1])/2+')"><circle r="'+ht+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+ht*1.35+'" y="'+.45*ht+'">'+(X+1)+"</text></g>"}),U}let F="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",O={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function h(S){return S?[[O.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[O.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[O.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[O.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let v="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",I="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function N(S,A,D=.32,k=.38){let U=S/2+.38,H=.1+A+D;return[[U,0],[U,H],[U-.38-k,H+.38+k],[U-.38-k,H+.63+k],[U+.08,H+1.8]].map(([X,J])=>[X,U+1.35,J])}return{flux:w,options:a,limits:o,layouts:l,mountNames:c,wireNames:u,details:f,diagram:R,alt:p,flat:C,plan:s,stripPoly:r,label:_,note:F,hardware:O,supplies:h,guide:v,caution:I,tab:N,fitting:T}})();var li={...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12},Be=["Halo","Orbit","Luna"],en=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],qe=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],nn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],Ys=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],ys=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function ze(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?ys[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var gn=Math.PI,El=n=>n*gn/180,ea=(n,t)=>[n*Math.cos(El(t)),n*Math.sin(El(t))],Ce=n=>+n.toFixed(2),_n="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function Ph(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),a=Math.max(1,Math.min(4,Math.ceil(t/100))),o=Math.max(1,Math.min(r,n.teaCount||a)),l=o>1?Math.max(s,Math.min(100,t/o,(e-12-s)/(o-1))):0;return{r:i,pitch:s,max:r,count:o,clipped:n.teaCount>r,centres:Array.from({length:o},(c,u)=>(2*u+1-o)*l/2)}}function Al(n){return n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}function Me(n){let t=n.shape===2,e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=t?n.tall:e?s:n.h,a=s/2,o=a+9,l=i?Math.max(58,a+(t?9:13)):Math.max(55,a+13),c=i?l:Math.max(56,r/2+13),u=l,p=-12.5,f=i?[53,115,180,245,307].map(v=>ea(l-(t?5.8:6.45),v)):[[-l+16,c-6.5],[l-16,c-6.5],[-l+16,-c+6.5],[l-16,-c+6.5],[-l+6.5,0]],d=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(v=>[...ea(l-5.8,v),v]):[[l-5.8,c-20,0],[l-5.8,-c+20,0],[-l+5.8,c-20,180],[-l+5.8,-c+20,180],[-l*.5,c-5.8,90],[l*.59,-c+5.8,270]];n.fastener||(f=[]);let x=t?n.tape:n.flatW,y=t?n.ledH:n.flatH,m=2.1+(n.kit||t?8:Math.max(8,y))+n.gap,g=m+1,C=g+n.edge+.23,b=C+3.45,w=26+p,_=w+r,T=a-n.edge,R=T-1.6,F=R-1-n.gap-n.ledH,O=n.kit===2?Ph(n,t?2*T:s,t?2*(T-5):s):null,h=O?{puck:!0,tea:!0,name:O.count+" \xD7 LED tea light"+(O.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:O.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&R-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:r,kind:e?"round":"rect",outline:e?Array.from({length:180},(v,I)=>ea(a,2*I)):null,clearHeight:m-2,radius:Math.min(s,r)/2-5-x/2,core:t?F+.21:null,height:r-24,tape:x,thick:y,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{tea:O,latches:d,tape:x,thick:y,lift:p,route:h,w:s,h:r,A:l,B:c,X:u,R:a,capA:o,tube:t,circle:e,round:i,posts:f,dz:m,D:g,C,F:b,zi:w,zt:_,ri:T,rd:R,rt:F,total:h.total,cutError:h.error,lightWidth:t?2*gn*T:s,lightHeight:r}}function ci(n,t=!1){let e=Me(n),{tube:i,circle:s,A:r,B:a,w:o,h:l,zt:c}=e,u=!i&&n.vertical&&!n.colour,p=i?o:u?Math.max(o,l+(s&&n.brace?3:0)):Math.max(o,l),f=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*a),d=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,x=Math.ceil(Math.max(p,t?0:Math.max(f,d))),y=x>256,m=x>244||n.colour&&l>144&&!s;return{large:y,near:m,span:x}}var Ui=["Classic","Balanced","Rich"];function Cl(n){return Ui[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function Rl(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],a=[2.98,3.8,4.7][t],o=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(u,p,f,d){let x=Math.max(u,p,f),y=n.ink,m=Math.pow(Math.max(0,1-x/207),1.48),g=r*Math.log((x+l)/(u+l)),C=a*Math.log((x+l)/(p+l)),b=o*Math.log((x+l)/(f+l));if(!t)g=Math.min(5,(m*4+g)*y*e),C=(m*2+C)*y*i,b=(m+b)*y*s;else{g=Math.min(5,g*y*e),C=Math.min(7,C*y*i),b=Math.min(7,b*y*s);let F=Math.max(0,7-g-C-b),O=Math.min(m*y,F/(4*e+2*i+s));g=Math.min(5,g+4*O*e),C+=2*O*i,b+=O*s}let w=7/Math.max(7,g+C+b),_=Math.min(5,Math.floor(g*w+d)),T=Math.max(_,Math.floor((g+C)*w+d)),R=Math.min(7,Math.floor((g+C+b)*w+d));return _+8*(T-_)+64*(R-T)}}var wn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,Ni=n=>Math.round(n*100),Gn=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function Pl(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function na(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:a=""}=n;if(i!==null&&!wn(i)||!Array.isArray(e)||!e.length||!e.every((x,y)=>x&&Number.isInteger(x.upToMm)&&x.upToMm>(y?e[y-1].upToMm:79)&&x.upToMm<=350&&wn(x.printAndAssembly)&&wn(x.colourExtra)))return null;let o={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let x of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(o[x]=n[x]??null,o[x]!==null&&!wn(o[x]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!wn(l)||!wn(c)||l+c>100)return null;Object.assign(o,{framePercent:l,standPercent:c});let{discountPercent:u=0,minimumPrice:p=0,roundTo90:f=!1,maxOrderMm:d=230}=n;if(!wn(d)||!d||!wn(u)||u>100||!wn(p)||typeof f!="boolean")return null;if(Object.assign(o,{discountPercent:u,minimumPrice:p,roundTo90:f,maxOrderMm:d}),typeof r=="string"&&(o.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!Pl(s))return null;o.contactEmail=s}else try{let x=new URL(a);if(x.protocol!=="https:"||x.username||x.password)return null;o.shopUrl=x.href}catch{return null}return o}function ia(n,t){let{w:e,h:i,stand:s,frame:r,shade:a,colour:o,power:l,holder:c,teaCount:u,total:p,problem:f}=t,d=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>d+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+d/10+" cm in any direction. This design is "+t.size.map(O=>+(O/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let x=n.tiers.find(O=>Math.max(e,i)<=O.upToMm);if(f||!x)return{reason:f||"This size needs an individual quote.",total:null,items:[]};let y=[];function m(O,h,v=""){y.push({label:O,value:h,note:v})}let g=Ni(x.printAndAssembly),C=Math.round(g*n.standPercent/100),b=a?0:Math.round(g*n.framePercent/100);m(a?"Shade & assembly":"Lithophane & assembly",g-C-b,"Up to "+x.upToMm+" mm"),r&&!a&&m("Printed frame",b,r),s&&m(s+" stand",C),o&&m("Full-colour lithophane",Ni(x.colourExtra));let w=y.reduce((O,h)=>O+h.value,0),_=(O,h,v=1,I="")=>m(O,h===null?null:v*Ni(h),I);if(l===0){let O=Math.max(1,Math.ceil(p/2e3));_(O+" \xD7 USB strip kit",n.stripAtCost,O,"2 m per kit with dimmer \xB7 "+Math.round(p)+" mm used");let h=t.route?.joins?.length||0;h&&(_(h+" \xD7 two-wire link",n.wireLinkAtCost??null,h,"Cut & Join"),t.route.join&&_(2*h+" \xD7 connector end",n.connectorAtCost??null,h*2,"Check compatibility"))}else if(l===1)_("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)_("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)_(u+" \xD7 LED tea light"+(u===1?"":"s"),n.teaAtCost,u,n.teaAtCost===null?"":Gn(Ni(n.teaAtCost))+" each \xB7 flameless");else if(l===3)m("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let T=y.some(O=>O.value===null),R=Math.round(w*(n.discountPercent??0)/100);R&&m("Discount",-R,n.discountPercent+"% off printing and assembly");let F=()=>y.reduce((O,h)=>O+(h.value??0),0);if(!T){let O=Ni(n.minimumPrice??0)-F();O>0&&m("Minimum price adjustment",O);let h=n.roundTo90?(90-F()%100+100)%100:0;h&&m("Rounding",h)}return{printing:w,items:y,incomplete:T,total:F(),reason:""}}function Il(n,t,e,i=!1,s){return ia(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?nn:en)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function sa(n,t,e){let i=t.tube?"\xD8 "+t.w+" \xD7 "+t.h:t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=Be[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+Ui[n.look]:"Monochrome",a=t.tea?"LED tea-light":(t.tube?nn:en)[n.stand],o=t.tea?[...new Set([...n.frame?[ze(n)[0]]:[],ze(n)[n.matchBase?0:n.standInk]])]:ze(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[qe[n.style]];n.style>=3&&(l.push(Ys[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(ys[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+o.join(", ")+")","Stand \u2013 "+a+(n.matchBase?"":" \xB7 "+ze(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+ze(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),{title:s,stand:a,colours:o,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:c}}function Ll(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":Gn(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+Gn(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+Gn(Ni(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function Dl(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!Pl(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Ul(n){let t=Object.fromEntries(Object.keys(li).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var Gt=n=>document.getElementById(n),Nl=new URL(document.baseURI).protocol==="file:";async function Ih(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=/\/Luma_Studio[^/]*\.html$/i.test(new URL(document.baseURI).pathname)?"./docs/settings.json":"./settings.json",i=await fetch(e,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!i.ok)throw Error("Settings unavailable");return na(await i.json())}catch{return null}finally{clearTimeout(t)}}var Lh=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>'];function Dh(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${Lh[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function ra(n,t){let e=Gt("quote"),i=Nl?na(Tl):null,s=!1,r=({p:u,d:p,problem:f,spec:d,size:x})=>d?ia(i,d):Il(i,u,p,f,x);function a({p:u,d:p,housing:f,design:d=sa(u,p,f),print:x},y){Gt("backPrint").hidden=!x&&!Gt("printFiles");let m=Ll(d,y,Gt("offer").value),g=globalThis.I18n?globalThis.I18n.mail(m):m;Gt("quoteText").textContent=g,Gt("lampIcon").hidden=!u,u&&(Gt("lampIcon").innerHTML=Dh(u.shape)),Gt("lampIcon").style.color=d.colours[0],Gt("orderTitle").textContent=d.title,Gt("orderPicture").textContent=d.picture+(d.stand?" \xB7 "+d.stand+" stand":""),Gt("orderFinish").textContent=d.finish,Gt("inkChips").replaceChildren(...d.colours.map(_=>{let T=document.createElement("i");return T.style.backgroundColor=_,T.title=_,T})),Gt("breakdown").hidden=!!y.reason,Gt("byRequest").hidden=!y.reason,Gt("quoteWhy").textContent=y.reason,Gt("byRequest").querySelector("h3").textContent=y.blocked||"Individual quote";for(let _ of e.querySelectorAll("#offerField,.attachments,#contactBox,#requestDetails,.terms"))_.hidden=!!y.blocked;if(!y.reason){let _=y.items.map(({label:T,value:R,note:F})=>{let O=document.createElement("div"),h=document.createElement("div"),v=document.createElement("b");if(O.className="costRow",h.textContent=T,F){let I=document.createElement("small");I.textContent=F,h.append(I)}return v.textContent=R===null?"On request":Gn(R),O.append(h,v),O});Gt("breakdown").replaceChildren(..._,Gt("grandTotal").parentElement),Gt("estimateTitle").textContent=y.incomplete?"Known subtotal":"Rough estimate",Gt("grandTotal").textContent=Gn(y.total)}Gt("quoteTime").hidden=!i.leadTime,Gt("quoteTime").textContent=i.leadTime;let C=Gt("makeContact"),b=i.mode==="shop",w=b?i.shopUrl:Dl(i,d,g);C.hidden=!w,w?C.href=w:C.removeAttribute("href"),b?C.target="_blank":C.removeAttribute("target"),Gt("attachmentTitle").textContent=b||!w?"Two files for your custom lamp":"Please attach two files to your email",C.textContent=b?"Visit external shop \u2197":"Request a quote by email \u2197",Gt("howTo").textContent=b?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":w?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}function o(){if(Gt("maker")&&(Gt("maker").hidden=!i||s),Gt("miniMaker")&&(Gt("miniMaker").hidden=!i||!s),Gt("priceButton")&&(Gt("priceButton").hidden=!i),Gt("printChoice")&&(Gt("printChoice").hidden=!i),!i)return;let u=n(),p=r(u),f=p.blocked?p.blocked:p.reason?"Quote":(p.incomplete?"From ":"")+Gn(p.total);for(let d of document.querySelectorAll("[data-price]"))d.textContent!==f&&(d.textContent=f);Gt("priceButton")?.setAttribute("aria-label",p.blocked?p.blocked:p.reason?"Request an individual quote":"Estimate price \xB7 "+f);for(let d of document.querySelectorAll("[data-action-text]"))d.textContent=p.blocked?"See size limit":p.reason?"Individual quote":"View estimate";for(let d of document.querySelectorAll("[data-estimate],#freeFiles"))d.disabled=u.busy;e.open&&a(u,p)}function l(){if(!i||n().busy)return;let u=n();a(u,r(u)),Gt("fileStatus").textContent="",Gt("requestDetails").open=!1,Gt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function c(){e.open&&e.close(),n().print?n().print():Gt("printFiles").click()}return Gt("foldMaker")&&(Gt("foldMaker").onclick=()=>{s=!0,o(),Gt("miniMaker").focus()}),Gt("freeFiles")&&(Gt("freeFiles").onclick=c),Gt("backPrint").onclick=c,Gt("offer").oninput=o,Gt("backEdit").onclick=Gt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",u=>{u.target.closest("[data-estimate]")&&l()}),Gt("exportSettings").onclick=()=>{let{p:u,d:p,housing:f,spec:d,json:x}=n(),y=d?"Luma_Design.json":"Luma_"+sa(u,p,f).title.split(" ")[0]+"_"+p.w+"x"+p.h+"_Settings.json";t(y,new Blob([d?x():Ul(u)],{type:"application/json"})),Gt("fileStatus").textContent="Downloaded "+y+". The photo is separate."},Gt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(Gt("quoteText").textContent),Gt("quoteStatus").textContent="Request copied."}catch{Gt("requestDetails").open=!0;let u=Gt("quoteText"),p=window.getSelection();u.focus(),p.selectAllChildren(u),Gt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},Gt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([Gt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},Nl||Ih().then(u=>{i=u,!i&&u===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),o()}),o}var Fl=[[0,"Shape"],[1,"Picture"],[2,"Finish"],[6,"Stand"],[4,"Lighting"],[5,"Build"],[3,"Print"]];function aa(n,t){return(n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((i,s)=>i?[[s,i]]:[])}function oa(n,t,e){return aa(t,e).some(([i])=>i===n)?n:0}function qs(n,t,e,i,s,r,a){let o=e,l=1;for(a[t+o]=1;o<i;){let c=Math.min(i,o+r),u=n[t+o],p=o+1,f=-1/0,d=1/0;for(let x=p;x<=c;x++){let y=x-o,m=n[t+x]-u,g=m/y;if(g>=f&&g<=d&&(p=x),f=Math.max(f,(m-s)/y),d=Math.min(d,(m+s)/y),f>d)break}a[t+p]=1,l++,o=p}return l}function Ol(n,t,e,i){let{m:s,n:r,doses:a}=n,o=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),c=new Uint8Array(o*l);for(let p=0;p<l;p++)for(let f=0;f<o;f++){let d=3*(p*i*s+f*e),x=a[d+t];x&&(c[p*o+f]=8*((t?a[d]:0)+(t>1?a[d+1]:0))+x)}let u=null;for(let p=0;p<5;p++){let f=c.slice(),d=[];for(let x=0;x<l;x++)for(let y=0;y<o;y++){let m=x*o+y,g=f[m];if(g===0)continue;let C=1;for(;y+C<o&&f[m+C]===g;)C++;let b=C,w=1,_=C;for(let T=1;x+T<l&&f[m+T*o]===g;T++){let R=1;for(;R<C&&f[m+T*o+R]===g;)R++;if(p===0&&R<C)break;C=R;let F=(T+1)*C;(p===1||F>_||F===_&&p===3)&&(b=C,w=T+1,_=F)}if(p===4){for(b=1;y+b<o&&f[m+b]===g;)b++;for(w=1;x+w<l;){let T=m+w*o;if(y&&f[T-1]===g||y+b<o&&f[T+b]===g)break;let R=0;for(;R<b&&f[T+R]===g;)R++;if(R<b)break;w++}}for(let T=0;T<w;T++)f.fill(0,m+T*o,m+T*o+b);d.push(y*e,y+b===o?s:(y+b)*e,x*i,x+w===l?r:(x+w)*i,g)}(u===null||d.length<u.length)&&(u=d)}return u}function Zs(n,t,e,i){let{m:s,n:r,u:a,v:o,z:l}=t,c=n.shape===1,u=s+1,p=a/s,f=Math.max(2,Math.floor(.62/p)),d=.006,x=new Uint8Array(l.length),y=new Int32Array(r+1),m=new Int32Array(r+1),g=I=>c?a*.5*Math.sqrt(Math.max(0,1-(2*I/r-1)**2)):a*.5,C=0;for(let I=0;I<=r;I++){let N=g(I),S=I*u;if(y[I]=C,N<1e-5){m[I]=C++;continue}let A=c?Math.floor((.5-N/a)*s+1e-4):0,D=s-A;if(n.compact){let J=c&&D-A>2?1:0;J&&(x[S+A]=x[S+D]=1,C+=2),C+=qs(l,S,A+J,D-J,.01,Math.max(1,Math.floor(1.6/p)),x),m[I]=C-1;continue}let k=A,U=0,H=-1/0,X=1/0;x[S+A]=1,C++;for(let J=A+1;J<=D;J++){let ft=J-k,ht=l[S+J]-l[S+k],K=ht/ft;ft>1&&(K<H||K>X||ft>f||c&&(J===A+2||J===D))&&(k=J-1,x[S+k]=1,C++,H=-1/0,X=1/0),U=l[S+J]-l[S+k],H=Math.max(H,(U-d)/(J-k)),X=Math.min(X,(U+d)/(J-k))}x[S+D]=1,m[I]=C++}let b=[];for(let I=y[0];I<=m[0];I++)b.push(I);for(let I=1;I<r;I++)b.push(m[I]);for(let I=m[r];I>=y[r];I--)b.push(I);for(let I=r-1;I>0;I--)b.push(y[I]);let w=b.length,_=new Float32Array(3*(C+(i?3:1)*w+1)),T=new Uint32Array(3*(2*C+(i?6:2)*w-2)),R=0,F=0;function O(I,N,S){_[R++]=I,_[R++]=N,_[R++]=e+S}function h(I,N,S){T[F++]=I,T[F++]=N,T[F++]=S}for(let I=0;I<=r;I++){let N=g(I),S=o*(I/r-.5),A=I*u;if(N<1e-5)O(0,S,l[A+(s>>1)]);else for(let X=0;X<=s;X++){if(!x[A+X])continue;let J=Math.max(-N,Math.min(N,(X/s-.5)*a));O(J,S,l[A+X])}if(I===0)continue;let D=y[I-1],k=y[I],U=m[I-1],H=m[I];for(;D<U||k<H;)k===H||D<U&&_[3*(D+1)]-_[3*k]<=_[3*(k+1)]-_[3*D]?(h(D,D+1,k),D++):(h(D,k+1,k),k++)}if(i){let I=0;for(let N of[Math.min(.11,n.band*.25),n.band]){let S=R/3;for(let A=0;A<w;A++){let D=3*b[A];O(_[D]*((a+2*N)/(a+2*I)),_[D+1]*((o+2*N)/(o+2*I)),n.edge)}for(let A=0;A<w;A++){let D=(A+1)%w;h(b[A],S+A,S+D),h(b[A],S+D,b[D])}for(let A=0;A<w;A++)b[A]=S+A;I=N}}let v=R/3;for(let I of b)O(_[3*I],_[3*I+1],0);O(0,0,0);for(let I=0;I<w;I++){let N=(I+1)%w;h(b[I],v+I,v+N),h(b[I],v+N,b[N]),h(v+w,v+N,v+I)}if(R!==_.length||F!==T.length)throw Error("Relief triangulation failed.");return{v:_,t:T}}function kl(n,t,e,i,s){if(t.tube)return Uh(n,t,e,i,s);let{w:r,h:a,R:o,circle:l,D:c}=t,u=new Float32Array((e+1)*(i+1));for(let p=0;p<=i;p++){let f=p/i;for(let d=0;d<=e;d++){let x=d/e,y=l?o-Math.hypot((x-.5)*r,(f-.5)*a):Math.min(r*Math.min(x,1-x),a*Math.min(f,1-f));u[p*(e+1)+d]=s(x,f,y)}}return Zs(n,{m:e,n:i,u:r,v:a,z:u},c,!1)}function Uh(n,t,e,i,s){let{ri:r,zi:a,h:o}=t,l=i+1,c=new Float32Array(e*l),u=new Uint8Array(c.length),p=new Uint32Array(e+1),f=Math.max(2,Math.floor(.82*i/o)),d=.006,x=0;for(let w=0;w<e;w++){let _=w*l;p[w]=x;let T=0,R=-1/0,F=1/0;u[_]=1,x++,c[_]=n.edge;for(let O=1;O<=i;O++){let h=O/i,v=s(w/e,h,o*Math.min(h,1-h)),I=Math.max(0,o*(1-h)-n.band);if(c[_+O]=O===i?n.edge:Math.min(c[_+O-1]+.92*o/i,Math.max(v,n.edge-.92*I)),n.compact)continue;let N=O-T,S=(c[_+O]-c[_+T])/N;N>1&&(S<R||S>F||N>f)&&(T=O-1,u[_+T]=1,x++,R=-1/0,F=1/0);let A=c[_+O]-c[_+T];R=Math.max(R,(A-d)/(O-T)),F=Math.min(F,(A+d)/(O-T))}n.compact?x+=qs(c,_,0,i,.01,Math.max(1,Math.floor(1.6*i/o)),u)-1:(u[_+i]=1,x++)}p[e]=x;let y=new Float32Array(3*(x+2*e)),m=new Uint32Array(3*(2*x+4*e)),g=0,C=0,b=(w,_,T)=>{m[C++]=w,m[C++]=_,m[C++]=T};for(let w=0;w<e;w++){let _=2*Math.PI*(w/e-.5),T=Math.sin(_),R=-Math.cos(_);for(let F=0;F<=i;F++)if(u[w*l+F]){let O=r+c[w*l+F];y[g++]=O*T,y[g++]=O*R,y[g++]=a+o*F/i}for(let F=0;F<2;F++){let O=3*(x+w+e*F);y[O]=r*T,y[O+1]=r*R,y[O+2]=a+F*o}}for(let w=0;w<e;w++){let _=(w+1)%e,T=p[w+1]-1,R=p[_+1]-1,F=x+w,O=x+_,h=p[w],v=p[_];for(b(h,F,O),b(h,O,v),b(R,O+e,F+e),b(R,F+e,T),b(F,F+e,O),b(O,F+e,O+e);h<T||v<R;)v===R||h<T&&y[3*(h+1)+2]-y[3*v+2]<=y[3*(v+1)+2]-y[3*h+2]?(b(h,v,h+1),h++):(b(h,v,v+1),v++)}if(C!==m.length)throw Error("Sleeve triangulation failed.");return{v:y,t:m}}function Tn(n,t=!1){let e=Me(n),i=e.w-2*n.band,s=e.h-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function $s(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function la(n,t,e=!1,i=null){if(n.shape===2||n.vertical)throw Error("Colour pictures must be flat.");let s=i||Tn(n,e),{m:r,n:a,u:o,v:l}=s,[c,u]=$s(n,s),p=new Uint8Array(r*a*3),f=t.rgb,d=new Float32Array((r+1)*(a+1));if(!f)throw Error("Choose a colour picture.");let x=Rl(n),{ox:y=0,oy:m=0,full:g=s}=s,C=(t.w-1)/g.m,b=(t.h-1)/g.n,w=Int32Array.from({length:r+1},(F,O)=>3*Math.round((O+y)*C)),_=Int32Array.from({length:a+1},(F,O)=>3*t.w*Math.round((g.n-O-m)*b));for(let F=0;F<=a;F++)for(let O=0;O<=r;O++){let h=_[F]+w[O],v=f[h],I=f[h+1],N=f[h+2],S=(.72*Math.max(v,I,N)+.28*(.2126*v+.7152*I+.0722*N))/255;d[F*(r+1)+O]=n.lo+(n.hi-n.lo)*(1-S)}let T=n.blend??.78;function R(F,O){F+=y,O+=m;let h=n.cluster?2:1,v=Math.imul(Math.floor(F/(c*h))+4099*Math.floor(O/(u*h))+57,73244475);return v=Math.imul(v^v>>>16,73244475),.5+((v>>>0)/4294967296-.5)*T}for(let F=0,O;F<a;F=O){O=F+2*u>a?a:F+u;let h=n.shape===1?(Math.max(Math.abs(F-a/2),Math.abs(O-a/2))*2/a)**2:0;for(let v=0,I;v<r;v=I){if(I=v+2*c>r?r:v+c,n.shape===1&&(Math.max(Math.abs(v-r/2),Math.abs(I-r/2))*2/r)**2+h>1)continue;let N=0,S=0,A=0;for(let J=F;J<=O;J++){let ft=J===F||J===O?.5:1;for(let ht=v;ht<=I;ht++){let K=ht===v||ht===I?ft*.5:ft,ct=_[J]+w[ht];N+=f[ct]*K,S+=f[ct+1]*K,A+=f[ct+2]*K}}let D=1/((I-v)*(O-F));N*=D,S*=D,A*=D;let k=x(N,S,A,R(v,F)),U=k&7,H=k>>3&7,X=k>>6;for(let J=F;J<O;J++)for(let ft=v;ft<I;ft++){let ht=(J*r+ft)*3;p[ht]=U,p[ht+1]=H,p[ht+2]=X}}}return{m:r,n:a,u:o,v:l,z:d,doses:p}}function zl(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),a=Math.min(n.n,Math.max(0,n.n*e)),o=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(a)),c=(l*n.m+o)*3;i[s]=n.doses[c],i[s+1]=n.doses[c+1],i[s+2]=n.doses[c+2];let u=l*(n.m+1)+o,p=r-o,f=a-l,d=n.m+1,x=n.z;return(x[u]*(1-p)+x[u+1]*p)*(1-f)+(x[u+d]*(1-p)+x[u+d+1]*p)*f}function Nh(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],a=[];for(let l of[t,t+n.edge])for(let c of[0,s])r.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function o(l,c,u,p){a.push(l,c,u,u,p,l)}for(let l=0;l<4;l++){let c=(l+1)%4;o(l,c,c+8,l+8),o(l+4,l+12,c+12,c+4),o(l,l+4,c+4,c),o(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(a)}}function Bl(n,t,e,i){let{m:s,n:r,u:a,v:o,doses:l}=n,c=t.compact?Ol(n,e,...$s(t,n)):[],u=t.shape===1;if(!t.compact){let y=new Map;for(let m=0;m<r;m++){let g=new Map,C=-1,b=-1;for(let w=0;w<=s;w++){let _=(w+m*s)*3,T=0;if(w<s&&l[_+e]&&(!u||((Math.abs(w+.5-s/2)+.5)*2/s)**2+((Math.abs(m+.5-r/2)+.5)*2/r)**2<=1)&&(T=8*((e?l[_]:0)+(e>1?l[_+1]:0))+l[_+e]),b!==T){if(C>=0&&b>0){let R=(C*(s+1)+w)*64+b,F=y.get(R);F!==void 0?c[F+3]=m+1:(F=c.length,c.push(C,w,m,m+1,b)),g.set(R,F)}b=T,C=w}}y=g}}let p=c.length/5;if(!p)return null;let f=new Float32Array(p*24),d=new Uint32Array(p*36),x=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let y=0;y<p;y++){let m=y*5,g=a*(c[m]/s-.5),C=a*(c[m+1]/s-.5),b=o*(c[m+2]/r-.5),w=o*(c[m+3]/r-.5),_=c[m+4],T=i+.2+(_>>3)*.1,R=T+_%8*.1;f.set([g,b,T,C,b,T,C,w,T,g,w,T,g,b,R,C,b,R,C,w,R,g,w,R],24*y);for(let F=0;F<36;F++)d[y*36+F]=8*y+x[F]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:f,t:d}}function Vl(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(Nh(n,i));for(let r=0;r<3;r++)if(n.lazy){let a=r;for(;a<t.doses.length&&!t.doses[a];)a+=3;a<t.doses.length&&s.push({idx:r+1,make:()=>Bl(t,n,r,i)})}else{let a=Bl(t,n,r,i);a&&s.push(a)}return s}function xn(n,t=!1){if(n.colour&&!t){let u=Tn(n);return{m:u.m,n:u.n,step:u.u/u.m,limited:!1}}let e=Me(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,a=Math.max(.06,n.pitch),o=Math.max(a,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/o)),c=Math.max(16,Math.floor(s/o));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:o>a+5e-6}}function Hl(n,t,e=!1,i=!0){let{h:s,w:r,R:a,ri:o,D:l,zi:c,circle:u,tube:p}=Me(n),{m:f,n:d}=xn(n,e),x,y,m=0,g=0,C=!!n.colour;if(C&&!e){let N=la(n,t),S=Zs(n,N,l,u||!i),A=i?Vl(n,N,S,l):[{idx:3,...S}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:S,pieces:A}}let b=C?new Uint8Array((f+1)*(d+1)*3):null,w=(N,S)=>Math.max(0,Math.min(t.w-1,Math.round(N*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-S)*(t.h-1)))),_=C?la(n,t,!0):null;if(C&&(n.shape===2||n.vertical))throw Error("Colour is available for flat prints only.");function T(N,S,A){if(A<=n.band+1e-4)return n.edge;if(C)return zl(_,(N-.5)*r/_.u+.5,(S-.5)*s/_.v+.5,b,m);let D=t.p[w(N,S)]/255,k=n.lo+(1-D)*(n.hi-n.lo);return n.edge+(k-n.edge)*Math.min(1,(A-n.band)/(p?.85:Math.max(.115,n.pitch)))}if(!C&&!e&&(n.compact||f*d>36e5)){let N=kl(n,Me(n),f,d,T);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:N,pieces:[{idx:3,...N}]}}let R=(N,S,A)=>(x[m++]=N,x[m++]=S,x[m++]=A,m/3-1),F=(N,S,A)=>{y[g++]=N,y[g++]=S,y[g++]=A},O=(N,S,A,D)=>{F(N,A,D),F(N,D,S)},h=[];if(u){let N=Math.ceil(f/2),S=Array.from({length:N},(H,X)=>4*Math.ceil(gn*(X+1)*.5)),A=S.reduce((H,X)=>H+X,0),D=S[N-1];x=new Float32Array(3*(2+A+D)),y=new Uint32Array(3*(2*A+2*D)),R(0,0,l+T(.5,.5,a));let k=0,U=0;for(let H=0;H<N;H++){let X=m/3,J=a*(H+1)/N,ft=S[H];for(let ht=0;ht<ft;ht++){let K=2*gn*ht/ft,ct=J*Math.cos(K),gt=J*Math.sin(K);R(ct,gt,l+T(ct/r+.5,gt/r+.5,a-J))}if(H){let ht=0,K=0;for(;ht<U||K<ft;)(K+1)*U<=(ht+1)*ft?(F(k+ht%U,X+K%ft,X+(K+1)%ft),K++):(F(k+ht%U,X+K%ft,k+(ht+1)%U),ht++)}else for(let ht=0;ht<ft;ht++)F(0,X+ht,X+(ht+1)%ft);U=ft,k=X}for(let H=0;H<D;H++)h.push(k+H)}else{let N=p?new Float64Array(f):null,S=p?f:f+1,A=2*(f+d),D=S*(d+1)+(p?2*f:A+1);x=new Float32Array(D*3),y=new Uint32Array(3*(2*f*d+(p?6*f:3*A)));for(let k=0;k<=d;k++)for(let U=0;U<S;U++){let H=U/f,X=k/d;if(p){let J=T(H,X,s*Math.min(X,1-X)),ft=Math.max(0,s*(1-X)-n.band),ht=k?Math.min(N[U]+.92*s/d,Math.max(J,n.edge-.92*ft)):n.edge;N[U]=ht;let K=2*gn*(H-.5),ct=o+ht;R(ct*Math.sin(K),-ct*Math.cos(K),c+X*s)}else R((H-.5)*r,(X-.5)*s,l+T(H,X,Math.min(r*Math.min(H,1-H),s*Math.min(X,1-X))));if(k<d&&U<f){let J=k*S+U,ft=k*S+(U+1)%S;F(J,ft,J+S),F(ft,ft+S,J+S)}}if(p){let k=m/3;for(let U=0;U<2;U++)for(let H=0;H<f;H++){let X=2*gn*(H/f-.5);R(o*Math.sin(X),-o*Math.cos(X),c+U*s)}for(let U=0;U<f;U++){let H=(U+1)%f,X=k+U,J=k+H;O(U,H,X,J),O(d*f+H,d*f+U,J+f,X+f),F(X,X+f,J),F(J,X+f,J+f)}}else{for(let k=0;k<f;k++)h.push(k);for(let k=0;k<d;k++)h.push(k*S+f);for(let k=f;k>0;k--)h.push(d*S+k);for(let k=d;k>0;k--)h.push(k*S)}}if(!p){let N=m/3;for(let A of h)R(x[3*A],x[3*A+1],l);let S=R(0,0,l);for(let A=0;A<h.length;A++){let D=(A+1)%h.length;O(h[A],h[D],N+A,N+D),F(S,N+D,N+A)}}if(m!==x.length||g!==y.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:x,t:y,ink:b},pieces:[{idx:3,v:x,t:y}]}}function ca(n){let t=xn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=xn({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,a=e/(s.m*s.n),o=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||a>2||n.pitch===.06;return{n:e,heavy:l,mem:o,ratio:a,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function js(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...vs(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Fi="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",hi=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function vs(n){let t=Me(n);return t.tea?[["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",qe[n.style]],["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?nn:en)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,hi(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function bs(n){let t=Me(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,_n],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var Ms=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function ha(n,t,e){let i=Me(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${Be[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${Be[n.shape]}</h1>${i.tea?"<p>"+_n+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:hi(i.tube)} \u2197</a><p>${Fi}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([a,o,l])=>a.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*o:-o).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([a,o,l])=>`<g fill="#295656" transform="translate(${a} ${-o}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${bs(n).map(([a,,o],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${Ms(a)}</b> \xB7 ${Ms(o)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${vs(n).map(([,a,o,l])=>`<tr><td>${a?a+" \xD7":""} ${Ms(o)}</td><td>${Ms(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${Ms(t)}</pre></html>`}var Ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fh=0,Gl=1,Oh=2;var Gc=1,kh=2,In=3,Qn=0,Le=1,Ln=2,Kn=0,Qi=1,Wl=2,Xl=3,Yl=4,Bh=5,xi=100,zh=101,Vh=102,Hh=103,Gh=104,Wh=200,Xh=201,Yh=202,qh=203,Ha=204,Ga=205,Zh=206,$h=207,jh=208,Kh=209,Jh=210,Qh=211,tu=212,eu=213,nu=214,Wa=0,Xa=1,Ya=2,is=3,qa=4,Za=5,$a=6,ja=7,Wc=0,iu=1,su=2,Jn=0,ru=1,au=2,ou=3,lu=4,cu=5,hu=6,uu=7;var Xc=300,ss=301,rs=302,Ka=303,Ja=304,Yr=306,Qa=1e3,Mi=1001,to=1002,je=1003,du=1004;var Ks=1005;var ln=1006,ua=1007;var bi=1008;var Fn=1009,Yc=1010,qc=1011,Ds=1012,il=1013,Si=1014,Dn=1015,zs=1016,sl=1017,rl=1018,as=1020,Zc=35902,$c=1021,jc=1022,cn=1023,Kc=1024,Jc=1025,ts=1026,os=1027,Qc=1028,al=1029,th=1030,ol=1031;var ll=1033,yr=33776,vr=33777,Mr=33778,br=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,_o=37816,xo=37817,yo=37818,vo=37819,Mo=37820,bo=37821,Sr=36492,So=36494,wo=36495,eh=36283,To=36284,Eo=36285,Ao=36286;var Tr=2300,Co=2301,da=2302,ql=2400,Zl=2401,$l=2402;var fu=3200,pu=3201;var nh=0,mu=1,vn="",$e="srgb",ni="srgb-linear",cl="display-p3",qr="display-p3-linear",Er="linear",pe="srgb",Ar="rec709",Cr="p3";var Oi=7680;var jl=519,gu=512,_u=513,xu=514,ih=515,yu=516,vu=517,Mu=518,bu=519,Kl=35044;var Jl="300 es",Un=2e3,Rr=2001,On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=1234567,Ps=Math.PI/180,Us=180/Math.PI;function ps(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function hl(n,t){return(n%t+t)%t}function Su(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wu(n,t,e){return n!==t?(e-n)/(t-n):0}function Is(n,t,e){return(1-e)*n+e*t}function Tu(n,t,e,i){return Is(n,t,1-Math.exp(-e*i))}function Eu(n,t=1){return t-Math.abs(hl(n,t*2)-t)}function Au(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ru(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pu(n,t){return n+Math.random()*(t-n)}function Iu(n){return n*(.5-Math.random())}function Lu(n){n!==void 0&&(Ql=n);let t=Ql+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Du(n){return n*Ps}function Uu(n){return n*Us}function Nu(n){return(n&n-1)===0&&n!==0}function Fu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ou(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ku(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),p=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*x,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*x,o*c);break;case"ZYZ":n.set(l*x,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ki(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ue(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sh={DEG2RAD:Ps,RAD2DEG:Us,generateUUID:ps,clamp:Ie,euclideanModulo:hl,mapLinear:Su,inverseLerp:wu,lerp:Is,damp:Tu,pingpong:Eu,smoothstep:Au,smootherstep:Cu,randInt:Ru,randFloat:Pu,randFloatSpread:Iu,seededRandom:Lu,degToRad:Du,radToDeg:Uu,isPowerOfTwo:Nu,ceilPowerOfTwo:Fu,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:ku,normalize:Ue,denormalize:Ki},Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],f=i[2],d=i[5],x=i[8],y=s[0],m=s[3],g=s[6],C=s[1],b=s[4],w=s[7],_=s[2],T=s[5],R=s[8];return r[0]=a*y+o*C+l*_,r[3]=a*m+o*b+l*T,r[6]=a*g+o*w+l*R,r[1]=c*y+u*C+p*_,r[4]=c*m+u*b+p*T,r[7]=c*g+u*w+p*R,r[2]=f*y+d*C+x*_,r[5]=f*m+d*b+x*T,r[8]=f*g+d*w+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,f=o*l-u*r,d=c*r-a*l,x=e*p+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=p*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new te;function rh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bu(){let n=Pr("canvas");return n.style.display="block",n}var tc={};function wr(n){n in tc||(tc[n]=!0,console.warn(n))}function zu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Vu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ec=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nc=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ss={[ni]:{transfer:Er,primaries:Ar,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[$e]:{transfer:pe,primaries:Ar,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[qr]:{transfer:Er,primaries:Cr,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(nc),fromReference:n=>n.applyMatrix3(ec)},[cl]:{transfer:pe,primaries:Cr,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(nc),fromReference:n=>n.applyMatrix3(ec).convertLinearToSRGB()}},Gu=new Set([ni,qr]),le={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Gu.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Ss[t].toReference,s=Ss[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Ss[n].primaries},getTransfer:function(n){return n===vn?Er:Ss[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Ss[t].luminanceCoefficients)}};function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ki,Ro=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ki===void 0&&(ki=Pr("canvas")),ki.width=t.width,ki.height=t.height;let i=ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wu=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ma(s[a].image)):r.push(ma(s[a]))}else r=ma(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ma(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xu=0,Ge=class n extends On{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=ln,a=bi,o=cn,l=Fn,c=n.DEFAULT_ANISOTROPY,u=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ps(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qa:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qa:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Xc;Ge.DEFAULT_ANISOTROPY=1;var ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],f=l[1],d=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,w=(d+1)/2,_=(g+1)/2,T=(u+f)/4,R=(p+y)/4,F=(x+m)/4;return b>w&&b>_?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=R/i):w>_?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=F/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=R/r,s=F/r),this.set(i,s,r,e),this}let C=Math.sqrt((m-x)*(m-x)+(p-y)*(p-y)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(p-y)/C,this.z=(f-u)/C,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends On{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ge(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ir(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Po{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lr=class extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends Ge{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],f=r[a+0],d=r[a+1],x=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=y;return}if(p!==y||l!==f||c!==d||u!==x){let m=1-o,g=l*f+c*d+u*x+p*y,C=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let _=Math.sqrt(b),T=Math.atan2(_,g*C);m=Math.sin(m*T)/_,o=Math.sin(o*T)/_}let w=o*C;if(l=l*m+f*w,c=c*m+d*w,u=u*m+x*w,p=p*m+y*w,m===1-o){let _=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=_,c*=_,u*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+u*p+l*d-c*f,t[e+1]=l*x+u*f+c*p-o*d,t[e+2]=c*x+u*d+o*f-l*p,t[e+3]=u*x-o*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(r/2),f=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*u*p+c*d*x,this._y=c*d*p-f*u*x,this._z=c*u*x+f*d*p,this._w=c*u*p-f*d*x;break;case"YXZ":this._x=f*u*p+c*d*x,this._y=c*d*p-f*u*x,this._z=c*u*x-f*d*p,this._w=c*u*p+f*d*x;break;case"ZXY":this._x=f*u*p-c*d*x,this._y=c*d*p+f*u*x,this._z=c*u*x+f*d*p,this._w=c*u*p-f*d*x;break;case"ZYX":this._x=f*u*p-c*d*x,this._y=c*d*p+f*u*x,this._z=c*u*x-f*d*p,this._w=c*u*p+f*d*x;break;case"YZX":this._x=f*u*p+c*d*x,this._y=c*d*p+f*u*x,this._z=c*u*x-f*d*p,this._w=c*u*p-f*d*x;break;case"XZY":this._x=f*u*p-c*d*x,this._y=c*d*p-f*u*x,this._z=c*u*x+f*d*p,this._w=c*u*p+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],f=i+o+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),p=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*p+this._w*f,this._x=i*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*c+a*p-o*u,this.y=i+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new j,ic=new hn,Bn=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),Qs.subVectors(this.max,ws),Bi.subVectors(t.a,ws),zi.subVectors(t.b,ws),Vi.subVectors(t.c,ws),Wn.subVectors(zi,Bi),Xn.subVectors(Vi,zi),ui.subVectors(Bi,Vi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return!_a(e,Bi,zi,Vi,Qs)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Bi,zi,Vi,Qs))?!1:(tr.crossVectors(Wn,Xn),e=[tr.x,tr.y,tr.z],_a(e,Bi,zi,Vi,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},En=[new j,new j,new j,new j,new j,new j,new j,new j],sn=new j,Js=new Bn,Bi=new j,zi=new j,Vi=new j,Wn=new j,Xn=new j,ui=new j,ws=new j,Qs=new j,tr=new j,di=new j;function _a(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){di.fromArray(n,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),u=i.dot(di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Yu=new Bn,Ts=new j,xa=new j,Ns=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Yu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ts,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(xa)),this.expandByPoint(Ts.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new j,ya=new j,er=new j,Yn=new j,va=new j,nr=new j,Ma=new j,Fs=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ya.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(ya);let r=t.distanceTo(e)*.5,a=-this.direction.dot(er),o=Yn.dot(this.direction),l=-Yn.dot(er),c=Yn.lengthSq(),u=Math.abs(1-a*a),p,f,d,x;if(u>0)if(p=a*l-o,f=a*o-l,x=r*u,p>=0)if(f>=-x)if(f<=x){let y=1/u;p*=y,f*=y,d=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;else f<=-x?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=x?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ya).addScaledVector(er,f),d}intersectSphere(t,e){An.subVectors(t.center,this.origin);let i=An.dot(this.direction),s=An.dot(An)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,s,r){va.subVectors(e,t),nr.subVectors(i,t),Ma.crossVectors(va,nr);let a=this.direction.dot(Ma),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,t);let l=o*this.direction.dot(nr.crossVectors(Yn,nr));if(l<0)return null;let c=o*this.direction.dot(va.cross(Yn));if(c<0||l+c>a)return null;let u=-o*Yn.dot(Ma);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,a,o,l,c,u,p,f,d,x,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,p,f,d,x,y,m)}set(t,e,i,s,r,a,o,l,c,u,p,f,d,x,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=p,g[14]=f,g[3]=d,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*p,x=o*u,y=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=d+x*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*p,x=c*u,y=c*p;e[0]=f+y*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=d*o-x,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*p,x=c*u,y=c*p;e[0]=f-y*o,e[4]=-a*p,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*p,x=o*u,y=o*p;e[0]=l*u,e[4]=x*c-d,e[8]=f*c+y,e[1]=l*p,e[5]=y*c+f,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,x=o*l,y=o*c;e[0]=l*u,e[4]=y-f*p,e[8]=x*p+d,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*p+x,e[10]=f-y*p}else if(t.order==="XZY"){let f=a*l,d=a*c,x=o*l,y=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=f*p+y,e[5]=a*u,e[9]=d*p-x,e[2]=x*p-d,e[6]=o*u,e[10]=y*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qu,t,Zu)}lookAt(t,e,i){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),qn.crossVectors(i,Ve),qn.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),qn.crossVectors(i,Ve)),qn.normalize(),ir.crossVectors(Ve,qn),s[0]=qn.x,s[4]=ir.x,s[8]=Ve.x,s[1]=qn.y,s[5]=ir.y,s[9]=Ve.y,s[2]=qn.z,s[6]=ir.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],f=i[9],d=i[13],x=i[2],y=i[6],m=i[10],g=i[14],C=i[3],b=i[7],w=i[11],_=i[15],T=s[0],R=s[4],F=s[8],O=s[12],h=s[1],v=s[5],I=s[9],N=s[13],S=s[2],A=s[6],D=s[10],k=s[14],U=s[3],H=s[7],X=s[11],J=s[15];return r[0]=a*T+o*h+l*S+c*U,r[4]=a*R+o*v+l*A+c*H,r[8]=a*F+o*I+l*D+c*X,r[12]=a*O+o*N+l*k+c*J,r[1]=u*T+p*h+f*S+d*U,r[5]=u*R+p*v+f*A+d*H,r[9]=u*F+p*I+f*D+d*X,r[13]=u*O+p*N+f*k+d*J,r[2]=x*T+y*h+m*S+g*U,r[6]=x*R+y*v+m*A+g*H,r[10]=x*F+y*I+m*D+g*X,r[14]=x*O+y*N+m*k+g*J,r[3]=C*T+b*h+w*S+_*U,r[7]=C*R+b*v+w*A+_*H,r[11]=C*F+b*I+w*D+_*X,r[15]=C*O+b*N+w*k+_*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],f=t[10],d=t[14],x=t[3],y=t[7],m=t[11],g=t[15];return x*(+r*l*p-s*c*p-r*o*f+i*c*f+s*o*d-i*l*d)+y*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+m*(+e*c*p-e*o*d-r*a*p+i*a*d+r*o*u-i*c*u)+g*(-s*o*u-e*l*p+e*o*f+s*a*p-i*a*f+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],f=t[10],d=t[11],x=t[12],y=t[13],m=t[14],g=t[15],C=p*m*c-y*f*c+y*l*d-o*m*d-p*l*g+o*f*g,b=x*f*c-u*m*c-x*l*d+a*m*d+u*l*g-a*f*g,w=u*y*c-x*p*c+x*o*d-a*y*d-u*o*g+a*p*g,_=x*p*l-u*y*l-x*o*f+a*y*f+u*o*m-a*p*m,T=e*C+i*b+s*w+r*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=C*R,t[1]=(y*f*r-p*m*r-y*s*d+i*m*d+p*s*g-i*f*g)*R,t[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*g+i*l*g)*R,t[3]=(p*l*r-o*f*r-p*s*c+i*f*c+o*s*d-i*l*d)*R,t[4]=b*R,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*g+e*f*g)*R,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*g-e*l*g)*R,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*d+e*l*d)*R,t[8]=w*R,t[9]=(x*p*r-u*y*r-x*i*d+e*y*d+u*i*g-e*p*g)*R,t[10]=(a*y*r-x*o*r+x*i*c-e*y*c-a*i*g+e*o*g)*R,t[11]=(u*o*r-a*p*r-u*i*c+e*p*c+a*i*d-e*o*d)*R,t[12]=_*R,t[13]=(u*y*s-x*p*s+x*i*f-e*y*f-u*i*m+e*p*m)*R,t[14]=(x*o*s-a*y*s-x*i*l+e*y*l+a*i*m-e*o*m)*R,t[15]=(a*p*s-u*o*s+u*i*l-e*p*l-a*i*f+e*o*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,f=r*c,d=r*u,x=r*p,y=a*u,m=a*p,g=o*p,C=l*c,b=l*u,w=l*p,_=i.x,T=i.y,R=i.z;return s[0]=(1-(y+g))*_,s[1]=(d+w)*_,s[2]=(x-b)*_,s[3]=0,s[4]=(d-w)*T,s[5]=(1-(f+g))*T,s[6]=(m+C)*T,s[7]=0,s[8]=(x+b)*R,s[9]=(m-C)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let c=1/r,u=1/a,p=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=p,rn.elements[9]*=p,rn.elements[10]*=p,e.setFromRotationMatrix(rn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Un){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),d,x;if(o===Un)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Rr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Un){let l=this.elements,c=1/(e-t),u=1/(i-s),p=1/(a-r),f=(e+t)*c,d=(i+s)*u,x,y;if(o===Un)x=(a+r)*p,y=-2*p;else if(o===Rr)x=r*p,y=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Hi=new j,rn=new me,qu=new j(0,0,0),Zu=new j(1,1,1),qn=new j,ir=new j,Ve=new j,sc=new me,rc=new hn,Mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,ac=new j,Gi=new hn,Cn=new me,sr=new j,Es=new j,ju=new j,Ku=new hn,oc=new j(1,0,0),lc=new j(0,1,0),cc=new j(0,0,1),hc={type:"added"},Ju={type:"removed"},Wi={type:"childadded",child:null},ba={type:"childremoved",child:null},Fe=class n extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Mn,i=new hn,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new te}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sr.copy(t):sr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Es,sr,this.up):Cn.lookAt(sr,Es,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),ba.child=t,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new j(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new j,Rn=new j,Sa=new j,Pn=new j,Xi=new j,Yi=new j,uc=new j,wa=new j,Ta=new j,Ea=new j,Aa=new ce,Ca=new ce,Ra=new ce,yi=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){an.subVectors(s,e),Rn.subVectors(i,e),Sa.subVectors(t,e);let a=an.dot(an),o=an.dot(Rn),l=an.dot(Sa),c=Rn.dot(Rn),u=Rn.dot(Sa),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-o*u)*f,x=(a*u-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Aa.setScalar(0),Ca.setScalar(0),Ra.setScalar(0),Aa.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,i),Ra.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ca,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(t,e,i,s){return an.subVectors(i,e),Rn.subVectors(t,e),an.cross(Rn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),an.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,i),Yi.subVectors(r,i),wa.subVectors(t,i);let l=Xi.dot(wa),c=Yi.dot(wa);if(l<=0&&c<=0)return e.copy(i);Ta.subVectors(t,s);let u=Xi.dot(Ta),p=Yi.dot(Ta);if(u>=0&&p<=u)return e.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Xi,a);Ea.subVectors(t,r);let d=Xi.dot(Ea),x=Yi.dot(Ea);if(x>=0&&d<=x)return e.copy(r);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Yi,o);let m=u*x-d*p;if(m<=0&&p-u>=0&&d-x>=0)return uc.subVectors(r,s),o=(p-u)/(p-u+(d-x)),e.copy(s).addScaledVector(uc,o);let g=1/(m+y+f);return a=y*g,o=f*g,e.copy(i).addScaledVector(Xi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Pa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=hl(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Pa(a,r,t+1/3),this.g=Pa(a,r,t),this.b=Pa(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=ah[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return le.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Ie(Pe.r*255,0,255))*65536+Math.round(Ie(Pe.g*255,0,255))*256+Math.round(Ie(Pe.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Pe.copy(this),e);let i=Pe.r,s=Pe.g,r=Pe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=$e){le.fromWorkingColorSpace(Pe.copy(this),t);let e=Pe.r,i=Pe.g,s=Pe.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(rr);let i=Is(Zn.h,rr.h,e),s=Is(Zn.s,rr.s,e),r=Is(Zn.l,rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new ne;ne.NAMES=ah;var Qu=0,wi=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Qi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Ga,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Ga&&(i.blendDst=this.blendDst),this.blendEquation!==xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new j,ar=new Jt,Ae=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kl,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ki(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}};var Ur=class extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Nr=class extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Nn=class extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},td=0,Ze=new me,Ia=new Fe,qi=new j,He=new Bn,As=new Bn,Te=new j,zn=class n extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?Nr:Ur)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Nn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];He.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(He.min,As.min),He.expandByPoint(Te),Te.addVectors(He.max,As.max),He.expandByPoint(Te)):(He.expandByPoint(As.min),He.expandByPoint(As.max))}He.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Te.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(t,c),Te.add(qi)),s=Math.max(s,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new j,l[F]=new j;let c=new j,u=new j,p=new j,f=new Jt,d=new Jt,x=new Jt,y=new j,m=new j;function g(F,O,h){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,O),p.fromBufferAttribute(i,h),f.fromBufferAttribute(r,F),d.fromBufferAttribute(r,O),x.fromBufferAttribute(r,h),u.sub(c),p.sub(c),d.sub(f),x.sub(f);let v=1/(d.x*x.y-x.x*d.y);isFinite(v)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(p,-d.y).multiplyScalar(v),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(v),o[F].add(y),o[O].add(y),o[h].add(y),l[F].add(m),l[O].add(m),l[h].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,O=C.length;F<O;++F){let h=C[F],v=h.start,I=h.count;for(let N=v,S=v+I;N<S;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new j,w=new j,_=new j,T=new j;function R(F){_.fromBufferAttribute(s,F),T.copy(_);let O=o[F];b.copy(O),b.sub(_.multiplyScalar(_.dot(O))).normalize(),w.crossVectors(T,O);let v=w.dot(l[F])<0?-1:1;a.setXYZW(F,b.x,b.y,b.z,v)}for(let F=0,O=C.length;F<O;++F){let h=C[F],v=h.start,I=h.count;for(let N=v,S=v+I;N<S;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,c=new j,u=new j,p=new j;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*u;for(let g=0;g<u;g++)f[x++]=c[d++]}return new Ae(f,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let f=0,d=p.length;f<d;f++)u.push(p[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new me,fi=new Fs,or=new Ns,fc=new j,lr=new j,cr=new j,hr=new j,La=new j,ur=new j,pc=new j,dr=new j,he=class extends Fe{constructor(t=new zn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(La.fromBufferAttribute(p,t),a?ur.addScaledVector(La,u):ur.addScaledVector(La.sub(e),u))}e.add(ur)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(or.containsPoint(fi.origin)===!1&&(fi.intersectSphere(or,fc)===null||fi.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(dc),!(i.boundingBox!==null&&fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){let m=f[x],g=a[m.materialIndex],C=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=C,_=b;w<_;w+=3){let T=o.getX(w),R=o.getX(w+1),F=o.getX(w+2);s=fr(this,g,t,i,c,u,p,T,R,F),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=x,g=y;m<g;m+=3){let C=o.getX(m),b=o.getX(m+1),w=o.getX(m+2);s=fr(this,a,t,i,c,u,p,C,b,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=f.length;x<y;x++){let m=f[x],g=a[m.materialIndex],C=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=C,_=b;w<_;w+=3){let T=w,R=w+1,F=w+2;s=fr(this,g,t,i,c,u,p,T,R,F),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=x,g=y;m<g;m+=3){let C=m,b=m+1,w=m+2;s=fr(this,a,t,i,c,u,p,C,b,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ed(n,t,e,i,s,r,a,o){let l;if(t.side===Le?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;dr.copy(o),dr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:n}}function fr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,lr),n.getVertexPosition(l,cr),n.getVertexPosition(c,hr);let u=ed(n,t,e,i,lr,cr,hr,pc);if(u){let p=new j;yi.getBarycoord(pc,lr,cr,hr,p),s&&(u.uv=yi.getInterpolatedAttribute(s,o,l,c,p,new Jt)),r&&(u.uv1=yi.getInterpolatedAttribute(r,o,l,c,p,new Jt)),a&&(u.normal=yi.getInterpolatedAttribute(a,o,l,c,p,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new j,materialIndex:0};yi.getNormal(lr,cr,hr,f.normal),u.face=f,u.barycoord=p}return u}var Ti=class n extends zn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nn(c,3)),this.setAttribute("normal",new Nn(u,3)),this.setAttribute("uv",new Nn(p,2));function x(y,m,g,C,b,w,_,T,R,F,O){let h=w/R,v=_/F,I=w/2,N=_/2,S=T/2,A=R+1,D=F+1,k=0,U=0,H=new j;for(let X=0;X<D;X++){let J=X*v-N;for(let ft=0;ft<A;ft++){let ht=ft*h-I;H[y]=ht*C,H[m]=J*b,H[g]=S,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[g]=T>0?1:-1,u.push(H.x,H.y,H.z),p.push(ft/R),p.push(1-X/F),k+=1}}for(let X=0;X<F;X++)for(let J=0;J<R;J++){let ft=f+J+A*X,ht=f+J+A*(X+1),K=f+(J+1)+A*(X+1),ct=f+(J+1)+A*X;l.push(ft,ht,ct),l.push(ht,K,ct),U+=6}o.addGroup(d,U,O),d+=U,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ne(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let s in i)t[s]=i[s]}return t}function nd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function oh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var id={clone:ls,merge:Ne},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new j,mc=new Jt,gc=new Jt,Oe=class extends Fr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ps*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zi=-90,$i=1,Lo=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Zi,$i,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Zi,$i,t,e);r.layers=this.layers,this.add(r);let a=new Oe(Zi,$i,t,e);a.layers=this.layers,this.add(a);let o=new Oe(Zi,$i,t,e);o.layers=this.layers,this.add(o);let l=new Oe(Zi,$i,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Zi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(p,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Or=class extends Ge{constructor(t,e,i,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Do=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Or(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Le,blending:Kn});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=ln),new Lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Da=new j,ad=new j,od=new te,on=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Da.subVectors(i,e).cross(ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Da),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||od.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new Ns,pr=new j,Os=class{constructor(t=new on,e=new on,i=new on,s=new on,r=new on,a=new on){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],p=s[6],f=s[7],d=s[8],x=s[9],y=s[10],m=s[11],g=s[12],C=s[13],b=s[14],w=s[15];if(i[0].setComponents(l-r,f-c,m-d,w-g).normalize(),i[1].setComponents(l+r,f+c,m+d,w+g).normalize(),i[2].setComponents(l+a,f+u,m+x,w+C).normalize(),i[3].setComponents(l-a,f-u,m-x,w-C).normalize(),i[4].setComponents(l-o,f-p,m-y,w-b).normalize(),e===Un)i[5].setComponents(l+o,f+p,m+y,w+b).normalize();else if(e===Rr)i[5].setComponents(o,p,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ld(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,u);else{p.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<p.length;d++){let x=p[f],y=p[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,p[f]=y)}p.length=f+1;for(let d=0,x=p.length;d<x;d++){let y=p[d];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cs=class n extends zn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=t/o,f=e/l,d=[],x=[],y=[],m=[];for(let g=0;g<u;g++){let C=g*f-a;for(let b=0;b<c;b++){let w=b*p-r;x.push(w,-C,0),y.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<o;C++){let b=C+c*g,w=C+c*(g+1),_=C+1+c*(g+1),T=C+1+c*g;d.push(b,w,T),d.push(w,_,T)}this.setIndex(d),this.setAttribute("position",new Nn(x,3)),this.setAttribute("normal",new Nn(y,3)),this.setAttribute("uv",new Nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",zd=`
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
}`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,cf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:yd,beginnormal_vertex:vd,bsdfs:Md,iridescence_fragment:bd,bumpmap_pars_fragment:Sd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Td,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Pd,color_vertex:Id,common:Ld,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:kd,colorspace_fragment:Bd,colorspace_pars_fragment:zd,envmap_fragment:Vd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Gd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:Xd,fog_vertex:Yd,fog_pars_vertex:qd,fog_fragment:Zd,fog_pars_fragment:$d,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Kd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:rf,lights_phong_pars_fragment:af,lights_physical_fragment:of,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:xf,map_particle_pars_fragment:yf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:bf,morphcolor_vertex:Sf,morphnormal_vertex:wf,morphtarget_pars_vertex:Tf,morphtarget_vertex:Ef,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:Pf,normal_vertex:If,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:kf,premultiplied_alpha_fragment:Bf,project_vertex:zf,dithering_fragment:Vf,dithering_pars_fragment:Hf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:Yf,shadowmap_vertex:qf,shadowmask_pars_fragment:Zf,skinbase_vertex:$f,skinning_pars_vertex:jf,skinning_vertex:Kf,skinnormal_vertex:Jf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:ap,uv_vertex:op,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:_p,distanceRGBA_frag:xp,equirect_vert:yp,equirect_frag:vp,linedashed_vert:Mp,linedashed_frag:bp,meshbasic_vert:Sp,meshbasic_frag:wp,meshlambert_vert:Tp,meshlambert_frag:Ep,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Ip,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:kp,shadow_vert:Bp,shadow_frag:zp,sprite_vert:Vp,sprite_frag:Hp},It={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},yn={basic:{uniforms:Ne([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ne([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ne(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ne([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ne([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ne([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ne(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ne([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ne([It.points,It.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ne([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ne([It.common,It.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ne([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ne([It.sprite,It.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ne([It.common,It.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ne([It.lights,It.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};yn.physical={uniforms:Ne([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var mr={r:0,b:0,g:0},mi=new Mn,Gp=new me;function Wp(n,t,e,i,s,r,a){let o=new ne(0),l=r===!0?0:1,c,u,p=null,f=0,d=null;function x(C){let b=C.isScene===!0?C.background:null;return b&&b.isTexture&&(b=(C.backgroundBlurriness>0?e:t).get(b)),b}function y(C){let b=!1,w=x(C);w===null?g(o,l):w&&w.isColor&&(g(w,1),b=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(C,b){let w=x(b);w&&(w.isCubeTexture||w.mapping===Yr)?(u===void 0&&(u=new he(new Ti(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ls(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),mi.copy(b.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(mi)),u.material.toneMapped=le.getTransfer(w.colorSpace)!==pe,(p!==w||f!==w.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,p=w,f=w.version,d=n.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new he(new cs(2,2),new bn({name:"BackgroundMaterial",uniforms:ls(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,p=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function g(C,b){C.getRGB(mr,oh(n)),i.buffers.color.setClear(mr.r,mr.g,mr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),l=b,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,g(o,l)},render:y,addToRenderList:m}}function Xp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(h,v,I,N,S){let A=!1,D=p(N,I,v);r!==D&&(r=D,c(r.object)),A=d(h,N,I,S),A&&x(h,N,I,S),S!==null&&t.update(S,n.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,w(h,v,I,N),S!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function l(){return n.createVertexArray()}function c(h){return n.bindVertexArray(h)}function u(h){return n.deleteVertexArray(h)}function p(h,v,I){let N=I.wireframe===!0,S=i[h.id];S===void 0&&(S={},i[h.id]=S);let A=S[v.id];A===void 0&&(A={},S[v.id]=A);let D=A[N];return D===void 0&&(D=f(l()),A[N]=D),D}function f(h){let v=[],I=[],N=[];for(let S=0;S<e;S++)v[S]=0,I[S]=0,N[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:I,attributeDivisors:N,object:h,attributes:{},index:null}}function d(h,v,I,N){let S=r.attributes,A=v.attributes,D=0,k=I.getAttributes();for(let U in k)if(k[U].location>=0){let X=S[U],J=A[U];if(J===void 0&&(U==="instanceMatrix"&&h.instanceMatrix&&(J=h.instanceMatrix),U==="instanceColor"&&h.instanceColor&&(J=h.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function x(h,v,I,N){let S={},A=v.attributes,D=0,k=I.getAttributes();for(let U in k)if(k[U].location>=0){let X=A[U];X===void 0&&(U==="instanceMatrix"&&h.instanceMatrix&&(X=h.instanceMatrix),U==="instanceColor"&&h.instanceColor&&(X=h.instanceColor));let J={};J.attribute=X,X&&X.data&&(J.data=X.data),S[U]=J,D++}r.attributes=S,r.attributesNum=D,r.index=N}function y(){let h=r.newAttributes;for(let v=0,I=h.length;v<I;v++)h[v]=0}function m(h){g(h,0)}function g(h,v){let I=r.newAttributes,N=r.enabledAttributes,S=r.attributeDivisors;I[h]=1,N[h]===0&&(n.enableVertexAttribArray(h),N[h]=1),S[h]!==v&&(n.vertexAttribDivisor(h,v),S[h]=v)}function C(){let h=r.newAttributes,v=r.enabledAttributes;for(let I=0,N=v.length;I<N;I++)v[I]!==h[I]&&(n.disableVertexAttribArray(I),v[I]=0)}function b(h,v,I,N,S,A,D){D===!0?n.vertexAttribIPointer(h,v,I,S,A):n.vertexAttribPointer(h,v,I,N,S,A)}function w(h,v,I,N){y();let S=N.attributes,A=I.getAttributes(),D=v.defaultAttributeValues;for(let k in A){let U=A[k];if(U.location>=0){let H=S[k];if(H===void 0&&(k==="instanceMatrix"&&h.instanceMatrix&&(H=h.instanceMatrix),k==="instanceColor"&&h.instanceColor&&(H=h.instanceColor)),H!==void 0){let X=H.normalized,J=H.itemSize,ft=t.get(H);if(ft===void 0)continue;let ht=ft.buffer,K=ft.type,ct=ft.bytesPerElement,gt=K===n.INT||K===n.UNSIGNED_INT||H.gpuType===il;if(H.isInterleavedBufferAttribute){let _t=H.data,Et=_t.stride,Tt=H.offset;if(_t.isInstancedInterleavedBuffer){for(let Mt=0;Mt<U.locationSize;Mt++)g(U.location+Mt,_t.meshPerAttribute);h.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Mt=0;Mt<U.locationSize;Mt++)m(U.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Mt=0;Mt<U.locationSize;Mt++)b(U.location+Mt,J/U.locationSize,K,X,Et*ct,(Tt+J/U.locationSize*Mt)*ct,gt)}else{if(H.isInstancedBufferAttribute){for(let _t=0;_t<U.locationSize;_t++)g(U.location+_t,H.meshPerAttribute);h.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let _t=0;_t<U.locationSize;_t++)m(U.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let _t=0;_t<U.locationSize;_t++)b(U.location+_t,J/U.locationSize,K,X,J*ct,J/U.locationSize*_t*ct,gt)}}else if(D!==void 0){let X=D[k];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(U.location,X);break;case 3:n.vertexAttrib3fv(U.location,X);break;case 4:n.vertexAttrib4fv(U.location,X);break;default:n.vertexAttrib1fv(U.location,X)}}}}C()}function _(){F();for(let h in i){let v=i[h];for(let I in v){let N=v[I];for(let S in N)u(N[S].object),delete N[S];delete v[I]}delete i[h]}}function T(h){if(i[h.id]===void 0)return;let v=i[h.id];for(let I in v){let N=v[I];for(let S in N)u(N[S].object),delete N[S];delete v[I]}delete i[h.id]}function R(h){for(let v in i){let I=i[v];if(I[h.id]===void 0)continue;let N=I[h.id];for(let S in N)u(N[S].object),delete N[S];delete I[h.id]}}function F(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:O,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:C}}function Yp(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,p){p!==0&&(n.drawArraysInstanced(i,c,u,p),e.update(u,i,p))}function o(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,p);let d=0;for(let x=0;x<p;x++)d+=u[x];e.update(d,i,1)}function l(c,u,p,f){if(p===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)a(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,p);let x=0;for(let y=0;y<p;y++)x+=u[y];for(let y=0;y<f.length;y++)e.update(x,i,f[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function qp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==cn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let F=R===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Fn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Dn&&!F)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let R=t.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=x>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:w,vertexTextures:_,maxSamples:T}}function Zp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new on,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||i!==0||s;return s=f,i=p.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=u(p,f,0)},this.setState=function(p,f,d){let x=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let C=r?0:i,b=C*4,w=g.clippingState||null;l.value=w,w=u(x,f,b,d);for(let _=0;_!==b;++_)w[_]=e[_];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(p,f,d,x){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=d+y*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,w=d;b!==y;++b,w+=4)a.copy(p[b]).applyMatrix4(C,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function $p(n){let t=new WeakMap;function e(a,o){return o===Ka?a.mapping=ss:o===Ja&&(a.mapping=rs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ka||o===Ja)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Do(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var hs=class extends Fr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ji=4,_c=[.125,.215,.35,.446,.526,.582],vi=20,Ua=new hs,xc=new ne,Na=null,Fa=0,Oa=0,ka=!1,_i=(1+Math.sqrt(5))/2,ji=1/_i,yc=[new j(-_i,ji,0),new j(_i,ji,0),new j(-ji,0,_i),new j(ji,0,_i),new j(0,_i,-ji),new j(0,_i,ji),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],us=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,Fa,Oa),this._renderer.xr.enabled=ka,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:zs,format:cn,colorSpace:ni,depthBuffer:!1},s=vc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=Kp(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,i,s){let o=new Oe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(xc),u.toneMapping=Jn,u.autoClear=!1;let d=new ti({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),x=new he(new Ti,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(xc),y=!0);for(let g=0;g<6;g++){let C=g%3;C===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):C===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let b=this._cubeSize;gr(s,C*b,g>2?b:0,b,b),u.setRenderTarget(s),y&&u.render(x,o),u.render(t,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ss||t.mapping===rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;gr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ua)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yc[(s-r-1)%yc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new he(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vi-1),y=r/x,m=isFinite(r)?1+Math.floor(u*y):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);let g=[],C=0;for(let R=0;R<vi;++R){let F=R/y,O=Math.exp(-F*F/2);g.push(O),R===0?C+=O:R<m&&(C+=2*O)}for(let R=0;R<g.length;R++)g[R]=g[R]/C;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-i;let w=this._sizeLods[s],_=3*w*(s>b-Ji?s-b+Ji:0),T=4*(this._cubeSize-w);gr(e,_,T,3*w,2*w),l.setRenderTarget(e),l.render(p,Ua)}};function jp(n){let t=[],e=[],i=[],s=n,r=n-Ji+1+_c.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ji?l=_c[a-n+Ji-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,p=1+c,f=[u,u,p,u,p,p,u,u,p,p,u,p],d=6,x=6,y=3,m=2,g=1,C=new Float32Array(y*x*d),b=new Float32Array(m*x*d),w=new Float32Array(g*x*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,F=T>2?0:-1,O=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];C.set(O,y*x*T),b.set(f,m*x*T);let h=[T,T,T,T,T,T];w.set(h,g*x*T)}let _=new zn;_.setAttribute("position",new Ae(C,y)),_.setAttribute("uv",new Ae(b,m)),_.setAttribute("faceIndex",new Ae(w,g)),t.push(_),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function vc(n,t,e){let i=new kn(n,t,e);return i.texture.mapping=Yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Kp(n,t,e){let i=new Float32Array(vi),s=new j(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Mc(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function bc(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function Jp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ka||l===Ja,u=l===ss||l===rs;if(c||u){let p=t.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new us(n)),p=c?e.fromEquirectangular(o,p):e.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),p.texture;if(p!==void 0)return p.texture;{let d=o.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new us(n)),p=c?e.fromEquirectangular(o):e.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),o.addEventListener("dispose",r),p.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Qp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function tm(n,t,e,i){let s={},r=new WeakMap;function a(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let y=f.morphAttributes[x];for(let m=0,g=y.length;m<g;m++)t.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(p,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(p){let f=p.attributes;for(let x in f)t.update(f[x],n.ARRAY_BUFFER);let d=p.morphAttributes;for(let x in d){let y=d[x];for(let m=0,g=y.length;m<g;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(p){let f=[],d=p.index,x=p.attributes.position,y=0;if(d!==null){let C=d.array;y=d.version;for(let b=0,w=C.length;b<w;b+=3){let _=C[b+0],T=C[b+1],R=C[b+2];f.push(_,T,T,R,R,_)}}else if(x!==void 0){let C=x.array;y=x.version;for(let b=0,w=C.length/3-1;b<w;b+=3){let _=b+0,T=b+1,R=b+2;f.push(_,T,T,R,R,_)}}else return;let m=new(rh(f)?Nr:Ur)(f,1);m.version=y;let g=r.get(p);g&&t.remove(g),r.set(p,m)}function u(p){let f=r.get(p);if(f){let d=p.index;d!==null&&f.version<d.version&&c(p)}else c(p);return r.get(p)}return{get:o,update:l,getWireframeAttribute:u}}function em(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*a,x),e.update(d,i,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let m=0;for(let g=0;g<x;g++)m+=d[g];e.update(m,i,1)}function p(f,d,x,y){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/a,d[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,x);let g=0;for(let C=0;C<x;C++)g+=d[C];for(let C=0;C<y.length;C++)e.update(g,i,y[C])}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function nm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function im(n,t,e){let i=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==p){let O=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],b=0;d===!0&&(b=1),x===!0&&(b=2),y===!0&&(b=3);let w=o.attributes.position.count*b,_=1;w>t.maxTextureSize&&(_=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*_*4*p),R=new Lr(T,w,_,p);R.type=Dn,R.needsUpdate=!0;let F=b*4;for(let h=0;h<p;h++){let v=m[h],I=g[h],N=C[h],S=w*_*4*h;for(let A=0;A<v.count;A++){let D=A*F;d===!0&&(s.fromBufferAttribute(v,A),T[S+D+0]=s.x,T[S+D+1]=s.y,T[S+D+2]=s.z,T[S+D+3]=0),x===!0&&(s.fromBufferAttribute(I,A),T[S+D+4]=s.x,T[S+D+5]=s.y,T[S+D+6]=s.z,T[S+D+7]=0),y===!0&&(s.fromBufferAttribute(N,A),T[S+D+8]=s.x,T[S+D+9]=s.y,T[S+D+10]=s.z,T[S+D+11]=N.itemSize===4?s.w:1)}}f={count:p,texture:R,size:new Jt(w,_)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function sm(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,p=t.get(l,u);if(s.get(p)!==c&&(t.update(p),s.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return p}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var kr=class extends Ge{constructor(t,e,i,s,r,a,o,l,c,u=ts){if(u!==ts&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ts&&(i=Si),i===void 0&&u===os&&(i=as),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ch=new Ge,Sc=new kr(1,1),hh=new Lr,uh=new Io,dh=new Or,wc=[],Tc=[],Ec=new Float32Array(16),Ac=new Float32Array(9),Cc=new Float32Array(4);function ms(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wc[s];if(r===void 0&&(r=new Float32Array(s),wc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zr(n,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function om(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function cm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Cc.set(i),n.uniformMatrix2fv(this.addr,!1,Cc),Se(e,i)}}function hm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Ac.set(i),n.uniformMatrix3fv(this.addr,!1,Ac),Se(e,i)}}function um(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,i))return;Ec.set(i),n.uniformMatrix4fv(this.addr,!1,Ec),Se(e,i)}}function dm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function gm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function vm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sc.compareFunction=ih,r=Sc):r=ch,e.setTexture2D(t||r,s)}function Mm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||uh,s)}function bm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||dh,s)}function Sm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||hh,s)}function wm(n){switch(n){case 5126:return rm;case 35664:return am;case 35665:return om;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return _m;case 36295:return xm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Tm(n,t){n.uniform1fv(this.addr,t)}function Em(n,t){let e=ms(t,this.size,2);n.uniform2fv(this.addr,e)}function Am(n,t){let e=ms(t,this.size,3);n.uniform3fv(this.addr,e)}function Cm(n,t){let e=ms(t,this.size,4);n.uniform4fv(this.addr,e)}function Rm(n,t){let e=ms(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Pm(n,t){let e=ms(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Im(n,t){let e=ms(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lm(n,t){n.uniform1iv(this.addr,t)}function Dm(n,t){n.uniform2iv(this.addr,t)}function Um(n,t){n.uniform3iv(this.addr,t)}function Nm(n,t){n.uniform4iv(this.addr,t)}function Fm(n,t){n.uniform1uiv(this.addr,t)}function Om(n,t){n.uniform2uiv(this.addr,t)}function km(n,t){n.uniform3uiv(this.addr,t)}function Bm(n,t){n.uniform4uiv(this.addr,t)}function zm(n,t,e){let i=this.cache,s=t.length,r=Zr(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ch,r[a])}function Vm(n,t,e){let i=this.cache,s=t.length,r=Zr(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uh,r[a])}function Hm(n,t,e){let i=this.cache,s=t.length,r=Zr(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||dh,r[a])}function Gm(n,t,e){let i=this.cache,s=t.length,r=Zr(e,s);be(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hh,r[a])}function Wm(n){switch(n){case 5126:return Tm;case 35664:return Em;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Lm;case 35667:case 35671:return Dm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return km;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}var Uo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wm(e.type)}},No=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wm(e.type)}},Fo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ba=/(\w+)(\])?(\[|\.)?/g;function Rc(n,t){n.seq.push(t),n.map[t.id]=t}function Xm(n,t,e){let i=n.name,s=i.length;for(Ba.lastIndex=0;;){let r=Ba.exec(i),a=Ba.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rc(e,c===void 0?new Uo(o,n,t):new No(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new Fo(o),Rc(e,p)),e=p}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Xm(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Pc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ym=37297,qm=0;function Zm(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function $m(n){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(n),i;switch(t===e?i="":t===Cr&&e===Ar?i="LinearDisplayP3ToLinearSRGB":t===Ar&&e===Cr&&(i="LinearSRGBToLinearDisplayP3"),n){case ni:case qr:return[i,"LinearTransferOETF"];case $e:case cl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ic(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zm(n.getShaderSource(t),a)}else return s}function jm(n,t){let e=$m(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Km(n,t){let e;switch(t){case ru:e="Linear";break;case au:e="Reinhard";break;case ou:e="Cineon";break;case lu:e="ACESFilmic";break;case hu:e="AgX";break;case uu:e="Neutral";break;case cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _r=new j;function Jm(){le.getLuminanceCoefficients(_r);let n=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function tg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Rs(n){return n!==""}function Lc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(n){return n.replace(ng,sg)}var ig=new Map;function sg(n,t){let e=Qt[t];if(e===void 0){let i=ig.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oo(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(n){return n.replace(rg,ag)}function ag(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function og(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function lg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===rs&&(t="ENVMAP_MODE_REFRACTION"),t}function hg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wc:t="ENVMAP_BLENDING_MULTIPLY";break;case iu:t="ENVMAP_BLENDING_MIX";break;case su:t="ENVMAP_BLENDING_ADD";break}return t}function ug(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function dg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=og(e),c=lg(e),u=cg(e),p=hg(e),f=ug(e),d=Qm(e),x=tg(r),y=s.createProgram(),m,g,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rs).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(m=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),g=[Nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Km("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),Jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Oo(a),a=Lc(a,e),a=Dc(a,e),o=Oo(o),o=Lc(o,e),o=Dc(o,e),a=Uc(a),o=Uc(o),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=C+m+a,w=C+g+o,_=Pc(s,s.VERTEX_SHADER,b),T=Pc(s,s.FRAGMENT_SHADER,w);s.attachShader(y,_),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(v){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(y).trim(),N=s.getShaderInfoLog(_).trim(),S=s.getShaderInfoLog(T).trim(),A=!0,D=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,_,T);else{let k=Ic(s,_,"vertex"),U=Ic(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+I+`
`+k+`
`+U)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||S==="")&&(D=!1);D&&(v.diagnostics={runnable:A,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:S,prefix:g}})}s.deleteShader(_),s.deleteShader(T),F=new ns(s,y),O=eg(s,y)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let O;this.getAttributes=function(){return O===void 0&&R(this),O};let h=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return h===!1&&(h=s.getProgramParameter(y,Ym)),h},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=T,this}var fg=0,ko=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bo(t),e.set(t,i)),i}},Bo=class{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}};function pg(n,t,e,i,s,r,a){let o=new Dr,l=new ko,c=new Set,u=[],p=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,d=s.vertexTextures,x=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(h){return c.add(h),h===0?"uv":`uv${h}`}function g(h,v,I,N,S){let A=N.fog,D=S.geometry,k=h.isMeshStandardMaterial?N.environment:null,U=(h.isMeshStandardMaterial?e:t).get(h.envMap||k),H=U&&U.mapping===Yr?U.image.height:null,X=y[h.type];h.precision!==null&&(x=s.getMaxPrecision(h.precision),x!==h.precision&&console.warn("THREE.WebGLProgram.getParameters:",h.precision,"not supported, using",x,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ft=J!==void 0?J.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let K,ct,gt,_t;if(X){let ve=yn[X];K=ve.vertexShader,ct=ve.fragmentShader}else K=h.vertexShader,ct=h.fragmentShader,l.update(h),gt=l.getVertexShaderID(h),_t=l.getFragmentShaderID(h);let Et=n.getRenderTarget(),Tt=S.isInstancedMesh===!0,Mt=S.isBatchedMesh===!0,kt=!!h.map,Nt=!!h.matcap,z=!!U,Kt=!!h.aoMap,Ht=!!h.lightMap,Ut=!!h.bumpMap,Dt=!!h.normalMap,jt=!!h.displacementMap,Ct=!!h.emissiveMap,L=!!h.metalnessMap,M=!!h.roughnessMap,Y=h.anisotropy>0,Z=h.clearcoat>0,ot=h.dispersion>0,Q=h.iridescence>0,ut=h.sheen>0,at=h.transmission>0,et=Y&&!!h.anisotropyMap,bt=Z&&!!h.clearcoatMap,rt=Z&&!!h.clearcoatNormalMap,pt=Z&&!!h.clearcoatRoughnessMap,lt=Q&&!!h.iridescenceMap,Ft=Q&&!!h.iridescenceThicknessMap,wt=ut&&!!h.sheenColorMap,Xt=ut&&!!h.sheenRoughnessMap,At=!!h.specularMap,Wt=!!h.specularColorMap,G=!!h.specularIntensityMap,mt=at&&!!h.transmissionMap,tt=at&&!!h.thicknessMap,dt=!!h.gradientMap,yt=!!h.alphaMap,Rt=h.alphaTest>0,Ot=!!h.alphaHash,ie=!!h.extensions,de=Jn;h.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(de=n.toneMapping);let ee={shaderID:X,shaderType:h.type,shaderName:h.name,vertexShader:K,fragmentShader:ct,defines:h.defines,customVertexShaderID:gt,customFragmentShaderID:_t,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:x,batching:Mt,batchingColor:Mt&&S._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&S.instanceColor!==null,instancingMorph:Tt&&S.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ni,alphaToCoverage:!!h.alphaToCoverage,map:kt,matcap:Nt,envMap:z,envMapMode:z&&U.mapping,envMapCubeUVHeight:H,aoMap:Kt,lightMap:Ht,bumpMap:Ut,normalMap:Dt,displacementMap:d&&jt,emissiveMap:Ct,normalMapObjectSpace:Dt&&h.normalMapType===mu,normalMapTangentSpace:Dt&&h.normalMapType===nh,metalnessMap:L,roughnessMap:M,anisotropy:Y,anisotropyMap:et,clearcoat:Z,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:pt,dispersion:ot,iridescence:Q,iridescenceMap:lt,iridescenceThicknessMap:Ft,sheen:ut,sheenColorMap:wt,sheenRoughnessMap:Xt,specularMap:At,specularColorMap:Wt,specularIntensityMap:G,transmission:at,transmissionMap:mt,thicknessMap:tt,gradientMap:dt,opaque:h.transparent===!1&&h.blending===Qi&&h.alphaToCoverage===!1,alphaMap:yt,alphaTest:Rt,alphaHash:Ot,combine:h.combine,mapUv:kt&&m(h.map.channel),aoMapUv:Kt&&m(h.aoMap.channel),lightMapUv:Ht&&m(h.lightMap.channel),bumpMapUv:Ut&&m(h.bumpMap.channel),normalMapUv:Dt&&m(h.normalMap.channel),displacementMapUv:jt&&m(h.displacementMap.channel),emissiveMapUv:Ct&&m(h.emissiveMap.channel),metalnessMapUv:L&&m(h.metalnessMap.channel),roughnessMapUv:M&&m(h.roughnessMap.channel),anisotropyMapUv:et&&m(h.anisotropyMap.channel),clearcoatMapUv:bt&&m(h.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(h.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&m(h.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&m(h.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&m(h.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&m(h.sheenRoughnessMap.channel),specularMapUv:At&&m(h.specularMap.channel),specularColorMapUv:Wt&&m(h.specularColorMap.channel),specularIntensityMapUv:G&&m(h.specularIntensityMap.channel),transmissionMapUv:mt&&m(h.transmissionMap.channel),thicknessMapUv:tt&&m(h.thicknessMap.channel),alphaMapUv:yt&&m(h.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Dt||Y),vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!D.attributes.uv&&(kt||yt),fog:!!A,useFog:h.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:h.flatShading===!0,sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:f,skinning:S.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:ht,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:h.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:kt&&h.map.isVideoTexture===!0&&le.getTransfer(h.map.colorSpace)===pe,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Ln,flipSided:h.side===Le,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ie&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&h.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function C(h){let v=[];if(h.shaderID?v.push(h.shaderID):(v.push(h.customVertexShaderID),v.push(h.customFragmentShaderID)),h.defines!==void 0)for(let I in h.defines)v.push(I),v.push(h.defines[I]);return h.isRawShaderMaterial===!1&&(b(v,h),w(v,h),v.push(n.outputColorSpace)),v.push(h.customProgramCacheKey),v.join()}function b(h,v){h.push(v.precision),h.push(v.outputColorSpace),h.push(v.envMapMode),h.push(v.envMapCubeUVHeight),h.push(v.mapUv),h.push(v.alphaMapUv),h.push(v.lightMapUv),h.push(v.aoMapUv),h.push(v.bumpMapUv),h.push(v.normalMapUv),h.push(v.displacementMapUv),h.push(v.emissiveMapUv),h.push(v.metalnessMapUv),h.push(v.roughnessMapUv),h.push(v.anisotropyMapUv),h.push(v.clearcoatMapUv),h.push(v.clearcoatNormalMapUv),h.push(v.clearcoatRoughnessMapUv),h.push(v.iridescenceMapUv),h.push(v.iridescenceThicknessMapUv),h.push(v.sheenColorMapUv),h.push(v.sheenRoughnessMapUv),h.push(v.specularMapUv),h.push(v.specularColorMapUv),h.push(v.specularIntensityMapUv),h.push(v.transmissionMapUv),h.push(v.thicknessMapUv),h.push(v.combine),h.push(v.fogExp2),h.push(v.sizeAttenuation),h.push(v.morphTargetsCount),h.push(v.morphAttributeCount),h.push(v.numDirLights),h.push(v.numPointLights),h.push(v.numSpotLights),h.push(v.numSpotLightMaps),h.push(v.numHemiLights),h.push(v.numRectAreaLights),h.push(v.numDirLightShadows),h.push(v.numPointLightShadows),h.push(v.numSpotLightShadows),h.push(v.numSpotLightShadowsWithMaps),h.push(v.numLightProbes),h.push(v.shadowMapType),h.push(v.toneMapping),h.push(v.numClippingPlanes),h.push(v.numClipIntersection),h.push(v.depthPacking)}function w(h,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),h.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.alphaToCoverage&&o.enable(20),h.push(o.mask)}function _(h){let v=y[h.type],I;if(v){let N=yn[v];I=id.clone(N.uniforms)}else I=h.uniforms;return I}function T(h,v){let I;for(let N=0,S=u.length;N<S;N++){let A=u[N];if(A.cacheKey===v){I=A,++I.usedTimes;break}}return I===void 0&&(I=new dg(n,v,h,r),u.push(I)),I}function R(h){if(--h.usedTimes===0){let v=u.indexOf(h);u[v]=u[u.length-1],u.pop(),h.destroy()}}function F(h){l.remove(h)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:C,getUniforms:_,acquireProgram:T,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:O}}function mg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Oc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p,f,d,x,y,m){let g=n[t];return g===void 0?(g={id:p.id,object:p,geometry:f,material:d,groupOrder:x,renderOrder:p.renderOrder,z:y,group:m},n[t]=g):(g.id=p.id,g.object=p,g.geometry=f,g.material=d,g.groupOrder=x,g.renderOrder=p.renderOrder,g.z=y,g.group=m),t++,g}function o(p,f,d,x,y,m){let g=a(p,f,d,x,y,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(p,f,d,x,y,m){let g=a(p,f,d,x,y,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(p,f){e.length>1&&e.sort(p||gg),i.length>1&&i.sort(f||Fc),s.length>1&&s.sort(f||Fc)}function u(){for(let p=t,f=n.length;p<f;p++){let d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function _g(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Oc,n.set(i,[a])):s>=r.length?(a=new Oc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function xg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new ne};break;case"SpotLight":e={position:new j,direction:new j,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function yg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var vg=0;function Mg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bg(n){let t=new xg,e=yg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let s=new j,r=new me,a=new me;function o(c){let u=0,p=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,x=0,y=0,m=0,g=0,C=0,b=0,w=0,_=0,T=0,R=0;c.sort(Mg);for(let O=0,h=c.length;O<h;O++){let v=c[O],I=v.color,N=v.intensity,S=v.distance,A=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)u+=I.r*N,p+=I.g*N,f+=I.b*N;else if(v.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(v.sh.coefficients[D],N);R++}else if(v.isDirectionalLight){let D=t.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let k=v.shadow,U=e.get(v);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=A,i.directionalShadowMatrix[d]=v.shadow.matrix,C++}i.directional[d]=D,d++}else if(v.isSpotLight){let D=t.get(v);D.position.setFromMatrixPosition(v.matrixWorld),D.color.copy(I).multiplyScalar(N),D.distance=S,D.coneCos=Math.cos(v.angle),D.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),D.decay=v.decay,i.spot[y]=D;let k=v.shadow;if(v.map&&(i.spotLightMap[_]=v.map,_++,k.updateMatrices(v),v.castShadow&&T++),i.spotLightMatrix[y]=k.matrix,v.castShadow){let U=e.get(v);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=A,w++}y++}else if(v.isRectAreaLight){let D=t.get(v);D.color.copy(I).multiplyScalar(N),D.halfWidth.set(v.width*.5,0,0),D.halfHeight.set(0,v.height*.5,0),i.rectArea[m]=D,m++}else if(v.isPointLight){let D=t.get(v);if(D.color.copy(v.color).multiplyScalar(v.intensity),D.distance=v.distance,D.decay=v.decay,v.castShadow){let k=v.shadow,U=e.get(v);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=A,i.pointShadowMatrix[x]=v.shadow.matrix,b++}i.point[x]=D,x++}else if(v.isHemisphereLight){let D=t.get(v);D.skyColor.copy(v.color).multiplyScalar(N),D.groundColor.copy(v.groundColor).multiplyScalar(N),i.hemi[g]=D,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;let F=i.hash;(F.directionalLength!==d||F.pointLength!==x||F.spotLength!==y||F.rectAreaLength!==m||F.hemiLength!==g||F.numDirectionalShadows!==C||F.numPointShadows!==b||F.numSpotShadows!==w||F.numSpotMaps!==_||F.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=x,i.hemi.length=g,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=w+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,F.directionalLength=d,F.pointLength=x,F.spotLength=y,F.rectAreaLength=m,F.hemiLength=g,F.numDirectionalShadows=C,F.numPointShadows=b,F.numSpotShadows=w,F.numSpotMaps=_,F.numLightProbes=R,i.version=vg++)}function l(c,u){let p=0,f=0,d=0,x=0,y=0,m=u.matrixWorldInverse;for(let g=0,C=c.length;g<C;g++){let b=c[g];if(b.isDirectionalLight){let w=i.directional[p];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(b.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let w=i.hemi[y];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function kc(n){let t=new bg(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Sg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kc(n),t.set(s,[o])):r>=a.length?(o=new kc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var zo=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Eg(n,t,e){let i=new Os,s=new Jt,r=new Jt,a=new ce,o=new zo({depthPacking:pu}),l=new Vo,c={},u=e.maxTextureSize,p={[Qn]:Le,[Le]:Qn,[Ln]:Ln},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:wg,fragmentShader:Tg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new zn;x.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new he(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let g=this.type;this.render=function(T,R,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let O=n.getRenderTarget(),h=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Kn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=g!==In&&this.type===In,S=g===In&&this.type!==In;for(let A=0,D=T.length;A<D;A++){let k=T[A],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();if(s.multiply(H),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,U.mapSize.y=r.y)),U.map===null||N===!0||S===!0){let J=this.type!==In?{minFilter:je,magFilter:je}:{};U.map!==null&&U.map.dispose(),U.map=new kn(s.x,s.y,J),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let X=U.getViewportCount();for(let J=0;J<X;J++){let ft=U.getViewport(J);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),I.viewport(a),U.updateMatrices(k,J),i=U.getFrustum(),w(R,F,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===In&&C(U,F),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(O,h,v)};function C(T,R){let F=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,F,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,F,d,y,null)}function b(T,R,F,O){let h=null,v=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(v!==void 0)h=v;else if(h=F.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let I=h.uuid,N=R.uuid,S=c[I];S===void 0&&(S={},c[I]=S);let A=S[N];A===void 0&&(A=h.clone(),S[N]=A,R.addEventListener("dispose",_)),h=A}if(h.visible=R.visible,h.wireframe=R.wireframe,O===In?h.side=R.shadowSide!==null?R.shadowSide:R.side:h.side=R.shadowSide!==null?R.shadowSide:p[R.side],h.alphaMap=R.alphaMap,h.alphaTest=R.alphaTest,h.map=R.map,h.clipShadows=R.clipShadows,h.clippingPlanes=R.clippingPlanes,h.clipIntersection=R.clipIntersection,h.displacementMap=R.displacementMap,h.displacementScale=R.displacementScale,h.displacementBias=R.displacementBias,h.wireframeLinewidth=R.wireframeLinewidth,h.linewidth=R.linewidth,F.isPointLight===!0&&h.isMeshDistanceMaterial===!0){let I=n.properties.get(h);I.light=F}return h}function w(T,R,F,O,h){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&h===In)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let N=t.update(T),S=T.material;if(Array.isArray(S)){let A=N.groups;for(let D=0,k=A.length;D<k;D++){let U=A[D],H=S[U.materialIndex];if(H&&H.visible){let X=b(T,H,O,h);T.onBeforeShadow(n,T,R,F,N,X,U),n.renderBufferDirect(F,null,N,X,T,U),T.onAfterShadow(n,T,R,F,N,X,U)}}}else if(S.visible){let A=b(T,S,O,h);T.onBeforeShadow(n,T,R,F,N,A,null),n.renderBufferDirect(F,null,N,A,T,null),T.onAfterShadow(n,T,R,F,N,A,null)}}let I=T.children;for(let N=0,S=I.length;N<S;N++)w(I[N],R,F,O,h)}function _(T){T.target.removeEventListener("dispose",_);for(let F in c){let O=c[F],h=T.target.uuid;h in O&&(O[h].dispose(),delete O[h])}}}var Ag={[Wa]:Xa,[Ya]:$a,[qa]:ja,[is]:Za,[Xa]:Wa,[$a]:Ya,[ja]:qa,[Za]:is};function Cg(n){function t(){let G=!1,mt=new ce,tt=null,dt=new ce(0,0,0,0);return{setMask:function(yt){tt!==yt&&!G&&(n.colorMask(yt,yt,yt,yt),tt=yt)},setLocked:function(yt){G=yt},setClear:function(yt,Rt,Ot,ie,de){de===!0&&(yt*=ie,Rt*=ie,Ot*=ie),mt.set(yt,Rt,Ot,ie),dt.equals(mt)===!1&&(n.clearColor(yt,Rt,Ot,ie),dt.copy(mt))},reset:function(){G=!1,tt=null,dt.set(-1,0,0,0)}}}function e(){let G=!1,mt=!1,tt=null,dt=null,yt=null;return{setReversed:function(Rt){mt=Rt},setTest:function(Rt){Rt?gt(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(Rt){tt!==Rt&&!G&&(n.depthMask(Rt),tt=Rt)},setFunc:function(Rt){if(mt&&(Rt=Ag[Rt]),dt!==Rt){switch(Rt){case Wa:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case qa:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=Rt}},setLocked:function(Rt){G=Rt},setClear:function(Rt){yt!==Rt&&(n.clearDepth(Rt),yt=Rt)},reset:function(){G=!1,tt=null,dt=null,yt=null}}}function i(){let G=!1,mt=null,tt=null,dt=null,yt=null,Rt=null,Ot=null,ie=null,de=null;return{setTest:function(ee){G||(ee?gt(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(ee){mt!==ee&&!G&&(n.stencilMask(ee),mt=ee)},setFunc:function(ee,ve,De){(tt!==ee||dt!==ve||yt!==De)&&(n.stencilFunc(ee,ve,De),tt=ee,dt=ve,yt=De)},setOp:function(ee,ve,De){(Rt!==ee||Ot!==ve||ie!==De)&&(n.stencilOp(ee,ve,De),Rt=ee,Ot=ve,ie=De)},setLocked:function(ee){G=ee},setClear:function(ee){de!==ee&&(n.clearStencil(ee),de=ee)},reset:function(){G=!1,mt=null,tt=null,dt=null,yt=null,Rt=null,Ot=null,ie=null,de=null}}}let s=new t,r=new e,a=new i,o=new WeakMap,l=new WeakMap,c={},u={},p=new WeakMap,f=[],d=null,x=!1,y=null,m=null,g=null,C=null,b=null,w=null,_=null,T=new ne(0,0,0),R=0,F=!1,O=null,h=null,v=null,I=null,N=null,S=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,D=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(k)[1]),A=D>=1):k.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),A=D>=2);let U=null,H={},X=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ft=new ce().fromArray(X),ht=new ce().fromArray(J);function K(G,mt,tt,dt){let yt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(G,Rt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<tt;Ot++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(mt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Rt}let ct={};ct[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),gt(n.DEPTH_TEST),r.setFunc(is),Ht(!1),Ut(Gl),gt(n.CULL_FACE),z(Kn);function gt(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function _t(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function Et(G,mt){return u[G]!==mt?(n.bindFramebuffer(G,mt),u[G]=mt,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=mt),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Tt(G,mt){let tt=f,dt=!1;if(G){tt=p.get(mt),tt===void 0&&(tt=[],p.set(mt,tt));let yt=G.textures;if(tt.length!==yt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,Ot=yt.length;Rt<Ot;Rt++)tt[Rt]=n.COLOR_ATTACHMENT0+Rt;tt.length=yt.length,dt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,dt=!0);dt&&n.drawBuffers(tt)}function Mt(G){return d!==G?(n.useProgram(G),d=G,!0):!1}let kt={[xi]:n.FUNC_ADD,[zh]:n.FUNC_SUBTRACT,[Vh]:n.FUNC_REVERSE_SUBTRACT};kt[Hh]=n.MIN,kt[Gh]=n.MAX;let Nt={[Wh]:n.ZERO,[Xh]:n.ONE,[Yh]:n.SRC_COLOR,[Ha]:n.SRC_ALPHA,[Jh]:n.SRC_ALPHA_SATURATE,[jh]:n.DST_COLOR,[Zh]:n.DST_ALPHA,[qh]:n.ONE_MINUS_SRC_COLOR,[Ga]:n.ONE_MINUS_SRC_ALPHA,[Kh]:n.ONE_MINUS_DST_COLOR,[$h]:n.ONE_MINUS_DST_ALPHA,[Qh]:n.CONSTANT_COLOR,[tu]:n.ONE_MINUS_CONSTANT_COLOR,[eu]:n.CONSTANT_ALPHA,[nu]:n.ONE_MINUS_CONSTANT_ALPHA};function z(G,mt,tt,dt,yt,Rt,Ot,ie,de,ee){if(G===Kn){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(gt(n.BLEND),x=!0),G!==Bh){if(G!==y||ee!==F){if((m!==xi||b!==xi)&&(n.blendEquation(n.FUNC_ADD),m=xi,b=xi),ee)switch(G){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wl:n.blendFunc(n.ONE,n.ONE);break;case Xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}g=null,C=null,w=null,_=null,T.set(0,0,0),R=0,y=G,F=ee}return}yt=yt||mt,Rt=Rt||tt,Ot=Ot||dt,(mt!==m||yt!==b)&&(n.blendEquationSeparate(kt[mt],kt[yt]),m=mt,b=yt),(tt!==g||dt!==C||Rt!==w||Ot!==_)&&(n.blendFuncSeparate(Nt[tt],Nt[dt],Nt[Rt],Nt[Ot]),g=tt,C=dt,w=Rt,_=Ot),(ie.equals(T)===!1||de!==R)&&(n.blendColor(ie.r,ie.g,ie.b,de),T.copy(ie),R=de),y=G,F=!1}function Kt(G,mt){G.side===Ln?_t(n.CULL_FACE):gt(n.CULL_FACE);let tt=G.side===Le;mt&&(tt=!tt),Ht(tt),G.blending===Qi&&G.transparent===!1?z(Kn):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);let dt=G.stencilWrite;a.setTest(dt),dt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),jt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(G){O!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),O=G)}function Ut(G){G!==Fh?(gt(n.CULL_FACE),G!==h&&(G===Gl?n.cullFace(n.BACK):G===Oh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),h=G}function Dt(G){G!==v&&(A&&n.lineWidth(G),v=G)}function jt(G,mt,tt){G?(gt(n.POLYGON_OFFSET_FILL),(I!==mt||N!==tt)&&(n.polygonOffset(mt,tt),I=mt,N=tt)):_t(n.POLYGON_OFFSET_FILL)}function Ct(G){G?gt(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function L(G){G===void 0&&(G=n.TEXTURE0+S-1),U!==G&&(n.activeTexture(G),U=G)}function M(G,mt,tt){tt===void 0&&(U===null?tt=n.TEXTURE0+S-1:tt=U);let dt=H[tt];dt===void 0&&(dt={type:void 0,texture:void 0},H[tt]=dt),(dt.type!==G||dt.texture!==mt)&&(U!==tt&&(n.activeTexture(tt),U=tt),n.bindTexture(G,mt||ct[G]),dt.type=G,dt.texture=mt)}function Y(){let G=H[U];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(G){ft.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),ft.copy(G))}function wt(G){ht.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ht.copy(G))}function Xt(G,mt){let tt=l.get(mt);tt===void 0&&(tt=new WeakMap,l.set(mt,tt));let dt=tt.get(G);dt===void 0&&(dt=n.getUniformBlockIndex(mt,G.name),tt.set(G,dt))}function At(G,mt){let dt=l.get(mt).get(G);o.get(mt)!==dt&&(n.uniformBlockBinding(mt,dt,G.__bindingPointIndex),o.set(mt,dt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},U=null,H={},u={},p=new WeakMap,f=[],d=null,x=!1,y=null,m=null,g=null,C=null,b=null,w=null,_=null,T=new ne(0,0,0),R=0,F=!1,O=null,h=null,v=null,I=null,N=null,ft.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:gt,disable:_t,bindFramebuffer:Et,drawBuffers:Tt,useProgram:Mt,setBlending:z,setMaterial:Kt,setFlipSided:Ht,setCullFace:Ut,setLineWidth:Dt,setPolygonOffset:jt,setScissorTest:Ct,activeTexture:L,bindTexture:M,unbindTexture:Y,compressedTexImage2D:Z,compressedTexImage3D:ot,texImage2D:pt,texImage3D:lt,updateUBOMapping:Xt,uniformBlockBinding:At,texStorage2D:bt,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:ut,compressedTexSubImage2D:at,compressedTexSubImage3D:et,scissor:Ft,viewport:wt,reset:Wt}}function Bc(n,t,e,i){let s=Rg(i);switch(e){case $c:return n*t;case Kc:return n*t;case Jc:return n*t*2;case Qc:return n*t/s.components*s.byteLength;case al:return n*t/s.components*s.byteLength;case th:return n*t*2/s.components*s.byteLength;case ol:return n*t*2/s.components*s.byteLength;case jc:return n*t*3/s.components*s.byteLength;case cn:return n*t*4/s.components*s.byteLength;case ll:return n*t*4/s.components*s.byteLength;case yr:case vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mr:case br:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(n,16)*Math.max(t,8)/4;case eo:case io:return Math.max(n,8)*Math.max(t,8)/2;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _o:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sr:case So:case wo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case eh:case To:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eo:case Ao:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(n){switch(n){case Fn:case Yc:return{byteLength:1,components:1};case Ds:case qc:case zs:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Si:case il:case Dn:return{byteLength:4,components:1};case Zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Pg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,u=new WeakMap,p,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,M){return d?new OffscreenCanvas(L,M):Pr("canvas")}function y(L,M,Y){let Z=1,ot=Ct(L);if((ot.width>Y||ot.height>Y)&&(Z=Y/Math.max(ot.width,ot.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(Z*ot.width),ut=Math.floor(Z*ot.height);p===void 0&&(p=x(Q,ut));let at=M?x(Q,ut):p;return at.width=Q,at.height=ut,at.getContext("2d").drawImage(L,0,0,Q,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+ut+")."),at}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==je&&L.minFilter!==ln}function g(L){n.generateMipmap(L)}function C(L,M,Y,Z,ot=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=M;if(M===n.RED&&(Y===n.FLOAT&&(Q=n.R32F),Y===n.HALF_FLOAT&&(Q=n.R16F),Y===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.R8UI),Y===n.UNSIGNED_SHORT&&(Q=n.R16UI),Y===n.UNSIGNED_INT&&(Q=n.R32UI),Y===n.BYTE&&(Q=n.R8I),Y===n.SHORT&&(Q=n.R16I),Y===n.INT&&(Q=n.R32I)),M===n.RG&&(Y===n.FLOAT&&(Q=n.RG32F),Y===n.HALF_FLOAT&&(Q=n.RG16F),Y===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RG8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RG16UI),Y===n.UNSIGNED_INT&&(Q=n.RG32UI),Y===n.BYTE&&(Q=n.RG8I),Y===n.SHORT&&(Q=n.RG16I),Y===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),Y===n.UNSIGNED_INT&&(Q=n.RGB32UI),Y===n.BYTE&&(Q=n.RGB8I),Y===n.SHORT&&(Q=n.RGB16I),Y===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),Y===n.UNSIGNED_INT&&(Q=n.RGBA32UI),Y===n.BYTE&&(Q=n.RGBA8I),Y===n.SHORT&&(Q=n.RGBA16I),Y===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),M===n.RGBA){let ut=ot?Er:le.getTransfer(Z);Y===n.FLOAT&&(Q=n.RGBA32F),Y===n.HALF_FLOAT&&(Q=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(Q=ut===pe?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function b(L,M){let Y;return L?M===null||M===Si||M===as?Y=n.DEPTH24_STENCIL8:M===Dn?Y=n.DEPTH32F_STENCIL8:M===Ds&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Si||M===as?Y=n.DEPTH_COMPONENT24:M===Dn?Y=n.DEPTH_COMPONENT32F:M===Ds&&(Y=n.DEPTH_COMPONENT16),Y}function w(L,M){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==je&&L.minFilter!==ln?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function _(L){let M=L.target;M.removeEventListener("dispose",_),R(M),M.isVideoTexture&&u.delete(M)}function T(L){let M=L.target;M.removeEventListener("dispose",T),O(M)}function R(L){let M=i.get(L);if(M.__webglInit===void 0)return;let Y=L.source,Z=f.get(Y);if(Z){let ot=Z[M.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&F(L),Object.keys(Z).length===0&&f.delete(Y)}i.remove(L)}function F(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let Y=L.source,Z=f.get(Y);delete Z[M.__cacheKey],a.memory.textures--}function O(L){let M=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ot=0;ot<M.__webglFramebuffer[Z].length;ot++)n.deleteFramebuffer(M.__webglFramebuffer[Z][ot]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=L.textures;for(let Z=0,ot=Y.length;Z<ot;Z++){let Q=i.get(Y[Z]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(Y[Z])}i.remove(L)}let h=0;function v(){h=0}function I(){let L=h;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),h+=1,L}function N(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function S(L,M){let Y=i.get(L);if(L.isVideoTexture&&Dt(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){let Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ht(Y,L,M);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+M)}function A(L,M){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){ht(Y,L,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+M)}function D(L,M){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){ht(Y,L,M);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+M)}function k(L,M){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){K(Y,L,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+M)}let U={[Qa]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},H={[je]:n.NEAREST,[du]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[ua]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},X={[gu]:n.NEVER,[bu]:n.ALWAYS,[_u]:n.LESS,[ih]:n.LEQUAL,[xu]:n.EQUAL,[Mu]:n.GEQUAL,[yu]:n.GREATER,[vu]:n.NOTEQUAL};function J(L,M){if(M.type===Dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ln||M.magFilter===ua||M.magFilter===Ks||M.magFilter===bi||M.minFilter===ln||M.minFilter===ua||M.minFilter===Ks||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,U[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,U[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,U[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,H[M.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,H[M.minFilter]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,X[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===je||M.minFilter!==Ks&&M.minFilter!==bi||M.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ft(L,M){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",_));let Z=M.source,ot=f.get(Z);ot===void 0&&(ot={},f.set(Z,ot));let Q=N(M);if(Q!==L.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ot[Q].usedTimes++;let ut=ot[L.__cacheKey];ut!==void 0&&(ot[L.__cacheKey].usedTimes--,ut.usedTimes===0&&F(M)),L.__cacheKey=Q,L.__webglTexture=ot[Q].texture}return Y}function ht(L,M,Y){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);let ot=ft(L,M),Q=M.source;e.bindTexture(Z,L.__webglTexture,n.TEXTURE0+Y);let ut=i.get(Q);if(Q.version!==ut.__version||ot===!0){e.activeTexture(n.TEXTURE0+Y);let at=le.getPrimaries(le.workingColorSpace),et=M.colorSpace===vn?null:le.getPrimaries(M.colorSpace),bt=M.colorSpace===vn||at===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let rt=y(M.image,!1,s.maxTextureSize);rt=jt(M,rt);let pt=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),Ft=C(M.internalFormat,pt,lt,M.colorSpace,M.isVideoTexture);J(Z,M);let wt,Xt=M.mipmaps,At=M.isVideoTexture!==!0,Wt=ut.__version===void 0||ot===!0,G=Q.dataReady,mt=w(M,rt);if(M.isDepthTexture)Ft=b(M.format===os,M.type),Wt&&(At?e.texStorage2D(n.TEXTURE_2D,1,Ft,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,rt.width,rt.height,0,pt,lt,null));else if(M.isDataTexture)if(Xt.length>0){At&&Wt&&e.texStorage2D(n.TEXTURE_2D,mt,Ft,Xt[0].width,Xt[0].height);for(let tt=0,dt=Xt.length;tt<dt;tt++)wt=Xt[tt],At?G&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,wt.width,wt.height,pt,lt,wt.data):e.texImage2D(n.TEXTURE_2D,tt,Ft,wt.width,wt.height,0,pt,lt,wt.data);M.generateMipmaps=!1}else At?(Wt&&e.texStorage2D(n.TEXTURE_2D,mt,Ft,rt.width,rt.height),G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,pt,lt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,rt.width,rt.height,0,pt,lt,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){At&&Wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ft,Xt[0].width,Xt[0].height,rt.depth);for(let tt=0,dt=Xt.length;tt<dt;tt++)if(wt=Xt[tt],M.format!==cn)if(pt!==null)if(At){if(G)if(M.layerUpdates.size>0){let yt=Bc(wt.width,wt.height,M.format,M.type);for(let Rt of M.layerUpdates){let Ot=wt.data.subarray(Rt*yt/wt.data.BYTES_PER_ELEMENT,(Rt+1)*yt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Rt,wt.width,wt.height,1,pt,Ot,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,wt.width,wt.height,rt.depth,pt,wt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Ft,wt.width,wt.height,rt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?G&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,wt.width,wt.height,rt.depth,pt,lt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Ft,wt.width,wt.height,rt.depth,0,pt,lt,wt.data)}else{At&&Wt&&e.texStorage2D(n.TEXTURE_2D,mt,Ft,Xt[0].width,Xt[0].height);for(let tt=0,dt=Xt.length;tt<dt;tt++)wt=Xt[tt],M.format!==cn?pt!==null?At?G&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,wt.width,wt.height,pt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?G&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,wt.width,wt.height,pt,lt,wt.data):e.texImage2D(n.TEXTURE_2D,tt,Ft,wt.width,wt.height,0,pt,lt,wt.data)}else if(M.isDataArrayTexture)if(At){if(Wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ft,rt.width,rt.height,rt.depth),G)if(M.layerUpdates.size>0){let tt=Bc(rt.width,rt.height,M.format,M.type);for(let dt of M.layerUpdates){let yt=rt.data.subarray(dt*tt/rt.data.BYTES_PER_ELEMENT,(dt+1)*tt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,rt.width,rt.height,1,pt,lt,yt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,lt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,rt.width,rt.height,rt.depth,0,pt,lt,rt.data);else if(M.isData3DTexture)At?(Wt&&e.texStorage3D(n.TEXTURE_3D,mt,Ft,rt.width,rt.height,rt.depth),G&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,lt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,rt.width,rt.height,rt.depth,0,pt,lt,rt.data);else if(M.isFramebufferTexture){if(Wt)if(At)e.texStorage2D(n.TEXTURE_2D,mt,Ft,rt.width,rt.height);else{let tt=rt.width,dt=rt.height;for(let yt=0;yt<mt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Ft,tt,dt,0,pt,lt,null),tt>>=1,dt>>=1}}else if(Xt.length>0){if(At&&Wt){let tt=Ct(Xt[0]);e.texStorage2D(n.TEXTURE_2D,mt,Ft,tt.width,tt.height)}for(let tt=0,dt=Xt.length;tt<dt;tt++)wt=Xt[tt],At?G&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,pt,lt,wt):e.texImage2D(n.TEXTURE_2D,tt,Ft,pt,lt,wt);M.generateMipmaps=!1}else if(At){if(Wt){let tt=Ct(rt);e.texStorage2D(n.TEXTURE_2D,mt,Ft,tt.width,tt.height)}G&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,lt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Ft,pt,lt,rt);m(M)&&g(Z),ut.__version=Q.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function K(L,M,Y){if(M.image.length!==6)return;let Z=ft(L,M),ot=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);let Q=i.get(ot);if(ot.version!==Q.__version||Z===!0){e.activeTexture(n.TEXTURE0+Y);let ut=le.getPrimaries(le.workingColorSpace),at=M.colorSpace===vn?null:le.getPrimaries(M.colorSpace),et=M.colorSpace===vn||ut===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let bt=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,pt=[];for(let dt=0;dt<6;dt++)!bt&&!rt?pt[dt]=y(M.image[dt],!0,s.maxCubemapSize):pt[dt]=rt?M.image[dt].image:M.image[dt],pt[dt]=jt(M,pt[dt]);let lt=pt[0],Ft=r.convert(M.format,M.colorSpace),wt=r.convert(M.type),Xt=C(M.internalFormat,Ft,wt,M.colorSpace),At=M.isVideoTexture!==!0,Wt=Q.__version===void 0||Z===!0,G=ot.dataReady,mt=w(M,lt);J(n.TEXTURE_CUBE_MAP,M);let tt;if(bt){At&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Xt,lt.width,lt.height);for(let dt=0;dt<6;dt++){tt=pt[dt].mipmaps;for(let yt=0;yt<tt.length;yt++){let Rt=tt[yt];M.format!==cn?Ft!==null?At?G&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt,0,0,Rt.width,Rt.height,Ft,Rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt,Xt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt,0,0,Rt.width,Rt.height,Ft,wt,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt,Xt,Rt.width,Rt.height,0,Ft,wt,Rt.data)}}}else{if(tt=M.mipmaps,At&&Wt){tt.length>0&&mt++;let dt=Ct(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Xt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(rt){At?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,pt[dt].width,pt[dt].height,Ft,wt,pt[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Xt,pt[dt].width,pt[dt].height,0,Ft,wt,pt[dt].data);for(let yt=0;yt<tt.length;yt++){let Ot=tt[yt].image[dt].image;At?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt+1,0,0,Ot.width,Ot.height,Ft,wt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt+1,Xt,Ot.width,Ot.height,0,Ft,wt,Ot.data)}}else{At?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ft,wt,pt[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Xt,Ft,wt,pt[dt]);for(let yt=0;yt<tt.length;yt++){let Rt=tt[yt];At?G&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt+1,0,0,Ft,wt,Rt.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt+1,Xt,Ft,wt,Rt.image[dt])}}}m(M)&&g(n.TEXTURE_CUBE_MAP),Q.__version=ot.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ct(L,M,Y,Z,ot,Q){let ut=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),et=C(Y.internalFormat,ut,at,Y.colorSpace);if(!i.get(M).__hasExternalTextures){let rt=Math.max(1,M.width>>Q),pt=Math.max(1,M.height>>Q);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,et,rt,pt,M.depth,0,ut,at,null):e.texImage2D(ot,Q,et,rt,pt,0,ut,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Ut(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ot,i.get(Y).__webglTexture,0,Ht(M)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ot,i.get(Y).__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(L,M,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let Z=M.depthTexture,ot=Z&&Z.isDepthTexture?Z.type:null,Q=b(M.stencilBuffer,ot),ut=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Ht(M);Ut(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,Q,M.width,M.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,L)}else{let Z=M.textures;for(let ot=0;ot<Z.length;ot++){let Q=Z[ot],ut=r.convert(Q.format,Q.colorSpace),at=r.convert(Q.type),et=C(Q.internalFormat,ut,at,Q.colorSpace),bt=Ht(M);Y&&Ut(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,et,M.width,M.height):Ut(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,et,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _t(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),S(M.depthTexture,0);let Z=i.get(M.depthTexture).__webglTexture,ot=Ht(M);if(M.depthTexture.format===ts)Ut(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(M.depthTexture.format===os)Ut(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Et(L){let M=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Z=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let ot=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",ot)};Z.addEventListener("dispose",ot),M.__depthDisposeCallback=ot}M.__boundDepthTexture=Z}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");_t(M.__webglFramebuffer,L)}else if(Y){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),gt(M.__webglDepthbuffer[Z],L,!1);else{let ot=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),gt(M.__webglDepthbuffer,L,!1);else{let Z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(L,M,Y){let Z=i.get(L);M!==void 0&&ct(Z.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Et(L)}function Mt(L){let M=L.texture,Y=i.get(L),Z=i.get(M);L.addEventListener("dispose",T);let ot=L.textures,Q=L.isWebGLCubeRenderTarget===!0,ut=ot.length>1;if(ut||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,a.memory.textures++),Q){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let et=0;et<M.mipmaps.length;et++)Y.__webglFramebuffer[at][et]=n.createFramebuffer()}else Y.__webglFramebuffer[at]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)Y.__webglFramebuffer[at]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(ut)for(let at=0,et=ot.length;at<et;at++){let bt=i.get(ot[at]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ut(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ot.length;at++){let et=ot[at];Y.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let bt=r.convert(et.format,et.colorSpace),rt=r.convert(et.type),pt=C(et.internalFormat,bt,rt,et.colorSpace,L.isXRRenderTarget===!0),lt=Ht(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,pt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),J(n.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ct(Y.__webglFramebuffer[at][et],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,et);else ct(Y.__webglFramebuffer[at],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(M)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let at=0,et=ot.length;at<et;at++){let bt=ot[at],rt=i.get(bt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),J(n.TEXTURE_2D,bt),ct(Y.__webglFramebuffer,L,bt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),m(bt)&&g(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),J(at,M),M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ct(Y.__webglFramebuffer[et],L,M,n.COLOR_ATTACHMENT0,at,et);else ct(Y.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,at,0);m(M)&&g(at),e.unbindTexture()}L.depthBuffer&&Et(L)}function kt(L){let M=L.textures;for(let Y=0,Z=M.length;Y<Z;Y++){let ot=M[Y];if(m(ot)){let Q=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ut=i.get(ot).__webglTexture;e.bindTexture(Q,ut),g(Q),e.unbindTexture()}}}let Nt=[],z=[];function Kt(L){if(L.samples>0){if(Ut(L)===!1){let M=L.textures,Y=L.width,Z=L.height,ot=n.COLOR_BUFFER_BIT,Q=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(L),at=M.length>1;if(at)for(let et=0;et<M.length;et++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let et=0;et<M.length;et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[et]);let bt=i.get(M[et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,Y,Z,0,0,Y,Z,ot,n.NEAREST),l===!0&&(Nt.length=0,z.length=0,Nt.push(n.COLOR_ATTACHMENT0+et),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Nt.push(Q),z.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let et=0;et<M.length;et++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,ut.__webglColorRenderbuffer[et]);let bt=i.get(M[et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ht(L){return Math.min(s.maxSamples,L.samples)}function Ut(L){let M=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(L){let M=a.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function jt(L,M){let Y=L.colorSpace,Z=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==ni&&Y!==vn&&(le.getTransfer(Y)===pe?(Z!==cn||ot!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function Ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=v,this.setTexture2D=S,this.setTexture2DArray=A,this.setTexture3D=D,this.setTextureCube=k,this.rebindTextures=Tt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ut}function Ig(n,t){function e(i,s=vn){let r,a=le.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yc)return n.BYTE;if(i===qc)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===zs)return n.HALF_FLOAT;if(i===$c)return n.ALPHA;if(i===jc)return n.RGB;if(i===cn)return n.RGBA;if(i===Kc)return n.LUMINANCE;if(i===Jc)return n.LUMINANCE_ALPHA;if(i===ts)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===al)return n.RED_INTEGER;if(i===th)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===yr||i===vr||i===Mr||i===br)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===no||i===io||i===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===_o||i===xo||i===yo||i===vo||i===Mo||i===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sr||i===So||i===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sr)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eh||i===To||i===Eo||i===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ho=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},jn=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`,Go=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new bn({vertexShader:Dg,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wo=class extends On{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,f=null,d=null,x=null,y=new Go,m=e.getContextAttributes(),g=null,C=null,b=[],w=[],_=new Jt,T=null,R=new Oe;R.layers.enable(1),R.viewport=new ce;let F=new Oe;F.layers.enable(2),F.viewport=new ce;let O=[R,F],h=new Ho;h.layers.enable(1),h.layers.enable(2);let v=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ct=b[K];return ct===void 0&&(ct=new Ls,b[K]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(K){let ct=b[K];return ct===void 0&&(ct=new Ls,b[K]=ct),ct.getGripSpace()},this.getHand=function(K){let ct=b[K];return ct===void 0&&(ct=new Ls,b[K]=ct),ct.getHandSpace()};function N(K){let ct=w.indexOf(K.inputSource);if(ct===-1)return;let gt=b[ct];gt!==void 0&&(gt.update(K.inputSource,K.frame,c||a),gt.dispatchEvent({type:K.type,data:K.inputSource}))}function S(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",A);for(let K=0;K<b.length;K++){let ct=w[K];ct!==null&&(w[K]=null,b[K].disconnect(ct))}v=null,I=null,y.reset(),t.setRenderTarget(g),d=null,f=null,p=null,s=null,C=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",S),s.addEventListener("inputsourceschange",A),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),s.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new kn(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,gt=null,_t=null;m.depth&&(_t=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?os:ts,gt=m.stencil?as:Si);let Et={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(Et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new kn(f.textureWidth,f.textureHeight,{format:cn,type:Fn,depthTexture:new kr(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function A(K){for(let ct=0;ct<K.removed.length;ct++){let gt=K.removed[ct],_t=w.indexOf(gt);_t>=0&&(w[_t]=null,b[_t].disconnect(gt))}for(let ct=0;ct<K.added.length;ct++){let gt=K.added[ct],_t=w.indexOf(gt);if(_t===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=w.length){w.push(gt),_t=Tt;break}else if(w[Tt]===null){w[Tt]=gt,_t=Tt;break}if(_t===-1)break}let Et=b[_t];Et&&Et.connect(gt)}}let D=new j,k=new j;function U(K,ct,gt){D.setFromMatrixPosition(ct.matrixWorld),k.setFromMatrixPosition(gt.matrixWorld);let _t=D.distanceTo(k),Et=ct.projectionMatrix.elements,Tt=gt.projectionMatrix.elements,Mt=Et[14]/(Et[10]-1),kt=Et[14]/(Et[10]+1),Nt=(Et[9]+1)/Et[5],z=(Et[9]-1)/Et[5],Kt=(Et[8]-1)/Et[0],Ht=(Tt[8]+1)/Tt[0],Ut=Mt*Kt,Dt=Mt*Ht,jt=_t/(-Kt+Ht),Ct=jt*-Kt;if(ct.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ct),K.translateZ(jt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let L=Mt+jt,M=kt+jt,Y=Ut-Ct,Z=Dt+(_t-Ct),ot=Nt*kt/M*L,Q=z*kt/M*L;K.projectionMatrix.makePerspective(Y,Z,ot,Q,L,M),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function H(K,ct){ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ct=K.near,gt=K.far;y.texture!==null&&(y.depthNear>0&&(ct=y.depthNear),y.depthFar>0&&(gt=y.depthFar)),h.near=F.near=R.near=ct,h.far=F.far=R.far=gt,(v!==h.near||I!==h.far)&&(s.updateRenderState({depthNear:h.near,depthFar:h.far}),v=h.near,I=h.far);let _t=K.parent,Et=h.cameras;H(h,_t);for(let Tt=0;Tt<Et.length;Tt++)H(Et[Tt],_t);Et.length===2?U(h,R,F):h.projectionMatrix.copy(R.projectionMatrix),X(K,h,_t)};function X(K,ct,gt){gt===null?K.matrix.copy(ct.matrixWorld):(K.matrix.copy(gt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Us*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return h},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(h)};let J=null;function ft(K,ct){if(u=ct.getViewerPose(c||a),x=ct,u!==null){let gt=u.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let _t=!1;gt.length!==h.cameras.length&&(h.cameras.length=0,_t=!0);for(let Tt=0;Tt<gt.length;Tt++){let Mt=gt[Tt],kt=null;if(d!==null)kt=d.getViewport(Mt);else{let z=p.getViewSubImage(f,Mt);kt=z.viewport,Tt===0&&(t.setRenderTargetTextures(C,z.colorTexture,f.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(C))}let Nt=O[Tt];Nt===void 0&&(Nt=new Oe,Nt.layers.enable(Tt),Nt.viewport=new ce,O[Tt]=Nt),Nt.matrix.fromArray(Mt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Mt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(kt.x,kt.y,kt.width,kt.height),Tt===0&&(h.matrix.copy(Nt.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale)),_t===!0&&h.cameras.push(Nt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Tt=p.getDepthInformation(gt[0]);Tt&&Tt.isValid&&Tt.texture&&y.init(t,Tt,s.renderState)}}for(let gt=0;gt<b.length;gt++){let _t=w[gt],Et=b[gt];_t!==null&&Et!==void 0&&Et.update(_t,ct,c||a)}J&&J(K,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),x=null}let ht=new lh;ht.setAnimationLoop(ft),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}},gi=new Mn,Ng=new me;function Fg(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,oh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,C,b,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,C,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Le&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Le&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let C=t.get(g),b=C.envMap,w=C.envMapRotation;b&&(m.envMap.value=b,gi.copy(w),gi.x*=-1,gi.y*=-1,gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(gi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,C,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*C,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,C){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Le&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let C=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Og(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,b){let w=b.program;i.uniformBlockBinding(C,w)}function c(C,b){let w=s[C.id];w===void 0&&(x(C),w=u(C),s[C.id]=w,C.addEventListener("dispose",m));let _=b.program;i.updateUBOMapping(C,_);let T=t.render.frame;r[C.id]!==T&&(f(C),r[C.id]=T)}function u(C){let b=p();C.__bindingPointIndex=b;let w=n.createBuffer(),_=C.__size,T=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function p(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let b=s[C.id],w=C.uniforms,_=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,R=w.length;T<R;T++){let F=Array.isArray(w[T])?w[T]:[w[T]];for(let O=0,h=F.length;O<h;O++){let v=F[O];if(d(v,T,O,_)===!0){let I=v.__offset,N=Array.isArray(v.value)?v.value:[v.value],S=0;for(let A=0;A<N.length;A++){let D=N[A],k=y(D);typeof D=="number"||typeof D=="boolean"?(v.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,I+S,v.__data)):D.isMatrix3?(v.__data[0]=D.elements[0],v.__data[1]=D.elements[1],v.__data[2]=D.elements[2],v.__data[3]=0,v.__data[4]=D.elements[3],v.__data[5]=D.elements[4],v.__data[6]=D.elements[5],v.__data[7]=0,v.__data[8]=D.elements[6],v.__data[9]=D.elements[7],v.__data[10]=D.elements[8],v.__data[11]=0):(D.toArray(v.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(C,b,w,_){let T=C.value,R=b+"_"+w;if(_[R]===void 0)return typeof T=="number"||typeof T=="boolean"?_[R]=T:_[R]=T.clone(),!0;{let F=_[R];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return _[R]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function x(C){let b=C.uniforms,w=0,_=16;for(let R=0,F=b.length;R<F;R++){let O=Array.isArray(b[R])?b[R]:[b[R]];for(let h=0,v=O.length;h<v;h++){let I=O[h],N=Array.isArray(I.value)?I.value:[I.value];for(let S=0,A=N.length;S<A;S++){let D=N[S],k=y(D),U=w%_,H=U%k.boundary,X=U+H;w+=H,X!==0&&_-X<k.storage&&(w+=_-X),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=k.storage}}}let T=w%_;return T>0&&(w+=_-T),C.__size=w,C.__cache={},this}function y(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function m(C){let b=C.target;b.removeEventListener("dispose",m);let w=a.indexOf(b.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Br=class{constructor(t={}){let{canvas:e=Bu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let d=new Uint32Array(4),x=new Int32Array(4),y=null,m=null,g=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Jn,this.toneMappingExposure=1;let b=this,w=!1,_=0,T=0,R=null,F=-1,O=null,h=new ce,v=new ce,I=null,N=new ne(0),S=0,A=e.width,D=e.height,k=1,U=null,H=null,X=new ce(0,0,A,D),J=new ce(0,0,A,D),ft=!1,ht=new Os,K=!1,ct=!1,gt=new me,_t=new me,Et=new j,Tt=new ce,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Nt(){return R===null?k:1}let z=i;function Kt(E,W){return e.getContext(E,W)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let W="webgl2";if(z=Kt(W,E),z===null)throw Kt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Ut,Dt,jt,Ct,L,M,Y,Z,ot,Q,ut,at,et,bt,rt,pt,lt,Ft,wt,Xt,At,Wt,G;function mt(){Ht=new Qp(z),Ht.init(),At=new Ig(z,Ht),Ut=new qp(z,Ht,t,At),Dt=new Cg(z),Ut.reverseDepthBuffer&&Dt.buffers.depth.setReversed(!0),jt=new nm(z),Ct=new mg,L=new Pg(z,Ht,Dt,Ct,Ut,At,jt),M=new $p(b),Y=new Jp(b),Z=new ld(z),Wt=new Xp(z,Z),ot=new tm(z,Z,jt,Wt),Q=new sm(z,ot,Z,jt),Ft=new im(z,Ut,L),rt=new Zp(Ct),ut=new pg(b,M,Y,Ht,Ut,Wt,rt),at=new Fg(b,Ct),et=new _g,bt=new Sg(Ht),lt=new Wp(b,M,Y,Dt,Q,f,l),pt=new Eg(b,Q,Ut),G=new Og(z,jt,Ut,Dt),wt=new Yp(z,Ht,jt),Xt=new em(z,Ht,jt),jt.programs=ut.programs,b.capabilities=Ut,b.extensions=Ht,b.properties=Ct,b.renderLists=et,b.shadowMap=pt,b.state=Dt,b.info=jt}mt();let tt=new Wo(b,z);this.xr=tt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(A,D,!1))},this.getSize=function(E){return E.set(A,D)},this.setSize=function(E,W,nt=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=E,D=W,e.width=Math.floor(E*k),e.height=Math.floor(W*k),nt===!0&&(e.style.width=E+"px",e.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(A*k,D*k).floor()},this.setDrawingBufferSize=function(E,W,nt){A=E,D=W,k=nt,e.width=Math.floor(E*nt),e.height=Math.floor(W*nt),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(h)},this.getViewport=function(E){return E.copy(X)},this.setViewport=function(E,W,nt,it){E.isVector4?X.set(E.x,E.y,E.z,E.w):X.set(E,W,nt,it),Dt.viewport(h.copy(X).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,W,nt,it){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,W,nt,it),Dt.scissor(v.copy(J).multiplyScalar(k).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){Dt.setScissorTest(ft=E)},this.setOpaqueSort=function(E){U=E},this.setTransparentSort=function(E){H=E},this.getClearColor=function(E){return E.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(E=!0,W=!0,nt=!0){let it=0;if(E){let q=!1;if(R!==null){let vt=R.texture.format;q=vt===ll||vt===ol||vt===al}if(q){let vt=R.texture.type,Lt=vt===Fn||vt===Si||vt===Ds||vt===as||vt===sl||vt===rl,St=lt.getClearColor(),zt=lt.getClearAlpha(),Yt=St.r,qt=St.g,Vt=St.b;Lt?(d[0]=Yt,d[1]=qt,d[2]=Vt,d[3]=zt,z.clearBufferuiv(z.COLOR,0,d)):(x[0]=Yt,x[1]=qt,x[2]=Vt,x[3]=zt,z.clearBufferiv(z.COLOR,0,x))}else it|=z.COLOR_BUFFER_BIT}W&&(it|=z.DEPTH_BUFFER_BIT,z.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),nt&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),et.dispose(),bt.dispose(),Ct.dispose(),M.dispose(),Y.dispose(),Q.dispose(),Wt.dispose(),G.dispose(),ut.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",dn),tt.removeEventListener("sessionend",fn),Je.stop()};function dt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=jt.autoReset,W=pt.enabled,nt=pt.autoUpdate,it=pt.needsUpdate,q=pt.type;mt(),jt.autoReset=E,pt.enabled=W,pt.autoUpdate=nt,pt.needsUpdate=it,pt.type=q}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ot(E){let W=E.target;W.removeEventListener("dispose",Ot),ie(W)}function ie(E){de(E),Ct.remove(E)}function de(E){let W=Ct.get(E).programs;W!==void 0&&(W.forEach(function(nt){ut.releaseProgram(nt)}),E.isShaderMaterial&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,nt,it,q,vt){W===null&&(W=Mt);let Lt=q.isMesh&&q.matrixWorld.determinant()<0,St=ri(E,W,nt,it,q);Dt.setMaterial(it,Lt);let zt=nt.index,Yt=1;if(it.wireframe===!0){if(zt=ot.getWireframeAttribute(nt),zt===void 0)return;Yt=2}let qt=nt.drawRange,Vt=nt.attributes.position,re=qt.start*Yt,P=(qt.start+qt.count)*Yt;vt!==null&&(re=Math.max(re,vt.start*Yt),P=Math.min(P,(vt.start+vt.count)*Yt)),zt!==null?(re=Math.max(re,0),P=Math.min(P,zt.count)):Vt!=null&&(re=Math.max(re,0),P=Math.min(P,Vt.count));let V=P-re;if(V<0||V===1/0)return;Wt.setup(q,it,St,nt,zt);let B,$=wt;if(zt!==null&&(B=Z.get(zt),$=Xt,$.setIndex(B)),q.isMesh)it.wireframe===!0?(Dt.setLineWidth(it.wireframeLinewidth*Nt()),$.setMode(z.LINES)):$.setMode(z.TRIANGLES);else if(q.isLine){let st=it.linewidth;st===void 0&&(st=1),Dt.setLineWidth(st*Nt()),q.isLineSegments?$.setMode(z.LINES):q.isLineLoop?$.setMode(z.LINE_LOOP):$.setMode(z.LINE_STRIP)}else q.isPoints?$.setMode(z.POINTS):q.isSprite&&$.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)$.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))$.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let st=q._multiDrawStarts,Pt=q._multiDrawCounts,xt=q._multiDrawCount,Bt=zt?Z.get(zt).bytesPerElement:1,Zt=Ct.get(it).currentProgram.getUniforms();for(let se=0;se<xt;se++)Zt.setValue(z,"_gl_DrawID",se),$.render(st[se]/Bt,Pt[se])}else if(q.isInstancedMesh)$.renderInstances(re,V,q.count);else if(nt.isInstancedBufferGeometry){let st=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Pt=Math.min(nt.instanceCount,st);$.renderInstances(re,V,Pt)}else $.render(re,V)};function ee(E,W,nt){E.transparent===!0&&E.side===Ln&&E.forceSinglePass===!1?(E.side=Le,E.needsUpdate=!0,Ye(E,W,nt),E.side=Qn,E.needsUpdate=!0,Ye(E,W,nt),E.side=Ln):Ye(E,W,nt)}this.compile=function(E,W,nt=null){nt===null&&(nt=E),m=bt.get(nt),m.init(W),C.push(m),nt.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),E!==nt&&E.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let it=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let St=vt[Lt];ee(St,nt,q),it.add(St)}else ee(vt,nt,q),it.add(vt)}),C.pop(),m=null,it},this.compileAsync=function(E,W,nt=null){let it=this.compile(E,W,nt);return new Promise(q=>{function vt(){if(it.forEach(function(Lt){Ct.get(Lt).currentProgram.isReady()&&it.delete(Lt)}),it.size===0){q(E);return}setTimeout(vt,10)}Ht.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ve=null;function De(E){ve&&ve(E)}function dn(){Je.stop()}function fn(){Je.start()}let Je=new lh;Je.setAnimationLoop(De),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(E){ve=E,tt.setAnimationLoop(E),E===null?Je.stop():Je.start()},tt.addEventListener("sessionstart",dn),tt.addEventListener("sessionend",fn),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(W),W=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,W,R),m=bt.get(E,C.length),m.init(W),C.push(m),_t.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ht.setFromProjectionMatrix(_t),ct=this.localClippingEnabled,K=rt.init(this.clippingPlanes,ct),y=et.get(E,g.length),y.init(),g.push(y),tt.enabled===!0&&tt.isPresenting===!0){let vt=b.xr.getDepthSensingMesh();vt!==null&&We(vt,W,-1/0,b.sortObjects)}We(E,W,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(U,H),kt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,kt&&lt.addToRenderList(y,E),this.info.render.frame++,K===!0&&rt.beginShadows();let nt=m.state.shadowsArray;pt.render(nt,E,W),K===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=y.opaque,q=y.transmissive;if(m.setupLights(),W.isArrayCamera){let vt=W.cameras;if(q.length>0)for(let Lt=0,St=vt.length;Lt<St;Lt++){let zt=vt[Lt];Ws(it,q,E,zt)}kt&&lt.render(E);for(let Lt=0,St=vt.length;Lt<St;Lt++){let zt=vt[Lt];ii(y,E,zt,zt.viewport)}}else q.length>0&&Ws(it,q,E,W),kt&&lt.render(E),ii(y,E,W);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(b,E,W),Wt.resetDefaultState(),F=-1,O=null,C.pop(),C.length>0?(m=C[C.length-1],K===!0&&rt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function We(E,W,nt,it){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ht.intersectsSprite(E)){it&&Tt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);let Lt=Q.update(E),St=E.material;St.visible&&y.push(E,Lt,St,nt,Tt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ht.intersectsObject(E))){let Lt=Q.update(E),St=E.material;if(it&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Tt.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Tt.copy(Lt.boundingSphere.center)),Tt.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(St)){let zt=Lt.groups;for(let Yt=0,qt=zt.length;Yt<qt;Yt++){let Vt=zt[Yt],re=St[Vt.materialIndex];re&&re.visible&&y.push(E,Lt,re,nt,Tt.z,Vt)}}else St.visible&&y.push(E,Lt,St,nt,Tt.z,null)}}let vt=E.children;for(let Lt=0,St=vt.length;Lt<St;Lt++)We(vt[Lt],W,nt,it)}function ii(E,W,nt,it){let q=E.opaque,vt=E.transmissive,Lt=E.transparent;m.setupLightsView(nt),K===!0&&rt.setGlobalState(b.clippingPlanes,nt),it&&Dt.viewport(h.copy(it)),q.length>0&&Vn(q,W,nt),vt.length>0&&Vn(vt,W,nt),Lt.length>0&&Vn(Lt,W,nt),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Ws(E,W,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[it.id]===void 0&&(m.state.transmissionRenderTarget[it.id]=new kn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?zs:Fn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let vt=m.state.transmissionRenderTarget[it.id],Lt=it.viewport||h;vt.setSize(Lt.z,Lt.w);let St=b.getRenderTarget();b.setRenderTarget(vt),b.getClearColor(N),S=b.getClearAlpha(),S<1&&b.setClearColor(16777215,.5),b.clear(),kt&&lt.render(nt);let zt=b.toneMapping;b.toneMapping=Jn;let Yt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),m.setupLightsView(it),K===!0&&rt.setGlobalState(b.clippingPlanes,it),Vn(E,nt,it),L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Vt=0,re=W.length;Vt<re;Vt++){let P=W[Vt],V=P.object,B=P.geometry,$=P.material,st=P.group;if($.side===Ln&&V.layers.test(it.layers)){let Pt=$.side;$.side=Le,$.needsUpdate=!0,Xe(V,nt,it,B,$,st),$.side=Pt,$.needsUpdate=!0,qt=!0}}qt===!0&&(L.updateMultisampleRenderTarget(vt),L.updateRenderTargetMipmap(vt))}b.setRenderTarget(St),b.setClearColor(N,S),Yt!==void 0&&(it.viewport=Yt),b.toneMapping=zt}function Vn(E,W,nt){let it=W.isScene===!0?W.overrideMaterial:null;for(let q=0,vt=E.length;q<vt;q++){let Lt=E[q],St=Lt.object,zt=Lt.geometry,Yt=it===null?Lt.material:it,qt=Lt.group;St.layers.test(nt.layers)&&Xe(St,W,nt,zt,Yt,qt)}}function Xe(E,W,nt,it,q,vt){E.onBeforeRender(b,W,nt,it,q,vt),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(b,W,nt,it,E,vt),q.transparent===!0&&q.side===Ln&&q.forceSinglePass===!1?(q.side=Le,q.needsUpdate=!0,b.renderBufferDirect(nt,W,it,q,E,vt),q.side=Qn,q.needsUpdate=!0,b.renderBufferDirect(nt,W,it,q,E,vt),q.side=Ln):b.renderBufferDirect(nt,W,it,q,E,vt),E.onAfterRender(b,W,nt,it,q,vt)}function Ye(E,W,nt){W.isScene!==!0&&(W=Mt);let it=Ct.get(E),q=m.state.lights,vt=m.state.shadowsArray,Lt=q.state.version,St=ut.getParameters(E,q.state,vt,W,nt),zt=ut.getProgramCacheKey(St),Yt=it.programs;it.environment=E.isMeshStandardMaterial?W.environment:null,it.fog=W.fog,it.envMap=(E.isMeshStandardMaterial?Y:M).get(E.envMap||it.environment),it.envMapRotation=it.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",Ot),Yt=new Map,it.programs=Yt);let qt=Yt.get(zt);if(qt!==void 0){if(it.currentProgram===qt&&it.lightsStateVersion===Lt)return si(E,St),qt}else St.uniforms=ut.getUniforms(E),E.onBeforeCompile(St,b),qt=ut.acquireProgram(St,zt),Yt.set(zt,qt),it.uniforms=St.uniforms;let Vt=it.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=rt.uniform),si(E,St),it.needsLights=Li(E),it.lightsStateVersion=Lt,it.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.lightProbe.value=q.state.probe,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.directionalShadowMap.value=q.state.directionalShadowMap,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotShadowMap.value=q.state.spotShadowMap,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMap.value=q.state.pointShadowMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),it.currentProgram=qt,it.uniformsList=null,qt}function Ii(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=ns.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function si(E,W){let nt=Ct.get(E);nt.outputColorSpace=W.outputColorSpace,nt.batching=W.batching,nt.batchingColor=W.batchingColor,nt.instancing=W.instancing,nt.instancingColor=W.instancingColor,nt.instancingMorph=W.instancingMorph,nt.skinning=W.skinning,nt.morphTargets=W.morphTargets,nt.morphNormals=W.morphNormals,nt.morphColors=W.morphColors,nt.morphTargetsCount=W.morphTargetsCount,nt.numClippingPlanes=W.numClippingPlanes,nt.numIntersection=W.numClipIntersection,nt.vertexAlphas=W.vertexAlphas,nt.vertexTangents=W.vertexTangents,nt.toneMapping=W.toneMapping}function ri(E,W,nt,it,q){W.isScene!==!0&&(W=Mt),L.resetTextureUnits();let vt=W.fog,Lt=it.isMeshStandardMaterial?W.environment:null,St=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ni,zt=(it.isMeshStandardMaterial?Y:M).get(it.envMap||Lt),Yt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,qt=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Vt=!!nt.morphAttributes.position,re=!!nt.morphAttributes.normal,P=!!nt.morphAttributes.color,V=Jn;it.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(V=b.toneMapping);let B=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,$=B!==void 0?B.length:0,st=Ct.get(it),Pt=m.state.lights;if(K===!0&&(ct===!0||E!==O)){let _e=E===O&&it.id===F;rt.setState(it,E,_e)}let xt=!1;it.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Pt.state.version||st.outputColorSpace!==St||q.isBatchedMesh&&st.batching===!1||!q.isBatchedMesh&&st.batching===!0||q.isBatchedMesh&&st.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&st.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&st.instancing===!1||!q.isInstancedMesh&&st.instancing===!0||q.isSkinnedMesh&&st.skinning===!1||!q.isSkinnedMesh&&st.skinning===!0||q.isInstancedMesh&&st.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&st.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&st.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&st.instancingMorph===!1&&q.morphTexture!==null||st.envMap!==zt||it.fog===!0&&st.fog!==vt||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==rt.numPlanes||st.numIntersection!==rt.numIntersection)||st.vertexAlphas!==Yt||st.vertexTangents!==qt||st.morphTargets!==Vt||st.morphNormals!==re||st.morphColors!==P||st.toneMapping!==V||st.morphTargetsCount!==$)&&(xt=!0):(xt=!0,st.__version=it.version);let Bt=st.currentProgram;xt===!0&&(Bt=Ye(it,W,q));let Zt=!1,se=!1,ae=!1,oe=Bt.getUniforms(),$t=st.uniforms;if(Dt.useProgram(Bt.program)&&(Zt=!0,se=!0,ae=!0),it.id!==F&&(F=it.id,se=!0),Zt||O!==E){Ut.reverseDepthBuffer?(gt.copy(E.projectionMatrix),Vu(gt),Hu(gt),oe.setValue(z,"projectionMatrix",gt)):oe.setValue(z,"projectionMatrix",E.projectionMatrix),oe.setValue(z,"viewMatrix",E.matrixWorldInverse);let _e=oe.map.cameraPosition;_e!==void 0&&_e.setValue(z,Et.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&oe.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&oe.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,se=!0,ae=!0)}if(q.isSkinnedMesh){oe.setOptional(z,q,"bindMatrix"),oe.setOptional(z,q,"bindMatrixInverse");let _e=q.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),oe.setValue(z,"boneTexture",_e.boneTexture,L))}q.isBatchedMesh&&(oe.setOptional(z,q,"batchingTexture"),oe.setValue(z,"batchingTexture",q._matricesTexture,L),oe.setOptional(z,q,"batchingIdTexture"),oe.setValue(z,"batchingIdTexture",q._indirectTexture,L),oe.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&oe.setValue(z,"batchingColorTexture",q._colorsTexture,L));let fe=nt.morphAttributes;if((fe.position!==void 0||fe.normal!==void 0||fe.color!==void 0)&&Ft.update(q,nt,Bt),(se||st.receiveShadow!==q.receiveShadow)&&(st.receiveShadow=q.receiveShadow,oe.setValue(z,"receiveShadow",q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&($t.envMap.value=zt,$t.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&W.environment!==null&&($t.envMapIntensity.value=W.environmentIntensity),se&&(oe.setValue(z,"toneMappingExposure",b.toneMappingExposure),st.needsLights&&Qr($t,ae),vt&&it.fog===!0&&at.refreshFogUniforms($t,vt),at.refreshMaterialUniforms($t,it,k,D,m.state.transmissionRenderTarget[E.id]),ns.upload(z,Ii(st),$t,L)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ns.upload(z,Ii(st),$t,L),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&oe.setValue(z,"center",q.center),oe.setValue(z,"modelViewMatrix",q.modelViewMatrix),oe.setValue(z,"normalMatrix",q.normalMatrix),oe.setValue(z,"modelMatrix",q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let _e=it.uniformsGroups;for(let Qe=0,Ee=_e.length;Qe<Ee;Qe++){let pn=_e[Qe];G.update(pn,Bt),G.bind(pn,Bt)}}return Bt}function Qr(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Li(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,W,nt){Ct.get(E.texture).__webglTexture=W,Ct.get(E.depthTexture).__webglTexture=nt;let it=Ct.get(E);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let nt=Ct.get(E);nt.__webglFramebuffer=W,nt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,nt=0){R=E,_=W,T=nt;let it=!0,q=null,vt=!1,Lt=!1;if(E){let zt=Ct.get(E);if(zt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(z.FRAMEBUFFER,null),it=!1;else if(zt.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(zt.__hasExternalTextures)L.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Vt=E.depthTexture;if(zt.__boundDepthTexture!==Vt){if(Vt!==null&&Ct.has(Vt)&&(E.width!==Vt.image.width||E.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Lt=!0);let qt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?q=qt[W][nt]:q=qt[W],vt=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?q=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[nt]:q=qt,h.copy(E.viewport),v.copy(E.scissor),I=E.scissorTest}else h.copy(X).multiplyScalar(k).floor(),v.copy(J).multiplyScalar(k).floor(),I=ft;if(Dt.bindFramebuffer(z.FRAMEBUFFER,q)&&it&&Dt.drawBuffers(E,q),Dt.viewport(h),Dt.scissor(v),Dt.setScissorTest(I),vt){let zt=Ct.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,zt.__webglTexture,nt)}else if(Lt){let zt=Ct.get(E.texture),Yt=W||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.__webglTexture,nt||0,Yt)}F=-1},this.readRenderTargetPixels=function(E,W,nt,it,q,vt,Lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(St=St[Lt]),St){Dt.bindFramebuffer(z.FRAMEBUFFER,St);try{let zt=E.texture,Yt=zt.format,qt=zt.type;if(!Ut.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-it&&nt>=0&&nt<=E.height-q&&z.readPixels(W,nt,it,q,At.convert(Yt),At.convert(qt),vt)}finally{let zt=R!==null?Ct.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,W,nt,it,q,vt,Lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(St=St[Lt]),St){let zt=E.texture,Yt=zt.format,qt=zt.type;if(!Ut.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-it&&nt>=0&&nt<=E.height-q){Dt.bindFramebuffer(z.FRAMEBUFFER,St);let Vt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),z.readPixels(W,nt,it,q,At.convert(Yt),At.convert(qt),0);let re=R!==null?Ct.get(R).__webglFramebuffer:null;Dt.bindFramebuffer(z.FRAMEBUFFER,re);let P=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await zu(z,P,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Vt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.deleteBuffer(Vt),z.deleteSync(P),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,nt=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let it=Math.pow(2,-nt),q=Math.floor(E.image.width*it),vt=Math.floor(E.image.height*it),Lt=W!==null?W.x:0,St=W!==null?W.y:0;L.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,Lt,St,q,vt),Dt.unbindTexture()},this.copyTextureToTexture=function(E,W,nt=null,it=null,q=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,E=arguments[1],W=arguments[2],q=arguments[3]||0,nt=null);let vt,Lt,St,zt,Yt,qt;nt!==null?(vt=nt.max.x-nt.min.x,Lt=nt.max.y-nt.min.y,St=nt.min.x,zt=nt.min.y):(vt=E.image.width,Lt=E.image.height,St=0,zt=0),it!==null?(Yt=it.x,qt=it.y):(Yt=0,qt=0);let Vt=At.convert(W.format),re=At.convert(W.type);L.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let P=z.getParameter(z.UNPACK_ROW_LENGTH),V=z.getParameter(z.UNPACK_IMAGE_HEIGHT),B=z.getParameter(z.UNPACK_SKIP_PIXELS),$=z.getParameter(z.UNPACK_SKIP_ROWS),st=z.getParameter(z.UNPACK_SKIP_IMAGES),Pt=E.isCompressedTexture?E.mipmaps[q]:E.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Pt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,St),z.pixelStorei(z.UNPACK_SKIP_ROWS,zt),E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,Yt,qt,vt,Lt,Vt,re,Pt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,Yt,qt,Pt.width,Pt.height,Vt,Pt.data):z.texSubImage2D(z.TEXTURE_2D,q,Yt,qt,vt,Lt,Vt,re,Pt),z.pixelStorei(z.UNPACK_ROW_LENGTH,P),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,V),z.pixelStorei(z.UNPACK_SKIP_PIXELS,B),z.pixelStorei(z.UNPACK_SKIP_ROWS,$),z.pixelStorei(z.UNPACK_SKIP_IMAGES,st),q===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Dt.unbindTexture()},this.copyTextureToTexture3D=function(E,W,nt=null,it=null,q=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,E=arguments[2],W=arguments[3],q=arguments[4]||0);let vt,Lt,St,zt,Yt,qt,Vt,re,P,V=E.isCompressedTexture?E.mipmaps[q]:E.image;nt!==null?(vt=nt.max.x-nt.min.x,Lt=nt.max.y-nt.min.y,St=nt.max.z-nt.min.z,zt=nt.min.x,Yt=nt.min.y,qt=nt.min.z):(vt=V.width,Lt=V.height,St=V.depth,zt=0,Yt=0,qt=0),it!==null?(Vt=it.x,re=it.y,P=it.z):(Vt=0,re=0,P=0);let B=At.convert(W.format),$=At.convert(W.type),st;if(W.isData3DTexture)L.setTexture3D(W,0),st=z.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)L.setTexture2DArray(W,0),st=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let Pt=z.getParameter(z.UNPACK_ROW_LENGTH),xt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Bt=z.getParameter(z.UNPACK_SKIP_PIXELS),Zt=z.getParameter(z.UNPACK_SKIP_ROWS),se=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,V.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,V.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,zt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qt),E.isDataTexture||E.isData3DTexture?z.texSubImage3D(st,q,Vt,re,P,vt,Lt,St,B,$,V.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(st,q,Vt,re,P,vt,Lt,St,B,V.data):z.texSubImage3D(st,q,Vt,re,P,vt,Lt,St,B,$,V),z.pixelStorei(z.UNPACK_ROW_LENGTH,Pt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Zt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,se),q===0&&W.generateMipmaps&&z.generateMipmap(st),Dt.unbindTexture()},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Dt.unbindTexture()},this.resetState=function(){_=0,T=0,R=null,Dt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===cl?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===qr?"display-p3":"srgb"}};var ds=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ei=class extends Ge{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function kg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,o=2*e-i;break;case $l:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:a=t,l=2*i-e;break;case $l:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),y=x*x,m=y*x,g=-f*m+2*f*y-f*x,C=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,b=(-1-d)*m+(1.5+d)*y+.5*x,w=d*m-d*y;for(let _=0;_!==o;++_)r[_]=g*a[u+_]+C*a[c+_]+b*a[l+_]+w*a[p+_];return r}},Yo=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),p=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*u;return r}},qo=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case Co:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,f=p-i,d=p+i;for(let x=0;x!==i;++x){let y=e[p+x];if(y!==e[f+x]||y!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Co;var Ai=class extends un{constructor(t,e,i){super(t,e,i)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Tr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends un{};Zo.prototype.ValueTypeName="color";var $o=class extends un{};$o.prototype.ValueTypeName="number";var jo=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends un{InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends un{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Tr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends un{};Ko.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],x=c[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null}}},Bg=new Jo,Qo=class{constructor(t){this.manager=t!==void 0?t:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vr=class extends ks{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},za=new me,zc=new j,Vc=new j,Hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(zc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(za),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hc=new me,Cs=new j,Va=new j,tl=class extends Hr{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Cs),Va.copy(i.position),Va.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Va),i.updateMatrixWorld(),s.makeTranslation(-Cs.x,-Cs.y,-Cs.z),Hc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc)}},Gr=class extends ks{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},el=class extends Hr{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new el}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var dl="\\[\\]\\.:\\/",zg=new RegExp("["+dl+"]","g"),fl="[^"+dl+"]",Vg="[^"+dl.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",fl),Gg=/(WCOD+)?/.source.replace("WCOD",Vg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),Yg=new RegExp("^"+Hg+Gg+Wg+Xg+"$"),qg=["material","materials","bones","map"],nl=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let e=Yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=nl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W0=new Float32Array(1);var Bs=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xr=class extends On{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function ph(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,a=0,o=new WeakMap;function l(u,p){let f=Math.min(1.35,devicePixelRatio||1,1024/Math.max(u,p));e=n.width=Math.max(1,Math.round(f*u)),i=n.height=Math.max(1,Math.round(f*p)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function c(u,p){a||(a=requestAnimationFrame(()=>{if(a=0,!s)return;let f=s.data;f.fill(0),r.fill(1/0),u.updateMatrixWorld(!0),p.updateMatrixWorld(!0);let d=new me().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);u.traverse(x=>{if(!x.isMesh||!x.userData.zone)return;let y=x.geometry,m=x.material,g=y.attributes.position.array,C=y.index.array,b=y.attributes.color?.array,w=y.attributes.uv?.array,_=new me().multiplyMatrices(d,x.matrixWorld).elements,T=new Float32Array(g.length),R;if(w&&m.map){let h=m.map.image;o.has(h)||o.set(h,h.getContext("2d").getImageData(0,0,h.width,h.height)),R=o.get(h)}let F=m.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),O=m.userData.flux;for(let h=0;h<g.length;h+=3){let v=g[h],I=g[h+1],N=g[h+2];T[h]=(_[0]*v+_[4]*I+_[8]*N+_[12]+1)*e*.5,T[h+1]=(1-_[1]*v-_[5]*I-_[9]*N-_[13])*i*.5,T[h+2]=(_[2]*v+_[6]*I+_[10]*N+_[14])*p.far*i*p.zoom/(2*(p.top-p.bottom))}for(let h=0;h<C.length;h+=3){let v=3*C[h],I=3*C[h+1],N=3*C[h+2],S=T[v],A=T[v+1],D=T[v+2],k=T[I]-S,U=T[I+1]-A,H=T[I+2]-D,X=T[N]-S,J=T[N+1]-A,ft=T[N+2]-D,ht=k*J-U*X;if(ht>=-1e-8)continue;let K=Math.max(0,Math.ceil(Math.min(S,T[I],T[N])-.5)),ct=Math.min(e-1,Math.floor(Math.max(S,T[I],T[N])-.5)),gt=Math.max(0,Math.ceil(Math.min(A,T[I+1],T[N+1])-.5)),_t=Math.min(i-1,Math.floor(Math.max(A,T[I+1],T[N+1])-.5));if(K>ct||gt>_t)continue;let Et=U*ft-H*J,Tt=H*X-k*ft,Mt=Math.sqrt(Et*Et+Tt*Tt+ht*ht),kt=Math.max(0,(-.42*Et-.67*Tt-.6*ht)/Mt),Nt=O?O*(.65-.35*ht/Mt):.63+.49*kt,z=F[0]*Nt,Kt=F[1]*Nt,Ht=F[2]*Nt;for(let Ut=gt;Ut<=_t;Ut++)for(let Dt=K;Dt<=ct;Dt++){let jt=Dt+.5-S,Ct=Ut+.5-A,L=(jt*J-Ct*X)/ht,M=(Ct*k-jt*U)/ht,Y=1-L-M;if(L<-1e-5||M<-1e-5||Y<-1e-5)continue;let Z=Ut*e+Dt,ot=D+H*L+ft*M;if(ot>=r[Z])continue;r[Z]=ot;let Q=4*Z;if(b)for(let ut=0;ut<3;ut++)f[Q+ut]=255*Math.sqrt(Math.max(0,Nt*(Y*b[v+ut]+L*b[I+ut]+M*b[N+ut])));else if(R){let ut=2*C[h],at=2*C[h+1],et=2*C[h+2],bt=Math.min(R.width-1,Math.max(0,Math.floor(R.width*(w[ut]*Y+w[at]*L+w[et]*M)))),pt=4*(Math.min(R.height-1,Math.max(0,Math.floor(R.height*(1-w[ut+1]*Y-w[at+1]*L-w[et+1]*M))))*R.width+bt);for(let lt=0;lt<3;lt++)f[Q+lt]=Nt*R.data[pt+lt]}else f[Q]=z,f[Q+1]=Kt,f[Q+2]=Ht;f[Q+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function Zg(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),a=r*r,o=0;for(let c=0;c<=48;c++)for(let u=0;u<=48;u++){let p=(c/48-.5)*t.h,f=(u/48-.5)*t.w,d=n.kit===2?1/(1+(.25*f*f+(p+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(p+t.h/2)**2:f*f+p*p)/1600):0;if(t.route.runs)d=globalThis.Wind.flux(t.route,f,p,a);else for(let x=1;x<t.route.points.length;x++){let[y,m,g,C]=t.route.points[x],b=t.route.points[x-1],w=Math.hypot(y-b[0],m-b[1],g-b[2]),_=2*t.rt*Math.sin((Math.PI*2*u/48-1.5*Math.PI-C)*.5),T=9+n.tape*.5+g-c/48*t.h,R=a+_*_+T*T;d+=w/(R*Math.sqrt(R))}o=Math.max(o,d),s[u+49*c]=d}let l=.61/Math.max(1e-5,o);return(c,u,p)=>{let f=t.tube?Math.atan2(c,-u)/(2*Math.PI)+.5:c/t.w+.5,d=t.tube?(p-t.zi)/t.h:u/t.h+.5,x=Math.min(48-1e-5,Math.max(0,f*48)),y=Math.min(48-1e-5,Math.max(0,d*48)),m=x|0,g=y|0,C=49*g+m;return x-=m,y-=g,(.39+l*((1-y)*((1-x)*s[C]+x*s[C+1])+y*((1-x)*s[C+49]+x*s[C+49+1])))*n.exposure}}function mh(n,t,e,i,s){let r=n.v,a=new Float32Array(r.length),o=s?Zg(t,e):null;for(let l=0;l<r.length;l+=3){let c=r[l],u=r[l+1],p=r[l+2],f=e.tube?Math.hypot(c,u)-e.ri:p-e.D,d=n.ink?.[l]||0,x=n.ink?.[l+1]||0,y=n.ink?.[l+2]||0;if(s){let m=Math.max(.2,f-.1*(d+x+y)),g=t.colour?2.16:1.55,C=o(c,u,p)*Math.exp(-g*(m-1)-.132*(d+x+y)),b=Math.max(.003,C);a[l]=.005+b*(.35+.82*i.r)*Math.exp(-.3*d-.052*x-.028*y),a[l+1]=.004+b*(.3+.74*i.g)*Math.exp(-.045*d-.55*x-.045*y),a[l+2]=.003+b*(.23+.664*i.b)*Math.exp(-.035*d-.053*x-1.045*y)}else{let m=.74+.18*Math.max(0,Math.min(1,(t.hi-f)/(t.hi-t.lo)));a[l]=m*i.r*Math.exp(-.06*d),a[l+1]=m*i.g*Math.exp(-.06*x),a[l+2]=m*i.b*Math.exp(-.06*y)}}if(s&&t.scatter>0){let l=new Float32Array(a.length),c=new Uint16Array(a.length/3),u=n.t;for(let p=0;p<2;p++){l.fill(0),c.fill(0);for(let f=0;f<u.length;f+=3){let d=u[f],x=u[f+1],y=u[f+2];if(!(!e.tube&&(r[3*d+2]<=e.D+.01||r[3*x+2]<=e.D+.01||r[3*y+2]<=e.D+.01))){c[d]+=2,c[x]+=2,c[y]+=2;for(let m=0;m<3;m++){let g=3*d+m,C=3*x+m,b=3*y+m;l[g]+=a[C]+a[b],l[C]+=a[g]+a[b],l[b]+=a[g]+a[C]}}}for(let f=0;f<a.length;f++)c[f/3|0]&&(a[f]+=t.scatter*(l[f]/c[f/3|0]-a[f]))}}return a}var gh={type:"change"},ml={type:"start"},xh={type:"end"},$r=new Fs,_h=new on,$g=Math.cos(70*sh.DEG2RAD),we=new j,ke=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pl=1e-6,jr=class extends Xr{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new hn,this._lastTargetPosition=new j,this._quat=new hn().setFromUnitVectors(t.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new j,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new j,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Kg.bind(this),this._onPointerDown=jg.bind(this),this._onPointerUp=Jg.bind(this),this._onContextMenu=r0.bind(this),this._onMouseWheel=e0.bind(this),this._onKeyDown=n0.bind(this),this._onTouchStart=i0.bind(this),this._onTouchMove=s0.bind(this),this._onMouseDown=Qg.bind(this),this._onMouseMove=t0.bind(this),this._interceptControlDown=a0.bind(this),this._interceptControlUp=o0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gh),this.update(),this.state=ue.NONE}update(t=null){let e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ke:i>Math.PI&&(i-=ke),s<-Math.PI?s+=ke:s>Math.PI&&(s-=ke),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=we.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):($r.origin.copy(this.object.position),$r.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($r.direction))<$g?this.object.lookAt(this.target):(_h.setFromNormalAndCoplanarPoint(this.object.up,this.target),$r.intersectPlane(_h,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pl||this._lastTargetPosition.distanceToSquared(this.target)>pl?(this.dispatchEvent(gh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ke/60*this.autoRotateSpeed*t:ke/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ke*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function jg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Kg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Jg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xh),this.state=ue.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qg(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ue.DOLLY;break;case Ri.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}break;case Ri.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(ml)}function t0(n){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function e0(n){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(n.preventDefault(),this.dispatchEvent(ml),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(xh))}function n0(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function i0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ue.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ue.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(ml)}function s0(n){switch(this._trackPointer(n),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ue.NONE}}function r0(n){this.enabled!==!1&&n.preventDefault()}function a0(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o0(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Kr=class extends ds{constructor(){super();let t=new Ti;t.deleteAttribute("uv");let e=new ei({side:Le}),i=new ei,s=new Gr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new he(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new he(t,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new he(t,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new he(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new he(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new he(t,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new he(t,i);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let f=new he(t,gs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new he(t,gs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let x=new he(t,gs(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);let y=new he(t,gs(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new he(t,gs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new he(t,gs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function gs(n){let t=new ti;return t.color.setScalar(n),t}var{sin:Ke,cos:gl,abs:yh}=Math,l0=0,Vs=new Float32Array(65536),_l=1124;for(let n=0;n<65536;n++)_l=Math.imul(_l,1664525)+1013904223>>>0,Vs[n]=_l/2147483648-1;function xe(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(Vs[s&65535]*(1-n)+Vs[s+1&65535]*n)*(1-t)+(Vs[s+257&65535]*(1-n)+Vs[s+258&65535]*n)*t}var xl=n=>Math.max(0,Math.min(n,1));function vh(n,t){return xe(n*.065,t*.065)+.47*xe(.16*n,.16*t)+.21*xe(n*.36,t*.36)+.1*xe(n*.86,t*.86)+.05*xe(n*1.65,t*1.65)+.03*xe(n*4.9,t*4.9)}function Mh(n,t){let e=t+1.39*xe(n/61,t/13)+.52*xe(n/24,t/8)+.22*xe(n/9.6,t/5),i=e+.09*xe(n/6,e/2)+.55*Ke(n/26+t*.32),s=xe(n*.039,i*.74),r=xe(n*.12,i*4.8),a=xe(n*.31,i*9.5),o=((n+189.8)%104-47)/24,l=(e-6.7+1.4*Ke(n*.025))/2.7,c=o*o+l*l,u=.8*Math.exp(-c)*Ke(l*2),p=i*3.47+u*4.6+.43*s+1.7*xe(n*.015,i*.28),f=xl(Ke(p)*.5+.5),d=Math.max(0,xe(n*.2,i*6.48)-.32);return .99+.24*xe(n/50,e*.28)+.12*s+.115*r+.065*a+.044*Ke(p*4.74)-.19*f**6+.1*Ke(p)-.44*d-.17*Math.exp(-c*3)+.09*Ke(9*c)*Math.exp(-c)}function bh(n,t,e,i,s){let r=e*.034+i*.021,a=.86+.19*Ke(r*1.92)+.14*Ke(r*4.32+1.3)+.25*Math.pow(Math.max(0,gl(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,Ke(r*3.25)),8),o=.85+.26*gl(2*s+.2)+.27*Math.pow(Math.max(0,gl(4*s-2)),6);return .04+(.076*xe(n*.013,t*9)+.052*xe(n*.19,t*13)+.025*xe(n*.31,t*6))+(l0===1?.37*a+.63*o:a)}function Sh(n,t,e){let i=n+.26*t,s=t-.27*n,r=vh(i*.38+12,s*.38+5),a=vh(i,s)*.62+r*.78,o=yh(Ke((i+.83*s)*.105+a+xe(n*.027,t*.024+5))),l=yh(Ke((i-.56*s)*.144+a*1.6-.41)),c=xl(.65+.6*xe(i*.04,s*.053)),u=(.27*Math.exp(-o*9)+.42*Math.exp(-o*37)+.19*Math.exp(-l*25))*c,p=xl(.58+.47*xe(i*.026,s*.031+62))*Math.exp(-o*4);return e===0?1+.047*r+.055*a-u-.13*p:1+.16*r+.16*a+4.4*u+.7*p}var Jr=n=>n.shape!==2&&!n.colour&&n.vertical;var Hs=(...n)=>new j(...n),c0=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function wh(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new Br({canvas:e,context:s,...i}):ph(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let a=new ds,o=new hs(-1,1,1,-1,.1,9e3),l=new jn,c=new jr(o,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,a.add(l),s){let v=new us(r),I=new Kr;a.environment=v.fromScene(I,.03).texture,a.environmentIntensity=.46,I.dispose(),v.dispose()}a.add(new Vr(16776437,13754592,.91));for(let[v,I,N]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let S=new Wr(N,I);S.position.set(...v),a.add(S)}function u(){let v=document.createElement("canvas");v.width=v.height=256;let I=v.getContext("2d"),N=I.createRadialGradient(128,128,0,128,128,128);for(let[A,D]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])N.addColorStop(A,"rgba(22,39,42,"+D+")");I.fillStyle=N,I.fillRect(0,0,256,256);let S=new he(new cs(1,1),new ti({transparent:!0,map:new Ei(v),depthWrite:!1,opacity:.77}));return a.add(S),S.rotation.x=-Math.PI*.5,S}let p=u(),f=0,d,x,y,m,g=null,C="",b=null;function w(){r.render(a,o)}c.addEventListener("change",w);function _(){let v=[d.style,d.marble,x.w,x.h,x.round,ze(d)[0]].join();if(C===v)return g;g?.dispose(),C=v;let I=document.createElement("canvas"),N=I.width=640,S=I.height=640,A=I.getContext("2d"),D=A.createImageData(N,S),k=new ne(ze(d)[0]).convertLinearToSRGB().toArray();for(let U=0;U<S;U++)for(let H=0;H<N;H++){let X=4*(H+U*N),J=x.A*(H/N*2-1),ft=x.B*(1-U/S*2),ht=J,K=ft;x.round?(ht=Math.atan2(ft,J)*x.A,K=x.A-Math.hypot(J,ft)):x.A-Math.abs(J)<x.B-Math.abs(ft)?(ht=ft,K=x.A-Math.abs(J)):K=x.B-Math.abs(ft);let ct=d.style===3?Mh(ht,K):d.style===4?bh(ht,K,J,ft,0):Sh(J,ft,d.marble);for(let gt=0;gt<3;gt++)D.data[X+gt]=255*k[gt]*ct;D.data[X+3]=255}return A.putImageData(D,0,0),g=new Ei(I),g.colorSpace=$e,g.anisotropy=4,g}function T(v,I,N,S={}){let A=new zn,D=v.v,k=ze(d);A.setAttribute("position",new Ae(D,3)),A.setIndex(new Ae(v.t,1)),A.computeVertexNormals();let U;if(I==="picture"){let X=y&&f!==8,J=mh(v,d,x,new ne(d.colour?"#fffdf9":k[3]),X);A.setAttribute("color",new Ae(J,3)),U=new ei({vertexColors:!0,color:X?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:X?.1:.22}),U.userData.flux=X?.15+.085*d.dimmer:0,U.customProgramCacheKey=()=>String(U.userData.flux),X&&(U.onBeforeCompile=ft=>{ft.fragmentShader=ft.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(d.dimmer||10)).toFixed(3)};`)})}else{let X=!x.tea&&d.style>=3&&v.idx===0&&!d.monoView,J={color:k[v.idx]||8556690,flatShading:I!=="picture",roughness:X&&d.style===4?.36:.57,metalness:X&&d.style===4?.52:.075,...S};if(X){let ft=new Float32Array(D.length/3*2);for(let ht=0,K=0;ht<D.length;ht+=3,K+=2)ft[K]=.5+.5*D[ht]/x.A,ft[K+1]=.5+.5*(I==="foot"&&!x.tube?D[ht+2]-22:D[ht+1])/x.B;A.setAttribute("uv",new Ae(ft,2)),J.map=_(),J.color=16777215}U=new ei(J)}let H=new he(A,U);return H.userData={zone:I,name:N},l.add(H),H}function R(v){for(let I of[...l.children])(!v||v(I))&&(l.remove(I),I.geometry.dispose(),I.material.dispose())}function F(v,I,N,S,A,D=!0){d=v,x=Me(d),y=S,f=N,m=I,R(),l.rotation.x=x.tube||f===8&&!Jr(d)?-Math.PI/2:0,a.environmentIntensity=f===7&&!y||f===8?.19:.46;let k=[null,null,null,["rear","foot","light"],x.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][f];x.tea&&f===4&&(k=["foot"]);for(let H of I.parts)if(!(H.zone==="locks"||k&&!k.includes(H.zone)))for(let X of H.pieces)T(X,H.zone,H.name);if((!k||k.includes("picture"))&&T(Hl(d,A,!0).mono,"picture","Lithophane"),f===8&&Jr(d))for(let H of I.ribs||[])T(H,"rib",H.name,{color:14982472,metalness:.1});for(let H of I.refs){let X=H.name==="LED tape";if(H.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(f)&&T(H,"guide",H.name,{color:H.c,emissive:H.c,emissiveIntensity:.31});continue}(f===6||f===3||f===4||H.name==="LED tea light"&&f!==7&&f!==8)&&T(H,X?"strip":"kit",H.name,H.name==="LED tea light"?{color:15985366,...y?{emissive:16756294,emissiveIntensity:.035*d.dimmer}:{}}:{color:H.c,...X&&y?{emissive:16756294,emissiveIntensity:.054*d.dimmer}:{}})}if(f===6)for(let H of l.children){let X=H.userData.zone;x.tube?(H.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[X],X==="diffuser"&&(H.position.x=x.A*2.35),X==="picture"&&(H.position.x=x.A*4.64)):(H.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[X],X==="foot"&&(H.position.y=-38))}let U=new Bn().setFromObject(l,!0);b={center:U.getCenter(Hs()),size:U.getSize(Hs())},p.visible=f===9||f===8||f===0||f===1||f===2||f===5,p.position.set(b.center.x,U.min.y-.4,b.center.z),p.scale.set(b.size.x*1.72,b.size.z*1.94,1),D?h():w()}function O(){let v=t.clientWidth,I=t.clientHeight;if(!v||!I||(r.setSize(v,I,!1),!b))return;let{size:N}=b,S=o.position.clone().sub(c.target).normalize(),A=Hs().crossVectors(o.up,S).normalize(),D=Hs().crossVectors(S,A);function k(H){return Math.abs(H.x)*N.x+Math.abs(H.y)*N.y+Math.abs(H.z)*N.z}let U=Math.max(k(D)/(.86*I),k(A)/(.86*v))*I/2;o.left=-U*v/I,o.right=U*v/I,o.top=U,o.bottom=-U,o.updateProjectionMatrix(),w()}function h(){if(!b)return;o.zoom=1;let v=f===9?x.tube?[.48,.29,1]:[.42,.39,1]:f===8?Jr(d)?[1,.58,.9]:[.6,1,.84]:x.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][f]:c0[f];c.target.copy(b.center),o.position.copy(b.center).addScaledVector(Hs(...v).normalize(),1200),c.update(),O()}new ResizeObserver(O).observe(t),n("home").onclick=h;for(let[v,I]of[["plus",1.22],["minus",1/1.22]])n(v).onclick=()=>{o.zoom=Math.max(.42,Math.min(9,o.zoom*I)),o.updateProjectionMatrix(),w()};return{show:F,home:h}}function yl(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape===2&&n.style===5&&n.grain>0?"normal(auto)":""}function vl(n){return n.shape===2&&!n.kit&&!!n.mounts&&!n.calibration}function Gs(n){let t=Me(n),e=xn(n),i=new Map;if(n.colour){let s=Tn(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${Be[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${_n}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${Be[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+Cl(n)+`
White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.
`:""}Housing   ${t.tube?"\xD8"+Ce(t.A*2)+" \xD7 "+Ce(t.zt+3.75):Ce(t.A*2)+" \xD7 "+Ce(t.B*2)+" \xD7 "+Ce(t.F)} without stand
Pattern   ${qe[n.style]} | ${(t.tube?nn:en)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+Ce(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${ci(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape===2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${yl(n)?"The Simple stand requests "+(n.shape===2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${vl(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":hi(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${Fi}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function Th(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),a=i.height=Math.round(t*s),o=i.getContext("2d",{willReadFrequently:!0});if(e){let c=Math.max(r/e.width,a/e.height);o.drawImage(e,(r-c*e.width)/2,(a-c*e.height)/2,c*e.width,c*e.height);let u=o.getImageData(0,0,r,a),p=u.data;for(let f=0;f<p.length;f+=4){let d=p[f]*.21+p[f+1]*.72+p[f+2]*.07;p[f]=p[f+1]=p[f+2]=d}o.putImageData(u,0,0)}else{let p=function(O,h,v,I,N,S=1){o.strokeStyle=N,o.lineWidth=S,o.beginPath(),o.moveTo(O,h),o.lineTo(v,I),o.stroke()},f=function(O,h){o.fillStyle=h,o.beginPath();for(let v of O)o.lineTo(...v);o.closePath(),o.fill()},d=function(O,h,v,I){o.fillStyle=I,o.beginPath(),o.arc(O,h,v,0,Math.PI*2),o.fill()},_=function(O,h,v,I){let N=[[O,h-v]];for(let S of[-1,1]){let A=[];for(let D=0;D<16;D++){let k=(D+1)/17;A.push([O+v*S*(.015+.108*k)*(.6+.65*u()),h-v*(1-k)],[O+v*S*(.009+.046*k),h-v*(1-k+.022)])}S>0&&A.reverse(),N.push(...A)}f(N,I),p(O,h-v*.47,O,h+1,I,Math.max(1,v*.019))},T=function(O,h,v,I){let N=O.map(([A,D])=>[A*r,D*a]),S=[];for(let A=1;A<N.length;A++){let[D,k]=N[A-1],[U,H]=N[A];for(let X=D;X<U;X+=1.75){let J=(X-D)/(U-D),ft=k+(H-k)*J+a*(.003*Math.sin(.06*X)+.0025*Math.cos(.102*X)+.0035*(u()-.5)+.0045*Math.sin(.031*X))*Math.sin(Math.PI*J);S.push([X,ft])}}if(f([...S,[r+2,y],[-2,y]],x(h)),v)for(let[A,D]of S){let k=Math.sin(A*.025)*.018+.019,U=(k+u()*.026)*a,H=U*(.55+.6*Math.sin(A*.033));D<y-.13*a&&f([[A-1,D],[A+2,D],[A+H,D+U]],"rgba(255,255,255,"+(.4*u()+.16)+")")}if(I)for(let[A,D]of S)u()<.7&&_(A,D+5,I*a*(.17+.83*u()**2),x(h))},c=18042,u=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,x=O=>"rgb("+O+","+O+","+O+")",y=.673*a,m=r*.634,g=.3*a,C=.184*Math.min(r,a),b=o.createLinearGradient(0,0,0,y);for(let[O,h]of[[0,131],[.32,213],[.74,251],[1,185]])b.addColorStop(O,x(h));o.fillStyle=b,o.fillRect(0,0,r,a);let w=o.createRadialGradient(m,g,C*.92,m,g,2.1*C);w.addColorStop(0,"#fff7"),w.addColorStop(1,"#fff0"),o.fillStyle=w,o.fillRect(0,0,r,a),d(m,g,C,"white");for(let O=0;O<96;O++){let h=u()*r,v=u()*.22*a;d(h,v,.4+u()*1.6,"#ffffffaa")}for(let O=0;O<16;O++){let h=u()*r-.1*r,v=(.06+.34*u())*a,I=r*(.06+u()*.36);f([[h,v],[h+I*.55,v-a*.0035],[h+I,v+2],[h+I*.38,v+3]],"#ffffff4a")}for(let O=0;O<6;O++){let h=r*(.18+O*.041),v=a*(.205-.028*Math.sin(O*1.25)-O*.008),I=(.007+u()*.006)*r;o.strokeStyle="#414141",o.lineWidth=2.3,o.beginPath(),o.moveTo(h-I,v-.55*I),o.quadraticCurveTo(h-.2*I,v-.4*I,h,v),o.quadraticCurveTo(h+.3*I,v-.55*I,h+I,v-.45*I),o.stroke()}T([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),T([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),T([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),T([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),T([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),T([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let R=document.createElement("canvas");R.width=r,R.height=a,R.getContext("2d").drawImage(i,0,0);for(let O=Math.floor(y);O<a;O+=2){let h=O-y,v=h/(a-y);o.drawImage(R,0,y-h*.86,r,2,(u()-.5)*v*28,O,r,2),o.fillStyle="rgba(240,240,240,"+(.41-.09*v)+")",o.fillRect(0,O,r,2);for(let N=0;N<7;N++){let S=u()*r;p(S,O,S+u()*r*.14,O,"#ffffff42",1+u())}let I=(.11+.42*v)*r*u()**2;p(m-I*.5+(u()-.5)*r*.08,O,m+I*.47,O,"#ffffffaa",u()*2)}for(let O of[0,1]){let h=O*r,v=O?-1:1,I=O?.94:.87;f([[h,a*I],[h+v*r*.42,a],[h,a]],"#292929");for(let N=0;N<74;N++){let S=u()**2*.42;_(h+v*S*r,a*(I+(1-I)*S/.42)+.026*a,(.1+.36*u()**3)*a*(1-S/.42),x(26+Math.round(u()*22)))}}let F=o.createLinearGradient(0,a*.8,0,a);F.addColorStop(0,"#12121200"),F.addColorStop(1,"#12121299"),o.fillStyle=F,o.fillRect(0,.8*a,r,a*.2)}let l=new Ei(i);return l.anisotropy=4,l.colorSpace=vn,l}function Eh(n,t){let e=Array(10).fill(!1),i=-1,s=(P,V)=>'<button class="secondary" id="'+P+'">'+V+"</button>",r=(P,V)=>'<button class="primary full" id="'+P+'">'+V+"</button>";function a(){let P=ca(_),V=P.optimum.toFixed(2),B=_.pitch===P.optimum,$=P.mb>=1e3?(P.mb/1e3).toFixed(2)+" GB":P.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(P.heavy?"warn":"")+'"><div class="between"><b>'+P.level+"</b>"+(B?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+V+" mm</button>")+"</div><p>"+V+" mm is suggested for this nozzle and picture type. "+(P.ratio>1.01?P.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(P.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+rt("Dense surface STL",$)+rt("Working memory scale",P.mem>=1e3?(P.mem/1e3).toFixed(2)+" GB":P.mem+" MB")+lt("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let o=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(h.tea?_n:Fi)+"</p></div>";function l(){let P=bs(_),V=e.filter(Boolean).length;return pt("Assembly checklist","Exploded \u2197","explode")+lt("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+V*10+'%"></div></div>'+rt("Completed",V+" / 10")+'<div class="buildlist">'+P.map(([B,$,st],Pt)=>'<div class="step '+(i===Pt?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+Pt+'" aria-label="Complete '+B+'" '+(e[Pt]?"checked":"")+'><button data-step="'+Pt+'"><span>'+String(Pt+1).padStart(2,"0")+"</span> "+B+"</button></div>"+(i===Pt?"<p>"+st+"</p>":"")+"</div>").join("")+"</div>"+r("getManual","Illustrated build guide \u2193")+at(s("getParts","Parts CSV \u2193"),s("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+vs(_).map(([,B,$,st])=>"<p><b>"+B+" \xD7 "+$+"</b><br>"+st+"</p>").join("")+"</details>"+rt("Lighting",globalThis.Wind.label(h.route))+o()}function c(P,V,B=!0){clearTimeout(X);let $=d("task");$.hidden=!1,d("job").textContent=P,d("bar").value=V,d("percentage").textContent=V+"%",d("cancel").hidden=!B,V===100&&(X=setTimeout(()=>$.hidden=!0,2500))}function u(P,V){_t(P,V),c("Download ready \xB7 "+(V.size>999999?(V.size/1e6).toFixed(2)+" MB":Math.ceil(V.size/1e3)+" KB"),100,!1)}let p=()=>new Promise(P=>requestAnimationFrame(()=>setTimeout(P,0)));async function f(P){if(U)return;let V=U={terminate(){}};Dt(),c("Preparing download",10);try{if(await p(),U!==V)return;let B=Be[_.shape],$,st=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(P){case"getParts":$=[B+"_Parts.csv",st?st.table(js(_)):js(_),"text/csv;charset=utf-8"];break;case"getManual":$=[B+"_Build_Guide.html",st?st.page(ha(_,Gs(_),e)):ha(_,Gs(_),e),"text/html;charset=utf-8"];break;case"notes2":$=[B+"_Assembly.txt",st?st.doc(Gs(_)):Gs(_),"text/plain;charset=utf-8"];break}if(c("Preparing "+$[0],85),await p(),U!==V)return;Ct(),u($[0],new Blob([$[1]],{type:$[2]}))}catch(B){Ct(),gt(B.message)}}let d=P=>n.getElementById(P),x=d("panel"),y=(P,V,B)=>Math.max(V,Math.min(P,B)),m=P=>P?" selected":"",g=P=>P?' class="active" aria-pressed="true"':' aria-pressed="false"',C=P=>JSON.parse(JSON.stringify(P)),b=()=>C(li),w=!1,_=b(),T=0,R=0,F=!0,O=null,h,v,I,N="",S={},A="",D=!1,k,U,H,X,J=0;try{v=wh(d)}catch(P){d("alert").textContent="The 3D preview could not start in this browser. File exports still work.",d("alert").hidden=!1,console.warn(P)}let ft={...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,P])=>P.length===3)),teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],flatW:[4,10,.1],flatH:[1,14,.1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[1,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02],ledH:[1,2.5,.1]},ht={standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],tape:[8,10],cut:[10,25,50]},K=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],ct=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function gt(P,V=!1){d("toast").hidden=!P,d("toast").firstElementChild.textContent=P,d("cancel").hidden=!V,V||setTimeout(()=>d("toast").hidden=!0,4700)}function _t(P,V){let B=document.createElement("a");B.href=URL.createObjectURL(V),B.download=P,document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(B.href),9e4)}function Et(){if(D||!O?.parts?.length)return null;let P=[1/0,1/0,1/0],V=[-1/0,-1/0,-1/0];for(let B of O.parts)for(let{v:$,t:st}of B.pieces){let Pt=0;for(let Bt of st)Bt>=Pt&&(Pt=Bt+1);let xt=$.length/Pt;for(let Bt=0;Bt<Pt;Bt++)for(let Zt=0;Zt<3;Zt++){let se=$[Bt*xt+Zt];se<P[Zt]&&(P[Zt]=se),se>V[Zt]&&(V[Zt]=se)}}return V.map((B,$)=>B-P[$])}let Tt=()=>({p:_,d:h,size:Et(),housing:Y(),busy:!!U,problem:!D&&!!(A||O?.issues?.length)}),Mt=t?()=>t(Tt()):ra(Tt,_t);function kt(){_=Al(_),_.manualCut&&(_.cut=Ce(_.customCut)),_.compact||(_.cluster=!1),_.shape===2&&(_.band=Math.max(5,_.band)),_.colour&&_.shape===2&&(_.colour=0,_.vertical=!0,_.brace=!0,_.pitch=_.nozzle===.2?.12:.2,gt("Luna prints upright. The photo is preserved in monochrome.")),_.colour&&(_.vertical=!1,_.brace=!1),_.pitch=Math.max(.06,_.pitch),_.colour&&(_.lo=Math.max(_.lo,_.shape===2?1.5:1),_.edge=Math.max(_.edge,_.lo),_.hi=Math.max(_.lo+.4,_.hi)),_.hi=Math.max(_.hi,_.lo+.25),h=Me(_),R=oa(R,!!h.tea,h.tube)}function Nt(P){let V=Kt(P),B;do B=V.next();while(!B.done);return B.value}let z=new Image;z.onload=()=>{let P=z.naturalWidth/3,V=z.naturalHeight/3;for(let[B,$,st,Pt]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let xt=document.createElement("canvas");xt.width=Math.round(Pt*P)-10,xt.height=Math.round(V)-10,xt.getContext("2d").drawImage(z,5+$*P,5+st*V,xt.width,xt.height,0,0,xt.width,xt.height),S[B]=xt}!N&&O&&Ut()},z.src="data:image/webp;base64,LUMA_ART_WEBP";function*Kt(P){let{m:V,n:B}=_.colour?Tn(_,P):xn(_,P),$=V+1,st=B+1,Pt=_.colour?new Uint8Array(3*$*st):null;if(!N){let $t=String(_.shape);S[$t]||(S[$t]=Th(...[[109,153],[165,165],[545,156]][_.shape],null).image),I=S[$t]}let xt=document.createElement("canvas"),Bt=new Uint8Array($*st),Zt=P&&T===1&&d("thumb"),se,ae=P?$:Math.min($,4096),oe=P?st:Math.min(st,1024);for(let $t=0;$t<st;$t+=oe)for(let fe=0;fe<$;fe+=ae){let _e=xt.width=Math.min($-fe,ae),Qe=xt.height=Math.min(st-$t,oe),Ee=xt.getContext("2d",{willReadFrequently:!0});Ee.fillStyle="white",Ee.fillRect(0,0,$,st);let pn=I.width,ai=I.height,_s=_.rotation%180!==0,xs=_s?ai:pn,Ml=_s?pn:ai,Xs=Math.max($/xs,st/Ml)*_.zoom;Ee.translate($/2-fe+_.dx*(xs*Xs-$)/2,st/2-$t+_.dy*(Ml*Xs-st)/2),_.mirror&&Ee.scale(-1,1),Ee.rotate(_.rotation*Math.PI/180),Ee.scale(Xs,Xs),Ee.imageSmoothingQuality="high",Ee.drawImage(I,-pn/2,-ai/2),se=Ee.getImageData(0,0,_e,Qe);let Hn=se.data;for(let Sn=0,ta=0;ta<Qe;ta++)for(let bl=0,Di=($t+ta)*$+fe;bl<_e;bl++,Sn+=4,Di++){let tn=(.2126*Hn[Sn]+.7152*Hn[Sn+1]+.0722*Hn[Sn+2])/255;if(tn=y(.5+(tn-.5)*_.contrast+_.brightness,0,1)**(1/_.gamma),_.invert&&(tn=1-tn),Bt[Di]=Math.round(255*tn),Pt){let Ah=Di/($*st)<.47,Sl=Ah?[.53,.81,1]:[.24,.7,.69],Ch=y(1.7*tn-.45,0,1);for(let mn=0;mn<3;mn++){let oi=N?Hn[Sn+mn]/255:tn*(Sl[mn]+(1-Sl[mn])*Ch);if(!N&&tn>.69){let wl=y((tn-.69)/.12,0,1);oi=oi*(1-wl)+wl*(tn*[1,.88,.67][mn]+(tn-.69)*[0,.25,.49][mn])}N&&(oi=y(.5+(oi-.5)*_.contrast+_.brightness,0,1)**(1/_.gamma),_.invert&&(oi=1-oi)),Pt[3*Di+mn]=Math.round(y(oi,0,1)*255),Hn[Sn+mn]=Pt[3*Di+mn]}}else Zt&&(Hn[Sn]=Hn[Sn+1]=Hn[Sn+2]=Bt[Di])}P||(yield($t*$+Qe*(fe+_e))/(st*$))}if(Zt){Zt.width=$,Zt.height=st;let $t=Zt.getContext("2d");$t.putImageData(se,0,0),h.circle&&($t.globalCompositeOperation="destination-in",$t.beginPath(),$t.arc($/2,st/2,$/2,0,2*gn),$t.fill());let fe=_.colour?1:_.band*$/h.lightWidth;$t.globalCompositeOperation="source-over",$t.strokeStyle="#e6be78",$t.lineWidth=1.6,h.circle?($t.beginPath(),$t.arc($/2,st/2,$/2-fe,0,2*gn),$t.stroke()):$t.strokeRect(h.tube?-4:fe,fe,h.tube?$+8:$-2*fe,st-2*fe)}return{w:$,h:st,p:Bt,rgb:Pt}}let Ht=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function Ut(P=!1){if(!O||D||A){T===1&&Nt(!0);return}let V=Nt(!0);try{v?.show(_,O,R,F,V,P)}catch(B){console.error(B),gt("Preview failed. "+B.message)}}function Dt(){Mt(),d("save").disabled=!!U,d("panel").inert=!!U,d("tabs").inert=!!U;for(let B of["reset","load","printFiles","guide","check"])d(B).disabled=!!U;let P=A||O?.issues?.join(" \xB7 "),V=h.cutError;d("status").className="status "+(D?"wait":P||V?"error":""),d("status").querySelector("span").textContent=D?"Checking part fit\u2026":P?"Check the layout before printing":V?"Review the light fit":O.checks+" fit checks \xB7 No overlaps found";for(let B of n.querySelectorAll("[data-dl]"))B.disabled=!!U||w&&["stl","3mf","picture","photo3mf","proof"].includes(B.dataset.dl)||!!V&&["3mf","frame","stl"].includes(B.dataset.dl)||(D||!!P)&&!["test","picture"].includes(B.dataset.dl);d("checks")&&(d("checks").textContent=D?"Rebuilding geometry\u2026":P||V||O.parts.length+1+" printable parts. "+O.checks+" pair checks passed. "+(h.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function jt(){clearTimeout(J),k?.terminate(),D=!0,A="",Dt(),J=setTimeout(()=>{let P=k=new Worker(Ht);function V(B){k===P&&(P.terminate(),k=null,D=!1,A=B.error||"",O=B.data||null,A?gt(A):Ut(!0),Dt(),Mt())}P.onmessage=B=>V(B.data),P.onerror=B=>V({error:B.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),P.postMessage({kind:"show",p:_})},95)}function Ct(){U?.terminate(),U=null,d("task").hidden=!0,Dt()}async function L(P){if(U)return;let V=U=new Worker(Ht);Dt(),c(P==="save"?"Collecting settings":"Preparing export",2),V.onmessage=({data:B})=>{if(U===V){if(B.status){c(B.status,B.progress);return}Ct(),B.error?gt(B.error):u(B.name,B.file)}},V.onerror=B=>{U===V&&(Ct(),gt(B.message||"Export failed. Try a coarser image spacing."))};try{if(await p(),U!==V)return;if(P==="save"){V.postMessage({kind:P,p:_,photo:N,checks:e,waitingForPhoto:w});return}let B=null;if(!["test","frame","standmf","stand"].includes(P)&&!(P==="3mf"&&_.colour)){let $=Kt(!1);for(;;){let st=$.next();if(st.done){B=st.value;break}if(c("Sampling image",Math.round(3+9*st.value)),await p(),U!==V)return}}V.postMessage({p:_,img:B,kind:P,lang:globalThis.I18n?.lang},B?[B.p.buffer,...B.rgb?[B.rgb.buffer]:[]]:[])}catch(B){U===V&&(Ct(),gt(B.message))}}function M(){d("return").hidden=R===0,d("light").hidden=![0,1,4,6,7].includes(R),d("views").innerHTML=aa(!!h.tea,h.tube).map(([B,$])=>'<button data-mode="'+B+'"'+g(R===B)+">"+$+"</button>").join(""),d("tabs").innerHTML=Fl.map(([B,$])=>'<button data-tab="'+B+'"'+g(T===B)+">"+$+"</button>").join(""),d("eyebrow").textContent="0"+(_.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER"][_.shape],d("family").textContent=Be[_.shape]+"  \xB7  "+qe[_.style],d("light").setAttribute("aria-pressed",String(F)),d("light").lastElementChild.textContent=F?"Lamp on":"Lamp off";let P=Y(),V=[["Assembled lamp",h.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",h.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],_.fastener?["Five recessed M3 screws",h.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",h.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(h.route)+" \xB7 "+globalThis.Wind.details(h.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(h.route)+(_.kit?" \xB7 Check the plug and cable bend before fixing the disc.":h.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(h.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",h.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",F?"Simulated backlight through the relief and "+(_.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",h.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":_.colour?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":_.vertical?_.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(h.tube?nn:en)[_.stand]+(h.tube?" base":" stand"),At()+" Drag to rotate. Select Lamp to return."]][R];h.tea&&R!==7&&R!==8&&(V=[R===9?"LED tea-light "+(h.tube?"base":"stand"):_.frame?"Open-frame picture":"Frameless picture",(_.frame?"The open frame sits in its matching tea-light stand.":h.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+h.route.name+". "+_n]),d("viewTitle").textContent=V[0],d("caption").textContent=V[1],d("metric").textContent=h.tea?Z()+" mm":R===9?"Fits "+P+" mm":(R>=7?Z():P)+" mm"}function Y(){return(h.round?"\xD8 ":"")+[2*h.A,...h.round?[]:[2*h.B],h.tube?h.zt+3.75:h.F].map(Ce).join(" \xD7 ")}function Z(){return(h.round?"\xD8 ":"")+h.w+(h.circle?"":" \xD7 "+h.h)}let ot=(P,V,B)=>'<button data-key="'+P+'" data-val="'+V+'"'+g(_[P]===V)+">"+B+"</button>",Q=(P,V,B=$=>$)=>'<div class="segment">'+V.map($=>ot(P,$,B($))).join("")+"</div>";function ut(P,V,B="mm"){let[$,st,Pt]=ft[P];return P==="band"&&h.tube&&($=5),"<label>"+V+'<div class="num"><input type="number" id="'+P+'" min="'+$+'" max="'+st+'" step="'+Pt+'" value="'+_[P]+'"><span>'+B+"</span></div></label>"}let at=(...P)=>'<div class="two">'+P.join("")+"</div>",et=(P,V)=>'<label class="field"><span>'+V+'</span><input type="range" id="'+P+'" min="'+ft[P][0]+'" max="'+ft[P][1]+'" step="'+ft[P][2]+'" value="'+_[P]+'"><output id="o'+P+'">'+_[P]+"</output></label>",bt=(P,V,B,$=st=>st)=>'<label class="field">'+B+'<select id="'+P+'">'+V.map(st=>'<option value="'+st+'"'+m(_[P]===st)+">"+$(st)+"</option>").join("")+"</select></label>",rt=(P,V)=>'<div class="result"><span>'+P+"</span><b>"+V+"</b></div>",pt=(P,V,B)=>'<div class="between"><h3>'+P+"</h3>"+(V?'<button class="link" id="'+B+'">'+V+"</button>":"")+"</div>",lt=P=>'<p class="note">'+P+"</p>",Ft=(P,V,B=!1)=>'<button class="full '+(B?"primary":"secondary")+'" data-dl="'+P+'">'+V+" \u2193</button>",wt=(P,V)=>'<label class="checkline"><input type="checkbox" id="'+P+'" '+(_[P]?"checked":"")+">"+V+"</label>";function Xt(){let P=ci(_);return P.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':P.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function At(){return _.stand===11?h.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+Ce(h.circle?1.3*h.A:1.97*h.A)+" mm wide \xD7 "+Ce(Math.max(h.F+10,(h.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":_.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][_.stand-8]+" Check balance at the chosen dimensions.":(h.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[_.stand]}function Wt(){let P=h.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return P.push(...h.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(V,B)=>"M"+(7+B*6)+" 9q"+(B<4?5:-5)+" 9 0 17h3q"+(B<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((V,B)=>"M"+(5+5*B)+" 27v-"+V+"h3v"+V+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),P.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),P.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+P.map((V,B)=>ot("stand",B,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+V+'"/></svg>'+(h.tube?nn:en)[B])).join("")+"</div>"}function G(){return pt("Backlit colour","Reset","resetColour")+Q("look",[0,1,2],P=>Ui[P])+lt(["Original colour separation. For an exact older design, also switch off wider patches.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][_.look])+et("ink","Colour dose")+"<details><summary>Filament balance</summary>"+et("cyan","Cyan")+et("magenta","Magenta")+et("yellow","Yellow")+lt("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+wt("strongDots","Use wider colour patches")+lt("Wider patches span at least two nozzle diameters to help retain pigment when slicing. Switch off for finer colour boundaries.")+'</details><div class="box"><b>Try all three on one strip</b>'+lt("Centre a colourful detail. A small 3MF repeats the centre crop at print scale. Left to right, Classic \xB7 Balanced \xB7 Rich. All three use your current dose, channel balance and patch width.")+Ft("proof","Colour test strip \xB7 3MF")+"</div>"+lt("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}function mt(){return pt("Choose picture type","Reference settings","preset")+'<div class="segment">'+ot("colour",0,"Monochrome")+(h.tube?'<button disabled title="Colour needs a flat print">Full colour</button>':ot("colour",1,"Full colour"))+"</div>"+(_.colour?G():lt(h.tube?"Luna prints upright in monochrome. Choose Halo or Orbit for flat colour printing.":"Print upright with removable braces or choose flat below."))}function tt(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+et("exposure","Intensity")+et("scatter","Scattering")+lt("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function dt(){return pt("Picture setup","Print view \u2197","bed")+(h.tube?lt("Upright on the bottom ring. Check brim and seam placement."):_.colour?lt("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):Q("vertical",[!0,!1],P=>P?"Vertical":"Flat")+(_.vertical?wt("brace","Include four removable braces")+lt("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function yt(){return pt("File size")+Q("compact",[!0,!1],P=>P?"Compact":"Original")+lt(_.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(_.colour&&_.compact?wt("cluster","Group colour dots for smaller files")+lt(_.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function Rt(){return Ft("photo3mf",_.colour?"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function Ot(P=!1){let V=P?0:x.scrollTop,B=P?[]:[...x.querySelectorAll("details[open] summary")].map(xt=>xt.textContent);M();let $=xn(_,!1),st=ze(_),Pt="";if(T===0){let xt=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>'];Pt=(t?"":pt("Lamp shape")+'<div class="cards">'+Be.map((Bt,Zt)=>ot("shape",Zt,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+xt[Zt]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+Bt+"<small>"+["Rectangle","Circle","Cylinder"][Zt]+"</small>")).join("")+"</div><hr>")+pt("Frame")+Q("frame",[!0,!1],Bt=>Bt?"Frame":"Frameless")+(_.frame===!1?lt("Frameless uses LED tea lights. USB lights require a frame."):lt("The selected frame stays in place when you change lighting."))+pt("Lithophane size",h.round?"":_.lock?"Unlock ratio":"Lock ratio","lock")+(h.tube?at(ut("diam","Edge diameter"),ut("tall","Height")):h.circle?'<div class="two">'+ut("d","Diameter")+"<div>"+lt("The image crops to a circle.")+"</div></div>":at(ut("w","Width"),ut("h","Height")))+(h.cutError?'<div class="box warn">'+h.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+lt("80\u2013350 mm per picture dimension."+(h.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(h.tea?rt("Frame",_.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):rt("Housing, no stand",Y()+" mm"))+rt("Picture edge",_.edge+" mm")+(h.tube?rt("Wrap length",Ce(h.lightWidth)+" mm"):"")+"</div>"+Xt()+(h.tea?"":Je())+pt("Lighting","Change lighting \u2197","cutEdit")+lt(globalThis.Wind.label(h.route))+pt("Stand","Edit stand \u2197","standSettings")+lt(h.tea?h.tube?"LED tea-light ring base":"LED tea-light stand":(h.tube?nn:en)[_.stand])+"<hr>"+pt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(N?"Replace photo":"Add your own photo")+"</button>"+(h.tea?"":"<details><summary>Light and cable fit</summary>"+Vn()+"</details>")}else if(T===1)Pt=pt("Lithophane maker",N||w?"Use sample":"Reset edits","sample")+'<button class="upload full" id="pick">'+(w?"Choose original photo":N?"Change photo":"Upload a photo")+'</button><canvas id="thumb" aria-label="Cropped image"></canvas>'+mt()+tt()+lt((h.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(_.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+de($)+"<hr>"+pt("Crop","Reset crop","resetCrop")+et("zoom","Zoom")+et("dx","Horizontal")+et("dy","Vertical")+Q("rotation",ht.rotation,xt=>xt+"\xB0")+'<div class="two">'+["mirror","invert"].map((xt,Bt)=>'<button data-key="'+xt+'" data-val="'+!_[xt]+'"'+g(_[xt])+">"+["Mirror","Invert tones"][Bt]+"</button>").join("")+"</div>"+pt("Image tones")+(_.colour?et("blend","Colour dither")+lt("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+et("brightness","Brightness")+et("contrast","Contrast")+et("gamma","Gamma")+"<hr>"+pt("Thickness and border")+at(ut("lo","Lightest"),ut("hi","Darkest"))+at(ut("edge","Edge thickness"),ut("band","Flat border"))+lt(h.tea&&_.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":h.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+dt(),Pt+='<button id="review" class="primary full">Review print files \u2192</button>';else if(T===6)Pt=pt("Stand",R===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(h.tea?'<div class="box"><b>'+(h.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(_.frame?"The stand seat follows the selected open frame.":h.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+lt("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':Wt()+fn()+lt(At()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(T===2&&h.tea){let xt=_.matchBase?0:_.standInk;Pt=pt(_.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([..._.frame?[0]:[],xt,3])].map(Bt=>'<label><input id="col'+Bt+'" type="color" value="'+_.cols[Bt]+'">'+(Bt===3?"Picture":Bt===0&&_.frame?xt===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+lt("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+lt("Use translucent white for the picture.")}else if(T===2){let xt=_.style===1?_.pin:_.style===2?_.tide:1,Bt=["","","","wood","metal","marble"][_.style],Zt=[_.cols[0],"linear-gradient(0deg,"+_.cols[0]+" 40%,"+_.cols[1]+" 40% 53%,"+_.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+_.cols[0]+" 42%,"+_.cols[1]+" 44% 64%,"+(_.tide>2?_.cols[2]:_.cols[0])+" 66% 80%,"+_.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],se=ae=>'<div class="grid">'+ae.map(oe=>ot("style",oe,'<i style="background:'+Zt[oe]+'"></i>'+qe[oe])).join("")+"</div>";Pt=pt("Colour patterns")+se([0,1,2])+pt("Material finishes")+se([3,4,5])+"<hr>",xt>1&&(Pt+=pt("Frame colours")+Q(_.style===1?"pin":"tide",[2,3,4],ae=>ae+" colours")+lt(xt===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),Bt&&(Pt+=pt(qe[_.style]+" texture")+Q("grain",[0,1,2],ae=>Ys[_.style-3][ae])+bt("texture",[.65,1,1.35],"Cut depth",ae=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(ae)])+wt("smoothBack","Smooth rear face \xB7 faster slicing")+(h.tube?wt("smoothCap","Smooth cap face \xB7 faster slicing"):"")+lt(h.tube?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":_.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+pt(qe[_.style]+" finish")+Q(Bt,[0,1,2],ae=>ys[_.style-3][ae][0])+wt("monoView","Use a single custom filament colour")+lt("Custom colour turns off the simulated material and keeps the printed relief.")),Bt||(Pt+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+ct.map(([ae],oe)=>'<option value="'+oe+'">'+ae+"</option>").join("")+"</select></label>"),Pt+='<div class="colors">'+[0,1,2,3].filter(ae=>ae===3||(!Bt||_.monoView)&&ae<xt).map(ae=>'<label><input id="col'+ae+'" type="color" value="'+_.cols[ae]+'">'+["Body","Accent","Outer band",xt===4?"Light + stripe":"Light parts"][ae]+"</label>").join("")+"</div>"+lt("Use translucent white for the picture and diffuser.")+wt("matchBase","Match stand to frame")+(_.matchBase?"":bt("standInk",[1,2,3],"Stand filament",ae=>"Slot "+(ae+1)+" \xB7 "+_.cols[ae])+(_.standInk>=xt&&_.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+_.standInk+'" value="'+_.cols[_.standInk]+'"></label>':"")+lt("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+rt("Distinct filaments",new Set(st).size+" of 4")+rt("Frame finish",qe[_.style])+"</div>"}else T===4?Pt=Vn():T===5?Pt=l():Pt='<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+pt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+a()+pt(_.colour?"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+dt()+yt()+Xt()+Rt()+Ft("3mf",ci(_).large?"Individual 3MFs \xB7 ZIP":h.tea?_.frame?"Frame + stand"+(_.colour?"":" + picture")+" 3MF":_.colour?"Stand 3MF":"Stand + picture 3MF":_.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF")+(_.colour||h.tea?"":Ft("frame",ci(_).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF"))+Ft("stl","Complete STL kit + guide")+(h.tea?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':at('<button class="secondary" data-dl="picture">Picture STL \u2193</button>','<button class="secondary" data-dl="test">Fit test \u2193</button>'))+(!h.tea&&_.style>=3?lt(h.tube?"If slicing is slow, use Finish to smooth the cap or rear face.":_.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(vl(_)?lt("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(yl(_)?lt("The Simple stand uses automatic "+(h.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+pt("Stand only")+at('<button class="secondary" data-dl="standmf">Stand 3MF \u2193</button>','<button class="secondary" data-dl="stand">Stand STL \u2193</button>')+lt("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(ci(_).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in Bambu Studio. No G-code.")+(_.colour?lt("Selected colour profile \xB7 "+Ui[_.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief. The frame downloads separately."):"")+lt(h.tea&&_.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":h.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+de($)+"<hr>"+Vn()+"<hr>"+pt("Assembly notes")+lt(h.tea?(_.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+_n:_.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';w&&[0,1,3].includes(T)&&(Pt='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(T===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+Pt),x.innerHTML=Pt;for(let xt of x.querySelectorAll("details"))B.includes(xt.querySelector("summary")?.textContent)&&(xt.open=!0);x.scrollTop=V,ie(),T===1&&Nt(!0),(O||D||A)&&Dt()}function ie(){let P=d("sourceNote");if(!P)return;let V=xn(_);if(!N){P.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let B=_.rotation%180!==0?I.height:I.width,$=_.rotation%180!==0?I.width:I.height,st=Math.max(V.m/B,V.n/$)*_.zoom;P.classList.toggle("short",st>1.003),P.textContent="Photo after crop \xB7 "+Math.round(V.m/st)+" \xD7 "+Math.round(V.n/st)+" px. "+(st>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function de(P){let V=ht.pitch,B=xt=>xt.toFixed(2)+" mm"+(xt===.06?" \xB7 Finest":xt===.08?" \xB7 Very fine":xt===.1?" \xB7 Fine":_.colour&&xt===.22?" \xB7 Reference":""),$=P.m*P.n,st=_.colour?Tn(_):null,Pt=st?$s(_,st)[0]*st.u/st.m:0;return pt("Image resolution")+Q("nozzle",[.4,.2],xt=>xt.toFixed(1)+" mm nozzle")+bt("pitch",V,"Sample spacing",B)+'<div class="box hdBox"><div class="result"><span>'+(_.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+P.m+" \xD7 "+P.n+"</span></div>"+rt("Image samples",($/1e6).toFixed(2)+" million")+(st?rt("Colour patch","\u2248 "+Pt.toFixed(2)+" mm"):"")+rt("Effective spacing","\u2248 "+P.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(_.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(T===1?a():"")+lt("0.06 mm is the finest image spacing. Layer height is separate."+(_.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+($>35e5?" Large files can take several minutes to build and slice.":""))+(_.nozzle===.2?wt("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(_.nozzle!==.2||!_.x1?lt("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function ee(){return'<div class="segment">'+[0,1,2].map(P=>_.frame===!1&&P<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][P]+"</button>":ot("kit",P,["USB strip","USB puck","LED tea light"][P])).join("")+"</div>"}function ve(){return pt("Lighting")+ee()+'<div class="box warn"><b>'+(_.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+_n+"</p></div>"+lt(_.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(h.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+pt("LED tea lights")+Q("teaCount",[0,1,2,3,4],P=>P||"Auto")+lt(h.cutError||h.tea.count+" LED tea light"+(h.tea.count===1?"":"s")+" \xB7 "+h.tea.max+(h.tea.max===1?" fits":" fit")+" by width."+(h.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(h.tube?ut("teaD","LED diameter"):at(ut("teaD","LED diameter"),ut("teaGap","Rear spacing")))+lt("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(h.w,h.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+et("dimmer","Preview brightness")}function De(){let P=new Map;return'<label class="field">Cut interval<select id="cut">'+ht.cut.map(V=>'<option value="'+V+'"'+m(!_.manualCut&&_.cut===V)+">"+V+" mm</option>").join("")+'<option value="custom"'+m(_.manualCut)+">Custom</option></select></label>"+(_.manualCut?ut("customCut","Distance between cut marks")+lt("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+h.route.capacity+" mm."):"")+(h.cutError?'<div class="box warn">'+h.cutError+"</div>":"")}function dn(){return h.route.sparse||!_.kit&&!h.tube&&Math.max(h.w,h.h)>2.8*h.route.outer?lt("The edges may look dim. Check illumination before printing the final picture."):""}function fn(){return _.stand<8||_.stand===11?"":'<div class="box">'+(h.tube?et("baseWidth","Foot spread \xB7 %"):et("baseWidth","Width \xB7 %")+et("baseDepth","Foot depth \xB7 mm"))+(_.stand===8?"":et("baseRise","Stand height \xB7 mm")+et("stem","Stem thickness \xB7 mm")+et("lean","Lean \xB7 %")+(_.stand===9?et("branch","Branch spread \xB7 %"):""))+"</div>"}function Je(){return pt("Back attachment")+lt("M3 screws \xB7 required for LED-lit frames")+lt("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function We(){if(h.tube)return"";let P=globalThis.Wind,V=h.route;return pt("LED layout")+bt("routing",ht.routing,"Route",B=>P.layouts[B])+lt("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(_.routing===0||_.routing>=3?bt("axis",ht.axis,"Direction",B=>["Auto","Vertical","Horizontal"][B])+ut("spacing","Target row spacing"):"")+ut("margin","Edge clearance")+(_.routing===4?pt("Electrical connection")+Q("join",[0,1],B=>B?"Solderless":"Solder wires")+lt("Unplug and check polarity. "+P.alt)+(_.join?at(ut("plugW","Connector width"),ut("plugL","Connector length"))+ut("plugH","Connector height"):"")+bt("wireHold",ht.wireHold,"Wire retention",B=>P.wireNames[B])+ut("wireD","One insulated wire \xD8"):"")+(_.routing===4||_.mounts?ut("slack","Print clearance"):"")+(V.error?lt(V.error):'<div class="box"><b>'+P.label(V)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-h.A,-h.B,2*h.A,2*h.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+P.diagram(V,h.tape)+'<path d="M0 '+-V.lead.at(-1)[1]+"V"+h.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+P.details(V)+"</div>")}function ii(){return pt("Strip mounting")+bt("mounts",h.tube?[1,0]:[1,2,3,0],"Retention",P=>globalThis.Wind.mountNames[P])+(_.mounts?et("clipStep","Clip spacing \xB7 mm")+et("clipLift","Height above strip \xB7 mm")+et("grip","Edge grip \xB7 mm")+lt("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):lt("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function Ws(){return!h.tube&&_.routing===4?"":pt("Turn count")+Q("turnCount",[0,_.turnCount||3],P=>P?"Choose count":"Auto count")+(_.turnCount?ut("turnCount","Selected turns",""):"")+lt("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function Vn(){return h.tea?ve():pt("USB lighting","See inside \u2197","inside")+ee()+lt("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(_.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+et("dimmer","Preview brightness")+ut("fit","Fit per side")+bt("gap",ht.gap,"Light gap",P=>P+" mm"):'<div class="box"><b>'+hi(h.tube)+"</b>"+globalThis.Wind.supplies(h.tube).map(([P,V,B])=>'<p><a class="link" href="'+P+'" target="_blank" rel="noopener noreferrer">'+V+" \u2197</a><br>"+B+"</p>").join("")+"</div>"+et("dimmer","Preview level \xB7 1\u201310")+lt("The slider simulates the light. Use the inline dimmer on the actual strip.")+dn()+(h.tube?at(ut("ledH","Tape thickness"),ut("fit","Fit per side"))+bt("tape",ht.tape,"Strip width",P=>P+" mm"):at(ut("flatW","Strip width"),ut("flatH","Mounted height"))+ut("fit","Fit per side"))+De()+bt("gap",ht.gap,"Minimum light gap",P=>P+" mm")+at(ut("length","Available strip"),ut("bend","Min. bend radius"))+We()+Ws()+ii()+Ft("test","Print a small fit test")+'<div class="box">'+rt(h.route.joins?.length?"Total cut length":"One continuous piece",h.cutError?"Check fit":h.total+" mm")+rt("Full intervals",Math.round(h.total/_.cut))+rt("Mounts",h.route.clips.length)+rt("Turns",h.route.turns)+rt("Pitch",h.route.pitch+" mm")+rt("Unused",Ce(_.length-h.total)+" mm")+(h.tube?"":rt("Actual clearance to diffuser",Ce(h.dz-2.1-h.thick)+" mm"))+"</div>"+lt(globalThis.Wind.caution+" "+globalThis.Wind.note)+lt(h.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(_,h.route)))}function Xe(P,V){if(P==="turnCount"&&(V=Math.round(V)),(P==="w"||P==="h")&&_.lock){let B=P==="w"?"h":"w",$=_[B]/_[P],st=y(V*$,ft[B][0],ft[B][1]);_[B]=Math.round(10*st)/10,V=Math.round(st/$*10)/10}if(!(P==="kit"&&V<2&&_.frame===!1)){if(_[P]=V,P==="frame"&&V===!1&&(_.kit=2),P==="nozzle"&&_.pitch!==.06&&(_.pitch=_.colour?V===.2?.1:.2:V===.2?.12:.2),P==="colour"&&(_.nozzle=.2,_.x1=!0,_.hi=V?2.5:3.2,_.lo=1,_.edge=_.hi,_.pitch=Math.min(_.pitch,V?.1:.12),_.vertical=!V,_.brace=!V,R!==7&&(R=0),F=!0),P==="style"&&(_.grain=0),P==="shape"&&V===2&&_.mounts>1&&(_.mounts=1),P==="routing"&&(R=3),P==="shape"&&V!==2&&_.band===5&&(_.band=2),P==="shape"&&_.colour&&(_.lo=1),(P==="wood"||P==="metal"||P==="marble")&&(_.monoView=!1),(P==="shape"||P==="stand"||P==="style")&&(R=R===9?9:0),(P==="shape"||P==="style")&&(F=!0),P==="dimmer"){_.dimmer=Math.round(V),F=!0,M(),Ut();return}[...K,"pitch","nozzle","lock","x1"].includes(P)||(e.fill(!1),i=-1),kt(),Ot(),[...K,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock"].includes(P)?Ut():jt()}}let Ye=null,Ii=1,si=null,ri=null,Qr=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function Li(P){if(!si)return;let{m:V,n:B,rgba:$,doses:st,round:Pt}=si,xt=+d("layer").value,Bt=xt-3;for(let $t of["layer","layerNumber","layerLegend"])d($t).hidden=!P;for(let[$t,fe]of[["whole",!P],["layerMode",P]])d($t).setAttribute("aria-pressed",String(fe)),d($t).classList.toggle("active",fe);d("inspectTitle").textContent=(P?"Material map":"Backlit detail")+" \xB7 "+V+" \xD7 "+B,d("layerNumber").textContent="Layer "+xt+" \xB7 top Z "+(xt*.1).toFixed(2)+" mm",d("inspectNote").textContent=P?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let Zt=W.getContext("2d");if(!P){Zt.putImageData(new ImageData($,V,B),0,0);return}ri||(ri=Zt.createImageData(V,B));let se=ri.data,ae=[0,0,0,0];for(let $t=0;$t<B;$t++){let fe=Pt?((Math.abs($t+.5-B/2)+.5)*2/B)**2:0;for(let _e=0;_e<V;_e++){let Qe=3*($t*V+_e),Ee=4*((B-$t-1)*V+_e);if(!$[Ee+3])continue;let pn=0;if(Bt>=0&&Bt<7&&(!Pt||((Math.abs(_e+.5-V/2)+.5)*2/V)**2+fe<=1)){let _s=st[Qe],xs=_s+st[Qe+1];pn=Bt<_s?1:Bt<xs?2:Bt<xs+st[Qe+2]?3:0}ae[pn]++;let ai=Qr[pn];se[Ee]=ai[0],se[Ee+1]=ai[1],se[Ee+2]=ai[2],se[Ee+3]=255}}let oe=ae.reduce(($t,fe)=>$t+fe,0);d("inspectNote").textContent="Before slicing \xB7 "+ae.map(($t,fe)=>["White","Cyan","Magenta","Yellow"][fe]+" "+(100*$t/oe).toFixed(1)+"%").join(" \xB7 ")+". "+(xt<=2?"White foundation.":xt<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),Zt.putImageData(ri,0,0)}d("layer").oninput=()=>Li(!0),d("whole").onclick=()=>Li(!1),d("layerMode").onclick=()=>Li(!0);let E=d("detailArea"),W=d("detailCanvas"),nt=d("inspect");function it(P,V=!1){let B=E,$=W,st=V?.5:(B.scrollLeft+B.clientWidth/2)/Math.max(B.clientWidth,$.offsetWidth),Pt=V?.5:(B.scrollTop+B.clientHeight/2)/Math.max(B.clientHeight,$.offsetHeight);Ii=P;let xt=P||Math.min((B.clientWidth-16)/$.width,(B.clientHeight-16)/$.height,1);$.style.width=$.width*xt+"px",$.style.height=$.height*xt+"px",$.style.imageRendering=P===2?"pixelated":"auto",B.scrollLeft=st*$.offsetWidth-B.clientWidth/2,B.scrollTop=Pt*$.offsetHeight-B.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((Bt,Zt)=>{d(Bt).classList.toggle("active",P===Zt),d(Bt).setAttribute("aria-pressed",String(P===Zt))})}function q(){if(!_.colour)return;let P=Ye=new Worker(Ht);W.style.display="none",d("detailStatus").hidden=!1,d("detailStatus").textContent="Building full-resolution preview\u2026",d("inspectTitle").textContent="Backlit detail",E.setAttribute("aria-busy","true"),d("layer").value="3",d("whole").disabled=d("layerMode").disabled=!0;for(let B of["layer","layerNumber","layerLegend"])d(B).hidden=!0;nt.showModal(),Ii=1;function V(B){if(P!==Ye)return;if(P.terminate(),Ye=null,E.setAttribute("aria-busy","false"),B.error){d("detailStatus").textContent=B.error;return}d("detailStatus").hidden=!0,W.style.display="block";let{m:$,n:st,rgba:Pt}=B;W.width=$,W.height=st,si={...B,round:h.circle},d("whole").disabled=d("layerMode").disabled=!1,Li(!1),it(Ii,!0)}P.onmessage=B=>V(B.data),P.onerror=B=>V({error:B.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(Ye===P)try{let B=Kt(!1);for(;;){let $=B.next();if($.done){let st=$.value;d("detailStatus").textContent="Simulating the backlight\u2026",P.postMessage({kind:"inspect",p:_,img:st},[st.p.buffer,st.rgb.buffer]);break}if(d("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*$.value)+"%",await p(),Ye!==P)return}}catch(B){V({error:B.message})}},0))}nt.addEventListener("close",()=>{Ye?.terminate(),Ye=null,si=ri=null,W.width=W.height=1});let vt=null;W.onpointerdown=P=>{P.pointerType!=="touch"&&(W.setPointerCapture(P.pointerId),vt=[P.clientX+E.scrollLeft,P.clientY+E.scrollTop])},W.onpointermove=P=>{vt&&(E.scrollLeft=vt[0]-P.clientX,E.scrollTop=vt[1]-P.clientY)},W.onlostpointercapture=()=>vt=null;let Lt=!0;function St(P,V){R===0&&P!==0&&(Lt=F),P===7&&(F=V===!0),P===0&&R!==0&&(F=Lt),R=oa(P,!!h.tea,h.tube),M(),Ut(!0)}n.addEventListener("keydown",P=>{P.key==="Escape"&&!n.querySelector("dialog[open]")&&R!==0&&St(0)});function zt(){for(let P of K)_[P]=li[P]}function Yt(P){return new Promise((V,B)=>{let $=new FileReader;$.onload=()=>V($.result),$.onerror=B,$.readAsDataURL(P)})}function qt(P){return new Promise((V,B)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(P)){B(Error("Please use PNG, JPG or WebP."));return}let $=new Image;$.onload=()=>V($),$.onerror=()=>B(Error("Could not decode the picture.")),$.src=P})}async function Vt(P,V,B){if(P)try{if(V){let $=await Yt(P);I=await qt($),N=$,e.fill(!1),i=-1,w||zt(),w=!1,T=1,R=0,F=!0,Ot(!0),Ut(!0)}else{let $=JSON.parse(await P.text());if($.luma!==1||!$.settings)throw Error("Choose a Luma design JSON file.");let st=b();for(let[Bt,Zt]of Object.entries($.settings))Object.hasOwn(ft,Bt)&&Number.isFinite(Zt)&&(st[Bt]=y(Bt==="dimmer"||Bt==="turnCount"?Math.round(Zt):Zt,ft[Bt][0],ft[Bt][1])),Object.hasOwn(ht,Bt)&&ht[Bt].includes(Zt)&&(st[Bt]=Zt),Bt==="pitch"&&typeof Zt=="number"&&Zt<.06&&(st[Bt]=.06),typeof li[Bt]=="boolean"&&typeof Zt=="boolean"&&(st[Bt]=Zt),Bt==="cols"&&Array.isArray(Zt)&&Zt.length===4&&Zt.every(se=>typeof se=="string"&&/^#[a-f0-9]{6}$/i.test(se))&&(st.cols=Zt);if(Object.hasOwn($.settings,"routing")||(st.routing=1),st.shape===2&&st.mounts>1&&(st.mounts=1),Object.hasOwn($.settings,"frame")||(st.frame=st.kit!==2),Object.hasOwn($.settings,"fastener")||(st.fastener=1),$.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let Pt=$.purpose==="quote";if(B&&!Pt)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");let xt=Pt?B?await Yt(B):"":$.photo||"";xt&&(I=await qt(xt)),w=Pt&&!xt,e=Array.from({length:10},(Bt,Zt)=>!Pt&&$.version>=13&&$.checks?.[Zt]===!0),i=-1,N=xt,_=st,T=Pt?1:0,R=0,F=!0,kt(),Ot(!0),jt()}}catch($){gt($.message)}}d("photo").onchange=P=>{Vt(P.target.files[0],!0),P.target.value=""},d("project").onchange=P=>{let V=Array.from(P.target.files);P.target.value="";let B=V.filter($=>/\.json$/i.test($.name)||$.type==="application/json");if(B.length!==1||V.length>2){gt("Select one design JSON and optionally its original photo.");return}Vt(B[0],!1,V.find($=>$!==B[0]))};let re=0;x.addEventListener("input",P=>{let V=P.target,B=V.id;if(V.type==="range")_[B]=+V.value,d("o"+B).textContent=V.value,B==="zoom"&&ie(),B==="dimmer"&&(F=!0,[0,1,7].includes(R)?M():St(1));else if(V.type==="color")_.cols[+B[3]]=V.value;else return;cancelAnimationFrame(re),re=requestAnimationFrame(()=>Ut())}),x.addEventListener("change",P=>{let V=P.target,B=V.id;if(V.type==="range"&&["grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(B)){let $=V.closest("details")?.open;Xe(B,+V.value),$&&d(B)?.closest("details")&&(d(B).closest("details").open=!0);return}if(V.dataset.check!==void 0){e[+V.dataset.check]=V.checked,Ot();return}if(V.type==="checkbox"){Xe(B,V.checked);return}if(V.type==="number"){let[$,st]=ft[B],Pt=V.valueAsNumber;if(!Number.isFinite(Pt)){V.value=_[B];return}if(B==="customCut"&&(Pt<$||Pt>st)){V.value=_[B],gt("Enter a cut interval from 0.01 to 350 mm.");return}let xt=y(Ce(Pt),$,st);B==="customCut"&&Pt!==xt?gt("Cut interval rounded to "+xt+" mm."):xt!==Pt&&gt("Allowed range is "+$+"\u2013"+st+" mm."),Xe(B,xt)}else if(V.type==="select-one"){if(B==="cut"){_.manualCut=V.value==="custom",Xe("cut",_.manualCut?_.customCut:+V.value),_.manualCut&&(d("customCut").focus(),d("customCut").select());return}B==="palette"?+V.value>=0&&(_.cols=ct[+V.value].slice(1),Ot(),Ut()):Xe(B,+V.value)}else V.type==="color"&&Ot()}),n.addEventListener("click",P=>{let V=P.target.closest("button");if(!V||V.disabled)return;let B=V.dataset;if(!(B.key==="colour"&&+B.val===_.colour)){if(B.key)return Xe(B.key,B.val==="true"?!0:B.val==="false"?!1:+B.val);if(B.tab!==void 0){T=+B.tab,T===6?St(9):T===4?St(4):T===5?St(i<0?6:bs(_)[i][1]):(T===2||T===1&&R!==7)&&St(0),Ot(!0);return}if(B.step!==void 0){i=i===+B.step?-1:+B.step,St(i<0?6:bs(_)[i][1]),Ot();return}if(["getParts","getManual"].includes(V.id))return f(V.id);if(B.mode!==void 0){St(+B.mode===R?0:+B.mode),d("isolate")&&(d("isolate").textContent=R===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(B.dl)return L(B.dl);switch(V.id){case"resetColour":Object.assign(_,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),Ot(),Ut();break;case"explode":St(6);break;case"recommend":Xe("pitch",ca(_).optimum);break;case"isolate":St(R===9?0:9),Ot();break;case"cutEdit":T=4,St(4),Ot(!0);break;case"standSettings":T=6,St(9),Ot(!0);break;case"standFinish":T=2,St(9),Ot(!0);break;case"reset":w=!1,e.fill(!1),i=-1,_=b(),N="",R=0,F=!0,T=0,kt(),Ot(!0),jt();break;case"inspectBtn":q();break;case"closeImage":nt.close();break;case"fitImage":it(0);break;case"actualSize":it(1);break;case"twiceSize":it(2);break;case"load":d("project").click();break;case"save":L("save");break;case"sample":w=!1,N&&(N=""),zt(),Ot(),Ut();break;case"resetCrop":for(let $ of["zoom","rotation","dx","dy","mirror"])_[$]=li[$];Ot(),Ut();break;case"edit":T=1,Ot(!0),St(0);break;case"review":case"printFiles":case"check":T=3,Ot(!0),d("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":d("photo").click();break;case"lock":Xe("lock",!_.lock);break;case"inside":St(3);break;case"strips":St(4);break;case"seeRelief":St(7);break;case"bed":St(8);break;case"return":St(0);break;case"litPhoto":St(7,!0);break;case"preset":_.shape||(_.w=108,_.h=144),_.band=h.tube?5:2,Object.assign(_,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),_.ink=1,_.blend=.78,_.nozzle=.2,_.x1=!0,_.lo=1,_.hi=_.edge=_.colour?2.5:3.2,_.pitch=_.colour?.22:.12,_.vertical=_.brace=!_.colour,kt(),Ot(),jt();break;case"light":F=!F,M(),Ut();break;case"guide":case"showGuide":T=5,i=-1,St(6),Ot(!0);break;case"close":d("manual").close();break;case"notes":case"notes2":f("notes2");break;case"cancel":Ct(),gt("Cancelled");break}}});for(let P of n.querySelectorAll("header .action"))P.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return kt(),Ot(),jt(),{load:Vt,action:P=>d(P).click(),family:P=>Xe("shape",P),state:Tt}}document.getElementById("diy-source")?globalThis.lumaTools={mount:Eh,orderUI:ra}:Eh(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
