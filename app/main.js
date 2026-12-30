"use strict";(()=>{globalThis.Wind=(()=>{let n=2*Math.PI,t=E=>Math.round(E*100)/100,e=(E,w,F)=>{let O=k=>.5*(k*Math.hypot(k,F)+F*F*Math.asinh(k/F));return(O(w)-O(E))/F};function i(E){let{radius:w,core:F,height:O,tape:k,cut:G,bend:Y,cy:lt=0,mounts:ot=1,clipStep:X=40,clear:ct=5.25,turnCount:_t,sx:xt=1,sy:Ct=1}=E,Tt=F!=null,Ft=_t,At=Tt?F:Y+k/2+1,Pt=k+(ot?Tt?5:ct:3),V=Tt?(O-k)/Ft:(w-At)/Ft,ie=ht=>({points:[],runs:[],joins:[],clips:[],total:0,capacity:0,turns:0,pitch:0,outer:0,tower:Tt,error:ht});if(!Number.isInteger(Ft)||Ft<1||Ft>30)return ie("Choose a whole turn count from 1 to 30.");if(F!=null&&F<Y||V<Pt)return ie("Selected turns do not fit the size and minimum bend radius. Enlarge the design or reduce the turn count.");let Ot=Math.max(256,256*Ft),Ht=ht=>Array.from({length:Ot+1},(pt,it)=>{let ft=it/Ot,mt=-Math.PI/2+n*Ft*(Tt?ft:ft-1),dt=Tt?At:At+Ft*ht*ft;return[xt*dt*Math.cos(mt),lt+Ct*dt*Math.sin(mt),Tt?Ft*ht*ft:0,mt,Tt?mt:mt-Math.atan2(ht/n,dt)]}),Et=ht=>ht.slice(1).reduce((pt,it,ft)=>pt+Math.hypot(...it.slice(0,3).map((mt,dt)=>mt-ht[ft][dt])),0),Yt=Math.min(1e4,E.length),kt=Et(Ht(Pt)),R=Et(Ht(V)),M=t(Math.floor((Math.min(Yt,R)+1e-7)/G)*G);if(!Number.isFinite(M)||M<kt-1e-4)return ie("Selected turns need at least "+Math.ceil(kt/G)*G+" mm at the marked cut interval. Increase available strip or reduce the turn count.");let Z=Pt,st=V;for(let ht=0;ht<38;ht++){let pt=(Z+st)/2;Et(Ht(pt))<M?Z=pt:st=pt}let nt=(Z+st)/2,J=Ht(nt),gt=[],rt=Math.min(13,M/6);if(ot){let ht=Math.max(2,Math.ceil(M/X)),pt=1,it=0;for(let ft=0;ft<ht;ft++){let mt=rt+ft*(M-2*rt)/(ht-1);for(;pt<J.length-1&&it+Math.hypot(...J[pt].slice(0,3).map((Bt,W)=>Bt-J[pt-1][W]))<mt;)it+=Math.hypot(...J[pt].slice(0,3).map((Bt,W)=>Bt-J[pt-1][W])),pt++;let dt=J[pt-1],St=J[pt],Xt=Math.hypot(...St.slice(0,3).map((Bt,W)=>Bt-dt[W])),Wt=(mt-it)/Xt;gt.push([dt[0]+Wt*(St[0]-dt[0]),dt[1]+Wt*(St[1]-dt[1]),dt[4]+Wt*(St[4]-dt[4]),dt[2]+Wt*(St[2]-dt[2])])}}return{points:J,clips:gt,tower:Tt,total:M,capacity:Math.floor(R),turns:Ft,pitch:t(nt),inner:At,outer:Tt?At:At+Ft*nt,cy:lt,rise:Tt?Ft*nt:0,error:"",sparse:nt>30,name:Tt?"Continuous helix":xt!==1||Ct!==1?"Oval":"Centre-out spiral"}}function s(E){if(E.turnCount)return i(E);let{radius:w,core:F,height:O,tape:k,thick:G,length:Y=2e3,cut:lt=25,bend:ot=20,cy:X=0,clear:ct=5.25,mounts:_t=1,clipStep:xt=40}=E,Ct=F!=null,Tt=ot+k/2+1,Ft=k+(_t?ct:3),At=Math.max(0,w||0),Pt=Ct?F:Tt,V=Math.max(0,O-k),ie=k+(_t?5:3),Ot=Math.max(0,Math.floor(Ct?F<ot||!V?0:V*Math.hypot(n*Pt,ie)/ie:At<=Tt?0:e(Tt,At,Ft/n))),Ht=Math.round(100*lt),Et=Ht>0?Math.floor(Math.min(1e4,Y,Ot)*100/Ht)*Ht/100:0,Yt=Et===0||Et>Ot?"Space for "+Ot+" mm. "+(Et?"A "+Et+" mm strip will not fit. ":"")+"Increase size or check the marked interval.":"";!Ct&&At<=Tt&&(Yt="Insufficient space for the selected bend radius. Enlarge the design or choose a different light."),Ct&&F<ot&&(Yt="Core radius "+t(F)+" mm is below the selected "+ot+" mm minimum. Increase the diameter or change the light."),!Yt&&Ct&&Et<n*Pt*.94&&(Yt="Too short for one wrap. Choose at least "+Math.ceil(n*Pt)+" mm."),!Yt&&!Ct&&Et<Math.PI*Tt*1.18&&(Yt="Insufficient length for a useful spiral. Increase the frame or strip length, or choose the USB puck.");let kt=[],R=Yt?0:Et,M=0,Z=0,st=0,nt=0;if(R&&Ct)nt=Math.min(V,R*.29),Z=Math.sqrt(R*R-nt*nt)/(n*Pt),M=nt/Z,st=Pt;else if(R){let rt=Ft,ht=32;for(let pt=0;pt<28;pt++){let it=(rt+ht)/2;e(Tt,At,it/n)>=R?rt=it:ht=it}M=rt,rt=Tt,ht=At;for(let pt=0;pt<29;pt++){let it=(rt+ht)/2;e(Tt,it,M/n)<R?rt=it:ht=it}st=(rt+ht)/2,Z=(st-Tt)/M}if(R){let rt=Math.max(96,Math.ceil(Z*130),Math.ceil(R/3.2));for(let ht=0;ht<=rt;ht++){let pt=ht/rt,it=-Math.PI/2+n*Z*(Ct?pt:pt-1),ft=Ct?Pt:Tt+(st-Tt)*pt;kt.push([ft*Math.cos(it),X+ft*Math.sin(it),pt*nt,it,Ct?it:it-Math.atan2(M/n,ft)])}}let J=[];if(_t&&kt.length){let rt=Math.max(2,Math.ceil(R/xt)),ht=Math.min(13,R/6);for(let pt=0;pt<rt;pt++){let it=ht+pt*(R-2*ht)/(rt-1),ft=M/n;if(Ct){let Wt=it/R,Bt=-Math.PI/2+n*Z*Wt;J.push([F*Math.cos(Bt),F*Math.sin(Bt),Bt,Wt*nt]);continue}let mt=Tt,dt=st;for(let Wt=0;Wt<30;Wt++){let Bt=(mt+dt)/2;e(Tt,Bt,ft)<it?mt=Bt:dt=Bt}let St=(mt+dt)/2,Xt=-Math.PI/2+(St-st)/ft;J.push([St*Math.cos(Xt),X+St*Math.sin(Xt),Xt-Math.atan2(ft,St)])}}let gt=!Yt&&(Z<1.2||M>30||!Ct&&st<At*.78||Ct&&nt<V*.78);return{points:kt,clips:J,tower:Ct,total:Et,capacity:Ot,turns:t(Z),pitch:t(M),inner:Pt,outer:st,cy:X,rise:nt,error:Yt,sparse:gt,name:Ct?"Continuous helix":"Centre-out spiral"}}function r(E,w,F){let O=(k,G)=>[k[0]+Math.cos(k[4])*G,k[1]+Math.sin(k[4])*G];return[...E.map(k=>O(k,F)),...E.slice().reverse().map(k=>O(k,w))]}let o={turnCount:0,routing:0,axis:0,spacing:42,margin:4,join:0,wireHold:1,wireD:1.6,plugW:10,plugL:12,plugH:12,slack:.32},a={turnCount:[0,30,1],routing:[0,4],axis:[0,2],spacing:[15,90,1],margin:[2,30,1],join:[0,1],wireHold:[0,2],wireD:[1,3,.1],plugW:[6,20,.5],plugL:[5,28,.5],plugH:[3,16,.5],slack:[.2,.6,.01]},l={tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]},c=["Auto","Spiral","Oval","Serpentine","Cut & Join"],p=["Adhesive only","Snap-in clips","Locking bridges","Side retainers"],g=["No wire clips","Press-in clips","Locking covers"],h="Prefer a solder-free connection? Look online for compatible solderless LED strip connectors. Check the strip dimensions, contact layout, polarity and current rating before buying.",x=E=>E?.joins?.length?E.runs.map((w,F)=>F+1+" \xB7 "+w.mm+" mm").join("   /   ")+". "+E.joins.length+" two-wire links \xB7 "+E.joins.map(w=>Math.ceil(f(w.path)-(E.join?2*E.plugL:0))+" mm").join(" / ")+" between ends, plus slack \xB7 "+(E.join?2*E.joins.length+" strip-to-wire ends":"soldered wires")+" \xB7 "+g[E.wireHold]+".":"",f=E=>E.slice(1).reduce((w,F,O)=>w+Math.hypot(F[0]-E[O][0],F[1]-E[O][1]),0);function v(E,w){for(let F=1;F<E.length;F++){let O=E[F-1],k=E[F],G=Math.hypot(k[0]-O[0],k[1]-O[1]);if(w<=G&&G>1e-8){let Y=Math.atan2(O[0]-k[0],k[1]-O[1]);return[O[0]+(k[0]-O[0])*w/G,O[1]+(k[1]-O[1])*w/G,0,Y,Y]}w-=G}return E.at(-1)}function u(E,w){let F=[E[0]];for(let O=1;O<E.length;O++){let k=E[O-1],G=E[O],Y=Math.hypot(G[0]-k[0],G[1]-k[1]);if(w<Y+1e-6){w>1e-4&&F.push(v([k,G],w));break}F.push(G),w-=Y}return F}function d(E,w){if(w.error||w.tower)return w;w.runs??=[{points:w.points,mm:w.total}],w.joins??=[],w.plugW=E.plugW,w.plugL=E.plugL,w.join=E.join,w.wireHold=E.wireHold,w.mounts=E.mounts,w.clips=[];for(let F of w.runs){let O=F.mm,k=O<23?1:Math.max(2,Math.ceil(O/E.clipStep)),G=Math.min(13,O/4);if(E.mounts)for(let Y=0;Y<k;Y++){let[lt,ot,,,X]=v(F.points,k===1?O/2:G+(O-2*G)*Y/(k-1));w.clips.push([lt,ot,X])}}return w.entry=w.runs[0].points[0].slice(0,2),w.lead??=[w.entry,[0,w.entry[1]-E.tape/2-2]],w}function A(E,w,F){let{w:O,h:k,tape:G,bend:Y,cut:lt,spacing:ot,margin:X,length:ct,join:_t,plugW:xt,plugL:Ct}=E,Tt=F?([nt,J])=>[-J,nt]:nt=>nt,Ft=E.outline?.map(Tt),At=(F?k:O)/2,Pt=(F?O:k)/2,V=X+Math.max(G/2+(E.mounts===2?4:E.mounts?2.45:.5),w&&_t?xt/2+2:0),ie=w?(_t?Ct:0)+Math.max(8,E.wireD+5+(E.wireHold===2?1.5:0)):0,Ot=2*(At-V-1),Ht=Math.max(ot,w?Math.max(16,2*(V-X)+3):2*Y);if(Ot<Ht)return;let Et=new Map;function Yt(nt){if(Et.has(nt))return Et.get(nt);let J=-Pt,gt=Pt;if(Ft){let ht=[];for(let pt=0;pt<Ft.length;pt++){let it=Ft[pt],ft=Ft[(pt+1)%Ft.length];(it[0]<=nt&&nt<ft[0]||ft[0]<=nt&&nt<it[0])&&ht.push(it[1]+(ft[1]-it[1])*(nt-it[0])/(ft[0]-it[0]))}ht.sort((pt,it)=>pt-it),J=gt=0;for(let pt=1;pt<ht.length;pt+=2)ht[pt]-ht[pt-1]>gt-J&&(J=ht[pt-1],gt=ht[pt])}let rt=[J+V+ie+(F?0:5),gt-V-ie];return Et.set(nt,rt),rt}function kt(nt,J){let gt=-1/0,rt=1/0;for(let ht=Math.floor(nt-V);ht<=Math.ceil(J+V);ht++){let[pt,it]=Yt(ht);gt=Math.max(gt,pt),rt=Math.min(rt,it)}return[gt,rt]}let R=(nt,J,gt=0)=>F?[J,-nt,0,gt-Math.PI/2,gt-Math.PI/2]:[nt,J,0,gt,gt],M=Math.min(1e4,ct),Z=!w&&E.turnCount?E.turnCount+1:0,st=Math.floor(Ot/Ht)+1;if(!(Z>st))for(let nt=Z||st;nt>=(Z||2);nt--){let J=Math.min(Ot/(nt-1),Ht*1.17),gt=J/2,rt=Array.from({length:nt},(Bt,W)=>{let wt=(nt-1-2*W)*gt,[$,at]=kt(wt,wt);return{x:wt,lo:$,hi:at}}),ht=0,pt=[],it=[],ft,mt=!1;if(w){if(_t&&E.plugH>E.clearHeight-.5)return;for(let $=0;$<nt-1;$++){let at=rt[$],vt=rt[$+1],bt=kt(vt.x,at.x);$%2?at.lo=vt.lo=bt[0]:at.hi=vt.hi=bt[1]}let Bt=Math.floor((M+1e-5)/lt);if(Bt<nt)continue;let W=rt.map($=>Math.floor(($.hi-$.lo+1e-5)/lt));if(W.some($=>$*lt<Math.max(12,_t?16:10))||(ht=W.reduce(($,at)=>$+at,0)*lt,ht>M*1.3&&nt>2))continue;let wt=Bt;for(let $=0;$<nt;$++){let at=rt[$],vt=Math.min(W[$],Math.floor(wt/(nt-$)));wt-=vt;let bt=t(vt*lt);if(bt<12){mt=!0;break}let Qt=(at.hi+at.lo-bt)/2,ae=[R(at.x,Qt),R(at.x,Qt+bt)];if($%2){ae.reverse();for(let Je of ae)Je[4]+=Math.PI}if(pt.push({points:ae,mm:bt}),!$)continue;let Zt=pt[$-1].points.at(-1),Kt=ae[0],ye=$%2?1:-1,Le=(_t?Ct:0)+5.5,Hn=(Je,ai)=>[Je[0]+(F?ai*ye:0),Je[1]+(F?0:ai*ye)],dn=Hn(Zt,Le),De=Hn(Kt,Le),ri=[(dn[0]+De[0])/2,(dn[1]+De[1])/2,Math.atan2(De[1]-dn[1],De[0]-dn[0])-Math.PI/2];it.push({path:[Zt.slice(0,2),dn,De,Kt.slice(0,2)],mid:ri,sockets:_t?[Zt,Kt].map(Je=>[...Hn(Je,Ct/2),F?-Math.PI/2:0]):[]})}if(mt)continue}else{let Bt=[],W=0;for(let $=0;$<nt;$++){let at=rt[$],vt=rt[$+1],bt=$%2?-1:1,Qt=$?Bt.at(-1):R(at.x,at.lo),ae=bt===1?at.hi:at.lo;if(vt){let[Zt,Kt]=kt(vt.x,at.x);ae=bt===1?Kt-gt:Zt+gt}if(bt*(ae-(F?Qt[0]:Qt[1]))<4){mt=!0;break}if($||Bt.push(Qt),Bt.push(R(at.x,ae,$%2?Math.PI:0)),vt)for(let Zt=1;Zt<=96;Zt++){let Kt=Math.PI*Zt/96;Bt.push(R(at.x-gt+gt*Math.cos(Kt),ae+bt*gt*Math.sin(Kt),bt*Kt+(bt===1?0:Math.PI)))}vt&&(W=f(Bt))}if(mt)continue;ht=f(Bt);let wt=t(Math.floor((Math.min(M,ht)+1e-7)/lt)*lt);if(Z?wt<W+4:wt<Math.max(20,ht*.56)||nt>2&&M<ht*.92)continue;pt=[{points:u(Bt,wt),mm:wt}]}let dt=t(pt.reduce((Bt,W)=>Bt+W.mm,0)),St=pt[0].points[0];ft=[St.slice(0,2)];let Xt=Math.max(1,Math.ceil(Math.abs(St[0])/3));for(let Bt=0;Bt<=Xt;Bt++){let W=St[0]*(1-Bt/Xt),wt=-E.h/2;if(E.outline){let $=1/0;for(let at=0;at<E.outline.length;at++){let vt=E.outline[at],bt=E.outline[(at+1)%E.outline.length];vt[0]!==bt[0]&&(W-vt[0])*(W-bt[0])<=0&&($=Math.min($,vt[1]+(bt[1]-vt[1])*(W-vt[0])/(bt[0]-vt[0])))}Number.isFinite($)&&(wt=$)}ft.push([W,wt+4.4])}E.outline||(ft=[ft[0],ft[1],ft.at(-1)]);let Wt=Math.max(...pt.flatMap(Bt=>Bt.points.map(W=>Math.max(Math.abs(W[0]),Math.abs(W[1])))));return{runs:pt,joins:it,lead:ft,total:dt,points:pt[0].points,clips:[],capacity:t(ht),outer:Wt,inner:0,cy:0,turns:w?0:nt-1,pitch:t(J),horizontal:F,rows:nt,error:"",sparse:J>45||Ot-(nt-1)*J>J||dt<ht*.83,name:w?"Cut & Join":"Serpentine"}}}function b(E){let w={...o,...E},F=w.bend,O=w.cy||0;if(!Number.isInteger(w.turnCount)||w.turnCount<0||w.turnCount>30)return{points:[],runs:[],joins:[],clips:[],total:0,capacity:0,outer:0,error:"Choose a whole turn count from 0 (Auto) to 30."};if(w.core!=null)return s(w);let k=w.margin-4+(w.mounts===2?2:0),G=w.radius-k;function Y(X){let ct=X?Math.max(1.05,Math.max(w.w,w.h)/Math.min(w.w,w.h)):1,_t=Math.min(ct,Math.max(1,(G-3)/(F+1))),xt=w.w>=w.h?_t:1,Ct=w.h>w.w?_t:1;if(X&&_t<1.03)return;let Tt=X?(F+1)*_t:F,Ft=X?Math.min(G,(w.w/2-w.tape/2-5-k)/xt,(w.h/2-w.tape/2-5-k)/Ct):G;if(X&&w.outline){let Pt=5+k+w.tape/2;for(let[V,ie]of w.outline)Ft=Math.min(Ft,Math.hypot(V/xt,(ie-O)/Ct)-Pt)}let At=s({...w,bend:Tt,radius:Ft,clear:w.mounts===2?9:5.25,...w.turnCount?{sx:xt,sy:Ct}:{}});if(!At.error){if(X&&!w.turnCount){let Pt=At.points.map(([Ot,Ht])=>[xt*Ot,Ct*(Ht-O)+O,0,0,0]),V=f(Pt),ie=f(At.points);if(At.total=t(Math.floor(Math.min(w.length,1e4,V)/w.cut)*w.cut),!At.total||At.total<V*.5)return;At.points=u(Pt.reverse(),At.total);for(let Ot=0;Ot<At.points.length;Ot++){let Ht=At.points[Math.max(0,Ot-1)],Et=At.points[Math.min(Ot+1,At.points.length-1)];At.points[Ot][4]=Math.atan2(Ht[0]-Et[0],Et[1]-Ht[1])}return At.capacity=Math.floor(At.capacity*V/ie),At.outer=Math.max(...At.points.map(Ot=>Math.hypot(Ot[0],Ot[1]-O))),At.name="Oval",At.turns=t(At.turns*At.total/V),At}At.points.reverse();for(let Pt of At.points)Pt[4]+=Math.PI;if(w.turnCount)for(let Pt=0;Pt<At.points.length;Pt++){let V=At.points[Math.max(0,Pt-1)],ie=At.points[Math.min(At.points.length-1,Pt+1)];At.points[Pt][4]=Math.atan2(V[0]-ie[0],ie[1]-V[1])}return At}}let lt=w.kind==="round"?1:w.kind==="oval"?2:3,ot=w.routing?[w.routing]:[...new Set([lt,3,1])];for(let X of ot){let ct=w.axis?[w.axis===2]:[w.w>w.h*1.25,w.w<=w.h*1.25];for(let _t of X<3?[!1]:ct){let xt=X<3?Y(X===2):A(w,X===4,_t);if(xt)return xt.style=X,d(w,xt)}}return{points:[],runs:[],joins:[],clips:[],capacity:0,outer:0,total:0,error:w.turnCount&&w.routing!==4?"Selected turns do not fit the size, available strip, cut interval and bend radius. Enlarge the design or reduce the turn count.":w.routing===4?"No room for two sections and the selected connections. Check the connector height, marked interval, direction and margins.":"No continuous route fits these settings. Check the bend radius and length, enlarge the frame or select Cut & Join if your strip permits reconnection."}}let S=new WeakMap;function L(E,w,F,O){let k=S.get(E);if(!k){k=[];for(let Y of E.runs){let lt=Math.ceil(Y.mm/3);for(let ot=0;ot<lt;ot++)k.push([...v(Y.points,(ot+.5)*Y.mm/lt).slice(0,2),Y.mm/lt])}S.set(E,k)}let G=0;for(let[Y,lt,ot]of k){let X=O+(w-Y)**2+(F-lt)**2;G+=ot/(X*Math.sqrt(X))}return G}function m(E){return E.error||E.puck?E.error||E.name:E.name+" \xB7 "+E.total+" mm"+(E.joins?.length?" \xB7 "+E.runs.length+" sections":" in one piece")+(E.rows?" \xB7 "+E.rows+(E.horizontal?" rows":" columns"):" \xB7 "+E.turns+" turns")+" \xB7 "+E.pitch+" mm pitch"+(E.clips.length?" \xB7 "+E.clips.length+" mounts":" \xB7 adhesive only")}function T(E,w){return(w?.joins?.length?"Unplug first. Only use a strip approved for cutting and reconnecting. Follow the numbered list, cut on marks, keep the USB end on section 1 and match polarity. "+x(w)+" "+h+" Insulate connections. Lock the insulated wires behind the joints, leaving slack. Printed holders provide mechanical retention only. ":"Keep the USB end at the bottom. Dry-fit the entire path. Check the bend direction, radius and adhesive. ")+(E.mounts?p[E.mounts]+". Test a sample first. "+(E.mounts===2?"Print caps flat face down, then press them over the rails. ":"")+"Allow "+E.clipLift+" mm headroom and "+E.grip+" mm grip.":"Adhesive only. Check the bond before closing.")}function D(E,w,F=1){if(!E.runs?.length)return"";let O=(G,Y,lt)=>'<polyline points="'+G.map(([ot,X])=>t(ot)+","+t(-X)).join(" ")+'" fill="none" stroke="'+Y+'" stroke-width="'+lt+'" stroke-linejoin="round"/>',k=O(E.lead,"#1ea7a4",2.7);for(let G of E.joins){k+=O(G.path,"#1ea7a4",2.8);for(let[Y,lt,ot]of G.sockets)k+='<rect x="'+-E.plugW/2+'" y="'+-E.plugL/2+'" width="'+E.plugW+'" height="'+E.plugL+'" fill="#758ca8" transform="translate('+Y+" "+-lt+") rotate("+-ot*180/Math.PI+')"/>';E.wireHold&&(k+='<circle cx="'+G.mid[0]+'" cy="'+-G.mid[1]+'" r="2.6" fill="#8d7af1"/>')}for(let G of E.runs)k+=O(G.points,"#efaf50",w)+O(G.points,"#ffde95",w*.55);for(let[G,[Y,lt,ot]]of E.clips.entries())for(let X of E.mounts===3?[G%2?-1:1]:[-1,1]){let ct=[E.mounts===2?0:w/2-.45,w/2+1.6].map(_t=>[Y+X*_t*Math.cos(ot),lt+X*_t*Math.sin(ot)]);k+=O(ct,"#7893aa",2.1)}return E.joins.length&&E.runs.forEach((G,Y)=>{let lt=G.points[0],ot=G.points.at(-1),X=Math.min(8,Math.max(4,6/F));k+='<g transform="translate('+(lt[0]+ot[0])/2+" "+-(lt[1]+ot[1])/2+')"><circle r="'+X+'" fill="#293446"/><text text-anchor="middle" fill="white" font-size="'+X*1.35+'" y="'+.45*X+'">'+(Y+1)+"</text></g>"}),k}let H="With power disconnected, trim only at a manufacturer cut mark. Keep the USB end. Never kink the strip, overlap turns or pack loose excess inside. Check the actual bend limit, adhesive, heat and diffusion before use.",y={strip:"https://www.amazon.de/s?k=KISUFU+USB+Neon+LED+Strip+5V+2835+120+6X12MM+weiss",dimmer:"https://www.amazon.de/s?k=sourcing+map+USB+LED+Dimmer+5V+3A+Drehschalter",tower:"https://www.amazon.de/s?k=USB+5V+LED+Streifen+8mm+dimmbar+4000K+2m+COB",reference:"https://www.xstron.com/5v-flexible-neon-strip-dimmber-neon-led-strip/"};function _(E){return E?[[y.tower,"5 V dimmable wrap tape \xB7 Amazon.de search","Choose adhesive tape that wraps a tower and emits outwards."]]:[[y.reference,"XSTRON N5V-02 \xB7 size reference","5 V USB dimmer kit \xB7 6 \xD7 12 mm \xB7 25 mm marks. Verify the bend direction and radius."],[y.strip,"KISUFU Neon Flex \xB7 Amazon.de search","Candidate only. Confirm flat side bending, adhesive, cut marks and dimming for your exact variant."],[y.dimmer,"USB inline dimmer \xB7 Amazon.de search","Only for compatible bare 5 V strips within the current rating. Use one controller only."]]}let N="Check bend direction and radius. Position the powered end near the bottom cable exit. Test with the real strip before closing.",B="The 20 mm starting radius is a design estimate. Enter the actual minimum bend radius, cut interval and mounted dimensions before printing. Verify the 5 V supply and dimmer current ratings for the full selected length.";function I(E,w,F=.32,O=.38){let k=E/2+.38,G=.1+w+F;return[[k,0],[k,G],[k-.38-O,G+.38+O],[k-.38-O,G+.63+O],[k+.08,G+1.8]].map(([Y,lt])=>[Y,k+1.35,lt])}return{flux:L,options:o,limits:a,stripLimits:l,layouts:c,mountNames:p,wireNames:g,details:x,diagram:D,alt:h,flat:b,plan:s,stripPoly:r,label:m,note:H,hardware:y,supplies:_,guide:N,caution:B,tab:I,fitting:T}})();var wn={...globalThis.Wind.options,frame:!0,matchBase:!0,standInk:1,kit:0,smoothBack:!1,smoothCap:!1,fastener:1,mounts:1,clipStep:40,clipLift:.32,grip:.38,baseWidth:92,baseDepth:68,baseRise:58,branch:65,stem:15,lean:12,flatW:6,flatH:12,bend:20,length:2e3,look:0,cyan:1,magenta:1,yellow:1,strongDots:!1,dimmer:10,manualCut:!1,customCut:25,compact:!0,cluster:!1,shape:0,w:108,h:144,d:176,diam:184,tall:152,edge:3.2,band:2,lo:1,hi:3.2,gap:7.5,fit:.3,stand:11,style:0,pin:2,tide:3,wood:0,metal:0,marble:0,cols:["#293446","#f7f6f2","#8391a7","#ffffff"],pitch:.12,nozzle:.2,colour:0,x1:!0,ink:1,blend:.78,exposure:1,scatter:.64,grain:0,texture:1,monoView:!1,vertical:!0,brace:!0,zoom:1,dx:0,dy:0,brightness:0,contrast:1,gamma:1,rotation:0,mirror:!1,invert:!1,lock:!1,cut:25,tape:8,ledH:1.5,teaCount:0,teaD:38,teaGap:12},Ve=["Halo","Orbit","Luna"],en=["Simple","Blade","Arch","Tulip","Cross","Loop","Reed","Eclipse","Line","Grove","Trunk","Minimal"],Ye=["Plain","Pinstripe","Tide","Wood","Metal","Marble"],nn=["Simple","Blade","Arcade","Tulip","Lattice","Helix","Flute","Orrery","Line","Grove","Trunk","Minimal"],$s=[["Cathedral","Straight grain","Burls"],["Brushed","Rust pits","Matte"],["Veined","Rough stone","Slate"]],bs=[[["Walnut","#96552f"],["Honey oak","#c6914f"],["Dark ash","#544031"]],[["Steel","#a8b2bc"],["Brass","#c59b56"],["Copper","#bc7653"]],[["Carrara","#e6e5e0"],["Nero","#282830"],["Verde","#20534a"]]];function He(n){let t=n.kit===2||n.style>2&&n.monoView?n.cols[0]:n.style>2?bs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][1]:n.cols[0],e=n.style===1?n.pin:n.style===2?n.tide:1;return[t,e>1||!n.matchBase&&n.standInk===1?n.cols[1]:t,e>2||!n.matchBase&&n.standInk===2?n.cols[2]:t,n.cols[3]]}var gn=Math.PI,Dl=n=>n*gn/180,la=(n,t)=>[n*Math.cos(Dl(t)),n*Math.sin(Dl(t))],Ae=n=>+n.toFixed(2),_n="Flameless LED tea lights only. Never put a burning candle, wax tea light or open flame in this printed holder.";function Lh(n,t,e){let i=n.teaD/2+.4,s=n.teaD+7.8,r=Math.max(0,Math.min(4,Math.floor((e-12+1e-6)/s))),o=Math.max(1,Math.min(4,Math.ceil(t/100))),a=Math.max(1,Math.min(r,n.teaCount||o)),l=a>1?Math.max(s,Math.min(100,t/a,(e-12-s)/(a-1))):0;return{r:i,pitch:s,max:r,count:a,clipped:n.teaCount>r,centres:Array.from({length:a},(c,p)=>(2*p+1-a)*l/2)}}function Ul(n){return n.frame===!1?{...n,kit:2}:n.kit===2&&n.frame!==!0?n:{...n,fastener:1}}function ve(n){let t=n.shape===2,e=n.shape===1,i=t||e,s=t?n.diam:e?n.d:n.w,r=t?n.tall:e?s:n.h,o=s/2,a=o+9,l=i?Math.max(58,o+(t?9:13)):Math.max(55,o+13),c=i?l:Math.max(56,r/2+13),p=l,g=-12.5,h=i?[53,115,180,245,307].map(_=>la(l-(t?5.8:6.45),_)):[[-l+16,c-6.5],[l-16,c-6.5],[-l+16,-c+6.5],[l-16,-c+6.5],[-l+6.5,0]],x=i?(t?[45,135,225,315]:[52,118,180,244,308]).map(_=>[...la(l-5.8,_),_]):[[l-5.8,c-20,0],[l-5.8,-c+20,0],[-l+5.8,c-20,180],[-l+5.8,-c+20,180],[-l*.5,c-5.8,90],[l*.59,-c+5.8,270]];n.fastener||(h=[]);let f=t?n.tape:n.flatW,v=t?n.ledH:n.flatH,u=2.1+(n.kit||t?8:Math.max(8,v))+n.gap,d=u+1,A=d+n.edge+.23,b=A+3.45,S=26+g,L=S+r,m=o-n.edge,T=m-1.6,D=T-1-n.gap-n.ledH,H=n.kit===2?Lh(n,t?2*m:s,t?2*(m-5):s):null,y=H?{puck:!0,tea:!0,name:H.count+" \xD7 LED tea light"+(H.count===1?"":"s")+(n.frame===!0?" \xB7 framed":" \xB7 frameless"),points:[],total:0,error:H.max<1?"Increase the size or reduce the LED diameter for an LED tea light.":""}:n.kit?{puck:!0,name:"USB puck \xB7 \xD860 \xD7 8 mm",points:[],total:0,error:t&&T-1<34?"Increase diameter for the puck and its cable.":""}:globalThis.Wind.flat({...n,w:s,h:r,kind:e?"round":"rect",outline:e?Array.from({length:180},(_,N)=>la(o,2*N)):null,clearHeight:u-2,radius:Math.min(s,r)/2-5-f/2,core:t?D+.21:null,height:r-24,tape:f,thick:v,mounts:n.mounts,clipStep:n.clipStep,length:n.length,bend:n.bend,cut:n.cut});return{tea:H,latches:x,tape:f,thick:v,lift:g,route:y,w:s,h:r,A:l,B:c,X:p,R:o,capA:a,tube:t,circle:e,round:i,posts:h,dz:u,D:d,C:A,F:b,zi:S,zt:L,ri:m,rd:T,rt:D,total:y.total,cutError:y.error,lightWidth:t?2*gn*m:s,lightHeight:r}}function ui(n,t=!1){let e=ve(n),{tube:i,circle:s,A:r,B:o,w:a,h:l,zt:c}=e,p=!i&&n.vertical&&!n.colour,g=i?a:p?Math.max(a,l+(s&&n.brace?3:0)):Math.max(a,l),h=i?Math.max(2*r+(n.stand===7?20:n.stand===1?17:n.stand===6?12:8),c-21-e.lift+.3):Math.max(2*r+(n.stand===7?s?16:24:0),2*o),x=n.stand>=8&&n.stand!==11?i?2*(r+4+(n.baseWidth-72)*.32):Math.max(n.baseDepth,n.baseRise+8):0,f=Math.ceil(Math.max(g,t?0:Math.max(h,x))),v=f>256,u=f>244||n.colour&&l>144&&!s;return{large:v,near:u,span:f}}var Ms=["Classic","Balanced","Rich"];function Nl(n){return Ms[n.look??0]+" | dose "+n.ink+" | C \xD7 "+n.cyan+" \xB7 M \xD7 "+n.magenta+" \xB7 Y \xD7 "+n.yellow+" | patch "+(n.strongDots?"wide":"fine")}function Ks(n){let t=n.look??0,e=n.cyan??1,i=n.magenta??1,s=n.yellow??1,r=[5.16,6.65,8.35][t],o=[2.98,3.8,4.7][t],a=[1.78,2.13,2.65][t],l=[12,10,8][t];return function(p,g,h,x){let f=Math.max(p,g,h),v=n.ink,u=Math.pow(Math.max(0,1-f/207),1.48),d=r*Math.log((f+l)/(p+l)),A=o*Math.log((f+l)/(g+l)),b=a*Math.log((f+l)/(h+l));if(!t)d=Math.min(5,(u*4+d)*v*e),A=(u*2+A)*v*i,b=(u+b)*v*s;else{d=Math.min(5,d*v*e),A=Math.min(7,A*v*i),b=Math.min(7,b*v*s);let D=Math.max(0,7-d-A-b),H=Math.min(u*v,D/(4*e+2*i+s));d=Math.min(5,d+4*H*e),A+=2*H*i,b+=H*s}let S=7/Math.max(7,d+A+b),L=Math.min(5,Math.floor(d*S+x)),m=Math.max(L,Math.floor((d+A)*S+x)),T=Math.min(7,Math.floor((d+A+b)*S+x));return L+8*(m-L)+64*(T-m)}}var Tn=n=>Number.isFinite(n)&&n>=0&&n<=1e5&&Math.abs(Math.round(n*100)-n*100)<1e-6,Fi=n=>Math.round(n*100),Xn=n=>(n<0?"\u2212":"")+"\u20AC"+(Math.abs(n)/100).toFixed(2);function Fl(n){if(typeof n!="string"||n.length>254||n.includes("..")||/[\s\x00-\x1f]/.test(n))return!1;let[t,e,...i]=n.split("@");return!i.length&&/^[a-z0-9_+-][a-z0-9_+.-]{0,63}$/i.test(t)&&!t.endsWith(".")&&!!e&&e.includes(".")&&e.split(".").every(s=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s))}function ca(n){if(!n||n.mode==="off"||!["quote","shop"].includes(n.mode))return null;let{mode:t,tiers:e,stripAtCost:i,contactEmail:s="",leadTime:r="",shopUrl:o=""}=n;if(i!==null&&!Tn(i)||!Array.isArray(e)||!e.length||!e.every((f,v)=>f&&Number.isInteger(f.upToMm)&&f.upToMm>(v?e[v-1].upToMm:79)&&f.upToMm<=350&&Tn(f.printAndAssembly)&&Tn(f.colourExtra)))return null;let a={mode:t,tiers:e,stripAtCost:i,contactEmail:"",shopUrl:"",leadTime:""};for(let f of["puckAtCost","cordAtCost","teaAtCost","wireLinkAtCost","connectorAtCost"])if(a[f]=n[f]??null,a[f]!==null&&!Tn(a[f]))return null;let{framePercent:l=30,standPercent:c=15}=n;if(!Tn(l)||!Tn(c)||l+c>100)return null;Object.assign(a,{framePercent:l,standPercent:c});let{discountPercent:p=0,minimumPrice:g=0,roundTo90:h=!1,maxOrderMm:x=230}=n;if(!Tn(x)||!x||!Tn(p)||p>100||!Tn(g)||typeof h!="boolean")return null;if(Object.assign(a,{discountPercent:p,minimumPrice:g,roundTo90:h,maxOrderMm:x}),typeof r=="string"&&(a.leadTime=r.trim().slice(0,100)),t==="quote"){if(s!==""&&!Fl(s))return null;if(a.contactEmail=s,a.orderEndpoint="",typeof n.orderEndpoint=="string"&&n.orderEndpoint)try{let f=new URL(n.orderEndpoint);(f.protocol==="https:"||f.protocol==="http:"&&f.hostname==="localhost")&&!f.username&&!f.password&&(a.orderEndpoint=f.href)}catch{}}else try{let f=new URL(o);if(f.protocol!=="https:"||f.username||f.password)return null;a.shopUrl=f.href}catch{return null}return a}function ha(n,t){let{w:e,h:i,stand:s,frame:r,shade:o,colour:a,power:l,holder:c,teaCount:p,total:g,problem:h}=t,x=n.maxOrderMm??230;if(t.size===null)return{reason:"Checking the size of your design\u2026",blocked:"Checking size",total:null,items:[]};if(t.size&&Math.max(...t.size)>x+.05)return{total:null,items:[],blocked:"Too big to order",reason:"We print orders up to "+x/10+" cm in any direction. This design is "+t.size.map(H=>+(H/10).toFixed(1)).join(" \xD7 ")+" cm (width \xD7 height \xD7 depth). Make it smaller to order it. Your own DIY files have no size limit."};let f=n.tiers.find(H=>Math.max(e,i)<=H.upToMm);if(h||!f)return{reason:h||"This size needs an individual quote.",total:null,items:[]};let v=[];function u(H,y,_=""){v.push({label:H,value:y,note:_})}let d=Fi(f.printAndAssembly),A=Math.round(d*n.standPercent/100),b=o?0:Math.round(d*n.framePercent/100);u(o?"Shade & assembly":"Lithophane & assembly",d-A-b,"Up to "+f.upToMm+" mm"),r&&!o&&u("Printed frame",b,r),s&&u(s+" stand",A),a&&u("Full-colour lithophane",Fi(f.colourExtra));let S=v.reduce((H,y)=>H+y.value,0),L=(H,y,_=1,N="")=>u(H,y===null?null:_*Fi(y),N);if(l===0){let H=Math.max(1,Math.ceil(g/2e3));L(H+" \xD7 USB strip kit",n.stripAtCost,H,"2 m per kit with dimmer \xB7 "+Math.round(g)+" mm used");let y=t.route?.joins?.length||0;y&&(L(y+" \xD7 two-wire link",n.wireLinkAtCost??null,y,"Cut & Join"),t.route.join&&L(2*y+" \xD7 connector end",n.connectorAtCost??null,y*2,"Check compatibility"))}else if(l===1)L("USB LED puck",n.puckAtCost,1,"\xD860 \xD7 8 mm");else if(l===2)L("E"+c+" cord set",n.cordAtCost,1,"Bulb and installation excluded");else if(l===4)L(p+" \xD7 LED tea light"+(p===1?"":"s"),n.teaAtCost,p,n.teaAtCost===null?"":Xn(Fi(n.teaAtCost))+" each \xB7 flameless");else if(l===3)u("Daylight",0,"No light kit needed");else throw Error("Unknown light option");let m=v.some(H=>H.value===null),T=Math.round(S*(n.discountPercent??0)/100);T&&u("Discount",-T,n.discountPercent+"% off printing and assembly");let D=()=>v.reduce((H,y)=>H+(y.value??0),0);if(!m){let H=Fi(n.minimumPrice??0)-D();H>0&&u("Minimum price adjustment",H);let y=n.roundTo90?(90-D()%100+100)%100:0;y&&u("Rounding",y)}return{printing:S,items:v,incomplete:m,total:D(),reason:""}}function Ol(n,t,e,i=!1,s){return ha(n,{size:s,w:e.w,h:e.h,power:e.tea?4:t.kit?1:0,teaCount:e.tea?.count,total:e.total,route:e.route,colour:t.colour,stand:e.tea?"LED tea-light":(e.tube?nn:en)[t.stand],frame:e.tea?t.frame?"Open M3 frame":"":"Diffuser and "+(t.fastener?"M3 hardware":"snap-in back"),problem:e.cutError||(i?"The fit or LED layout needs a check before pricing.":"")})}function Js(n,t,e){let i=t.tube?"\xD8 "+t.w+" \xD7 "+t.h:t.circle?"\xD8 "+t.w:t.w+" \xD7 "+t.h,s=Ve[n.shape]+" \xB7 "+i+" mm",r=n.colour?"Full colour \xB7 "+Ms[n.look]:"Monochrome",o=t.tea?"LED tea-light":(t.tube?nn:en)[n.stand],a=t.tea?[...new Set([...n.frame?[He(n)[0]]:[],He(n)[n.matchBase?0:n.standInk]])]:He(n).slice(0,n.style===1?n.pin:n.style===2?n.tide:1),l=[Ye[n.style]];n.style>=3&&(l.push($s[n.style-3][n.grain]),n.smoothBack&&l.push("Smooth rear face"),n.shape===2&&n.smoothCap&&l.push("Smooth cap face"),n.monoView||l.push(bs[n.style-3][[n.wood,n.metal,n.marble][n.style-3]][0]));let c=["Picture \u2013 "+s+", "+r,"Housing without stand \u2013 "+e+" mm","Finish \u2013 "+l.join(" \xB7 ")+" ("+a.join(", ")+")","Stand \u2013 "+o+(n.matchBase?"":" \xB7 "+He(n)[n.standInk])+(n.stand>=8&&n.stand<=10?" \xB7 spread "+n.baseWidth+"%"+(t.tube?"":" \xB7 depth "+n.baseDepth+" mm")+(n.stand>=9?" \xB7 rise "+n.baseRise+" mm \xB7 lean "+n.lean+"% \xB7 stem "+n.stem+" mm"+(n.stand===9?" \xB7 spread of branches "+n.branch+"%":""):""):""),"Back \u2013 "+(n.fastener?"M3 screws":"Snap-in"),...n.kit?[]:[globalThis.Wind.label(t.route),globalThis.Wind.details(t.route),n.mounts?globalThis.Wind.mountNames[n.mounts]+" \u2013 "+t.route.clips.length+" mounts, "+n.clipStep+" mm spacing, "+n.clipLift+" mm clearance, "+n.grip+" mm grip":"Strip \u2013 adhesive only"],n.kit?"USB puck \xD860 \xD7 8 mm":"5 V USB "+(t.tube?"wrap":"side-bending")+" strip with inline dimmer, "+t.tape+" \xD7 "+t.thick+" mm, "+n.cut+" mm cut interval, "+t.total+" mm total","Relief \u2013 "+n.lo+"\u2013"+n.hi+" mm, "+n.pitch+" mm sampling, "+n.nozzle+" mm nozzle"];return t.tea&&c.splice(1,c.length-2,n.frame?"Open M3 frame in an LED tea-light stand":"Frameless picture in an LED tea-light stand","Stand colour \u2013 "+He(n)[n.matchBase?0:n.standInk],t.route.name+", \xD8"+n.teaD+" mm, "+(t.tube?"lights inside the ring":n.teaGap+" mm behind the picture")),{title:s,stand:o,colours:a,finish:t.tea?n.frame?"Open M3 frame":"Frameless":l.join(" \xB7 "),picture:r,lines:c}}function ua(n,t,e=""){let i=t.reason?["Individual quote requested. "+t.reason]:[...t.items.map(s=>s.label+" \u2013 "+(s.value===null?"Price on request":Xn(s.value))+(s.note?" ("+s.note+")":"")),(t.incomplete?"Known subtotal \u2013 ":"Rough estimate \u2013 ")+Xn(t.total)+" excluding shipping"];return["Hello,","Could you check my files and confirm the final cost, delivery cost and lead time for this Luma design?","",...n.lines,"",...i,"",...Number(e)>0?["My suggested price \u2013 "+Xn(Fi(Number(e)))+" excluding shipping",""]:[],"For my custom design, please confirm you received both files (design JSON and original photo)."].join(`
`)}function kl(n,t,e){return!n?.contactEmail||n.mode!=="quote"||!Fl(n.contactEmail)?"":"mailto:"+n.contactEmail+"?subject="+encodeURIComponent("Luma quote request \u2013 "+t.title)+"&body="+encodeURIComponent(e.replace(/\n/g,`\r
`))}function Ss(n){let t=Object.fromEntries(Object.keys(wn).map(e=>[e,n[e]]));return JSON.stringify({luma:1,version:14,purpose:"quote",settings:t},null,2)}var Bl={mode:"quote",contactEmail:"kontakt@revo3dprint.com",legalName:"Mehregan Ebrahimi",legalAddress:`Eugen Martin Str. 5
79106 Freiburg
Germany`,orderEndpoint:"https://project--ae98486e-8d53-4071-ba1e-b2e0050b0aae.lovable.app/api/public/order-requests",shopUrl:"",leadTime:"",stripAtCost:12,wireLinkAtCost:null,connectorAtCost:null,puckAtCost:8,cordAtCost:10,teaAtCost:2,framePercent:30,standPercent:15,discountPercent:15,minimumPrice:25,roundTo90:!1,maxOrderMm:230,tiers:[{upToMm:120,printAndAssembly:19.9,colourExtra:5},{upToMm:150,printAndAssembly:24.9,colourExtra:5},{upToMm:180,printAndAssembly:29.9,colourExtra:5},{upToMm:200,printAndAssembly:34.9,colourExtra:5},{upToMm:250,printAndAssembly:44.9,colourExtra:10},{upToMm:300,printAndAssembly:54.9,colourExtra:10},{upToMm:350,printAndAssembly:64.9,colourExtra:10}]};var yt=n=>document.getElementById(n),Qs=new URL(document.baseURI).protocol==="file:",Uh="2026-12-28",Nh=25*1024*1024,Fh=Qs?"https://mehregan59.github.io/Luma_Studio/":"../";async function Oh(){let n=new AbortController,t=setTimeout(()=>n.abort(),6e3);try{let e=new URL(document.baseURI).pathname,i=/\/Luma_Studio[^/]*\.html$/i.test(e)?"./docs/settings.json":/\/studio\/(index\.html)?$/.test(e)?"../settings.json":"./settings.json",s=await fetch(i,{cache:"no-store",credentials:"same-origin",mode:"same-origin",redirect:"error",referrerPolicy:"no-referrer",signal:n.signal});if(!s.ok)throw Error("Settings unavailable");let r=ca(await s.json());return r&&e.startsWith("/development/studio/")&&r.orderEndpoint&&(r.orderEndpoint=new URL("/api/public/order-requests",location.origin).href),r}catch{return null}finally{clearTimeout(t)}}var kh=['<rect x="10" y="5" width="38" height="48" rx="4"/><rect x="14" y="9" width="30" height="40" rx="1" fill="#ffe2a8"/>','<circle cx="29" cy="29" r="24"/><circle cx="29" cy="29" r="20" fill="#ffe2a8"/>','<path d="M10 10Q29 1 48 10V50Q29 59 10 50Z"/><path d="M13 14Q29 21 45 14V47Q29 54 13 47Z" fill="#ffe2a8"/><path d="M11 10Q29 18 47 10" stroke="#ffe2a8"/>'];function Bh(n){return`<svg width="54" height="62" viewBox="0 0 58 64" fill="currentColor">
    <ellipse cx="29" cy="59" rx="26" ry="3" fill="#193633" opacity=".10"/>
    <path d="M23 51h12l3 6H20Z"/><rect x="13" y="56" width="32" height="3" rx="1.5"/>
    ${kh[n]}<circle cx="34" cy="23" r="5" fill="#fffdf3"/>
    <path d="M15 38L25 25L34 35L39 30L43 36V40H15Z" opacity=".32"/>
    <path d="M16 40L23 34L29 37L35 32L42 39L39 44H19Z" opacity=".58"/>
  </svg>`}function da(n,t){let e=yt("quote"),i=Qs?ca(Bl):null,s=!1,r=({p:S,d:L,problem:m,spec:T,size:D})=>T?ha(i,T):Ol(i,S,L,m,D);function o({p:S,d:L,housing:m,design:T=Js(S,L,m),print:D},H){yt("backPrint").hidden=!D&&!yt("printFiles");let y=ua(T,H,yt("offer").value),_=globalThis.I18n?globalThis.I18n.mail(y):y;yt("quoteText").textContent=_,yt("lampIcon").hidden=!S,S&&(yt("lampIcon").innerHTML=Bh(S.shape)),yt("lampIcon").style.color=T.colours[0],yt("orderTitle").textContent=T.title,yt("orderPicture").textContent=T.picture+(T.stand?" \xB7 "+T.stand+" stand":""),yt("orderFinish").textContent=T.finish,yt("inkChips").replaceChildren(...T.colours.map(k=>{let G=document.createElement("i");return G.style.backgroundColor=k,G.title=k,G})),yt("breakdown").hidden=!!H.reason,yt("byRequest").hidden=!H.reason,yt("quoteWhy").textContent=H.reason,yt("byRequest").querySelector("h3").textContent=H.blocked||"Individual quote";for(let k of e.querySelectorAll("#offerField,.attachments,.fileAdvice,#contactBox,#requestDetails,.terms"))k.hidden=!!H.blocked;if(!H.reason){let k=H.items.map(({label:G,value:Y,note:lt})=>{let ot=document.createElement("div"),X=document.createElement("div"),ct=document.createElement("b");if(ot.className="costRow",X.textContent=G,lt){let _t=document.createElement("small");_t.textContent=lt,X.append(_t)}return ct.textContent=Y===null?"On request":Xn(Y),ot.append(X,ct),ot});yt("breakdown").replaceChildren(...k,yt("grandTotal").parentElement),yt("estimateTitle").textContent=H.incomplete?"Known subtotal":"Rough estimate",yt("grandTotal").textContent=Xn(H.total)}yt("quoteTime").hidden=!i.leadTime,yt("quoteTime").textContent=i.leadTime;let N=yt("makeContact"),B=i.mode==="shop",I=!Qs&&!B&&!!i.orderEndpoint&&!H.blocked;yt("orderForm").hidden=!I||a,yt("orderDone").hidden=!I||!a,e.querySelector(".attachments").hidden=I||!!H.blocked,N.classList.toggle("quiet",I),I&&v();let E=B?i.shopUrl:kl(i,T,_);N.hidden=!E;let w=!B&&!H.blocked&&(I||!!E),F=!w||h(),O=yt("consentBox");if(O.hidden=!w,w){let k=I?yt("orderSend"):N;O.nextElementSibling!==k&&k.before(O)}yt("consentHint").hidden=F,yt("orderSend").disabled=l||!F,N.setAttribute("aria-disabled",String(!F)),E&&F?N.href=E:N.removeAttribute("href"),B?N.target="_blank":N.removeAttribute("target"),yt("attachmentTitle").textContent=B||!E?"Two files for your custom lamp":"Please attach two files to your email",N.textContent=B?"Visit external shop \u2197":I?"Or use an email draft \u2197":"Request a quote by email \u2197",yt("howTo").textContent=B?"The shop opens separately. Copy the details below to share your design. No photo or settings are transferred.":I?"The email draft opens in your mail program. Add your files yourself.":E?"Opens an email draft to "+i.contactEmail+". Add both files yourself. Nothing is attached or sent automatically.":"Email requests are paused. Keep a copy of the details for later. Your photo stays on this device."}let a=!1,l=!1,c=null,p=!1,g=null,h=()=>yt("agreePrivacy").checked&&yt("agreeTerms").checked;for(let S of e.querySelectorAll("[data-legal]"))S.href=Fh+S.dataset.legal;function x(){yt("orderProjectMark").textContent=g?"\u2713":"+",yt("orderProjectNote").hidden=!!g,yt("orderProjectName").hidden=!g,yt("orderProjectName").textContent=g?g.name+" \xB7 "+(g.size/1048576).toFixed(1)+" MB":"",yt("orderProjectAdd").hidden=!!g,yt("orderProjectRemove").hidden=!g}yt("orderProject").addEventListener("change",S=>{let L=S.target.files[0];if(S.target.value="",!L)return;let m=yt("orderStatus");if(!/\.3mf$/i.test(L.name)){m.textContent="Please choose a .3mf project file.";return}if(L.size>Nh){m.textContent="This file is larger than 25 MB. Please send it by email instead.";return}m.textContent="",g=L,x(),yt("orderProjectRemove").focus()}),yt("orderProjectRemove").addEventListener("click",()=>{g=null,x(),yt("orderProject").focus()});let f=8*1024*1024;async function v(){let S=null;try{S=await globalThis.LumaDraft?.currentPhoto?.()||null}catch{}c=S&&S.size<=f?S:null,yt("orderPhotoRow").hidden=!c,c?p||(yt("orderPhoto").checked=!0,p=!0):(yt("orderPhoto").checked=!1,p=!1)}async function u(S){if(S.preventDefault(),l||!i?.orderEndpoint||!h())return;let L=yt("orderStatus"),m=yt("orderName").value.trim(),T=yt("orderEmail").value.trim();if(!m){L.textContent="Please enter your name.",yt("orderName").focus();return}if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(T)){L.textContent="Please enter a valid email address.",yt("orderEmail").focus();return}let D=n(),H=r(D),y=D.design||Js(D.p,D.d,D.housing),_=new FormData;_.set("name",m),_.set("email",T),_.set("message",yt("orderMessage").value.trim()),_.set("offer",yt("offer").value.trim()),_.set("language",globalThis.I18n?.lang||"en"),_.set("designTitle",y.title),_.set("summary",ua(y,H,yt("offer").value)),_.set("estimateTotal",H.reason?"":(H.total/100).toFixed(2)),_.set("design",D.spec?D.json():Ss(D.p)),_.set("sourceUrl",location.origin+location.pathname),_.set("trap",yt("orderTrap").value),_.set("privacy","yes"),_.set("terms","yes"),_.set("policyVersion",Uh),yt("orderPhoto").checked&&c&&_.set("photo",c,"photo"),g&&_.set("project",g,g.name);let N=new AbortController,B=setTimeout(()=>N.abort(),g?18e4:45e3),I=yt("orderSend");l=!0,I.disabled=!0,I.setAttribute("aria-busy","true"),L.textContent="";try{let E=await fetch(i.orderEndpoint,{method:"POST",body:_,mode:"cors",credentials:"omit",referrerPolicy:"no-referrer",signal:N.signal}),w=await E.json().catch(()=>null);if(!E.ok||!w?.ok||typeof w.reference!="string")throw Error("failed");a=!0,yt("orderRef").textContent=w.reference,yt("orderForm").hidden=!0,yt("orderDone").hidden=!1,yt("orderDone").focus()}catch{L.textContent="We could not send the request. Please try again, or use the email draft below."}finally{clearTimeout(B),l=!1,I.disabled=!h(),I.removeAttribute("aria-busy")}}yt("orderForm").addEventListener("submit",u);for(let S of["agreePrivacy","agreeTerms"])yt(S).addEventListener("change",()=>d());function d(){if(yt("maker")&&(yt("maker").hidden=!i||s),yt("miniMaker")&&(yt("miniMaker").hidden=!i||!s),yt("priceButton")&&(yt("priceButton").hidden=!i),yt("printChoice")&&(yt("printChoice").hidden=!i),!i)return;let S=n(),L=r(S),m=L.blocked?L.blocked:L.reason?"Quote":(L.incomplete?"From ":"")+Xn(L.total);for(let T of document.querySelectorAll("[data-price]"))T.textContent!==m&&(T.textContent=m);yt("priceButton")?.removeAttribute("aria-label");for(let T of document.querySelectorAll("[data-action-text]"))T.textContent=L.blocked?"See size limit":L.reason?"Individual quote":"View estimate";for(let T of document.querySelectorAll("[data-estimate],#freeFiles"))T.disabled=S.busy;e.open&&o(S,L)}function A(){if(!i||n().busy)return;a=!1,p=!1,yt("orderStatus").textContent="",x();let S=n();o(S,r(S)),yt("fileStatus").textContent="",yt("requestDetails").open=!1,yt("quoteStatus").textContent="",e.showModal(),e.scrollTop=0}function b(){e.open&&e.close(),n().print?n().print():yt("printFiles").click()}return yt("foldMaker")&&(yt("foldMaker").onclick=()=>{s=!0,d(),yt("miniMaker").focus()}),yt("freeFiles")&&(yt("freeFiles").onclick=b),yt("backPrint").onclick=b,yt("offer").oninput=d,yt("backEdit").onclick=yt("exitQuote").onclick=()=>e.close(),document.addEventListener("click",S=>{S.target.closest("[data-estimate]")&&A()}),yt("exportSettings").onclick=()=>{let{p:S,d:L,housing:m,spec:T,json:D}=n(),H=T?"Luma_Design.json":"Luma_"+Js(S,L,m).title.split(" ")[0]+"_"+L.w+"x"+L.h+"_Settings.json";t(H,new Blob([T?D():Ss(S)],{type:"application/json"})),yt("fileStatus").textContent="Downloaded "+H+". The photo is separate."},yt("copyQuote").onclick=async()=>{try{await navigator.clipboard.writeText(yt("quoteText").textContent),yt("quoteStatus").textContent="Request copied."}catch{yt("requestDetails").open=!0;let S=yt("quoteText"),L=window.getSelection();S.focus(),L.selectAllChildren(S),yt("quoteStatus").textContent="Text selected. Use Copy on your device or save the text file."}},yt("saveQuote").onclick=()=>{t("Luma_quote_request.txt",new Blob([yt("quoteText").textContent],{type:"text/plain;charset=utf-8"}))},Qs||Oh().then(S=>{i=S,!i&&S===null&&console.info("Made-to-order estimates are off or unavailable. DIY files remain available."),d()}),d}(()=>{let n=[["shape","Shape"],["photo","Picture"],["frame","Frame"],["stand","Stand"],["bulb","Lighting"],["download","Print"]],t={shape:"M4 7l8-5 8 5-8 5zM4 12l8 5 8-5M4 17l8 5 8-5",photo:"M3 4h18v16H3zM3 17l5-5 5 5 3-3 5 5M15 8a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",frame:"M3 3h18v18H3zM7 7h10v10H7zM3 3l4 4m10 10 4 4M3 21l4-4M17 7l4-4",stand:"M5 4h14v9H5zM10 13l-2 6m6-6 2 6M4 20h16",bulb:"M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zM10 21h4",download:"M4 15v6h16v-6M12 3v12m-5-5 5 5 5-5"},e=v=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+t[v]+'"/></svg>',i={look:0,ink:1,cyan:1,magenta:1,yellow:1,blend:.78,strongDots:!1,cluster:!1,pitch:.2,nozzle:.2},s={look:[0,2,1],ink:[.45,1.8,.05],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],blend:[0,1,.02],pitch:[.06,.42,.02],nozzle:[.2,.4,.2]},r=v=>v.i===5||v.i>=8&&v.i<=14&&v.i!==9;function o(v,u){for(let[d,[A,b,S]]of Object.entries(s)){let L=Object.hasOwn(v,d)?v[d]:i[d];if(!Number.isFinite(L)||L<A||L>b||d==="look"&&!Number.isInteger(L)||d==="nozzle"&&![.2,.4].includes(L))throw Error("Invalid colour settings.");u[d]=L}for(let d of["strongDots","cluster"]){if(Object.hasOwn(v,d)&&typeof v[d]!="boolean")throw Error("Invalid colour settings.");u[d]=v[d]??!1}u.colour=r(u)&&v.colour===!0}function a(v,{heading:u,segments:d,range:A,checkbox:b,note:S,proof:L,spacing:m}){return u("Backlit colour")+d("look",[["Classic",0],["Balanced",1],["Rich",2]])+S(["Original colour separation.","Moderate colour boost for natural skin tones.","Stronger colour for pale prints. Check a small sample under your lamp."][v.look])+A("ink","Colour dose")+"<details><summary>Filament balance</summary>"+A("cyan","Cyan")+A("magenta","Magenta")+A("yellow","Yellow")+S("Start at 1.00. Change one channel by 0.05 at a time. If the print looks too red, raise cyan. For green, raise magenta. For blue, raise yellow. Check light and neutral areas.")+b("strongDots","Use wider colour patches")+"</details>"+A("blend","Colour dither")+d("nozzle",[["0.2 mm nozzle",.2],["0.4 mm nozzle",.4]])+(m||A("pitch","Image spacing"))+(L||"")+S("Two white base layers, colour in layers 3\u20139, then white relief. Compare with light behind the flat side. Use the same backlight and brightness for each test.")}let l=(v,u)=>v.map(d=>Math.round(Math.max(0,Math.min(1,(d/255-.5)*u+.5))*255));function c(v,u){let d=v.findIndex(([b])=>b===u);if(d<0)return"";let A=(b,S,L)=>v[b]?'<button class="'+L+'" data-tab="'+v[b][0]+'">'+S+": "+v[b][1]+"</button>":"<span></span>";return'<nav class="stepNav" aria-label="Steps">'+A(d-1,"Previous","stepBack")+"<small>Step "+(d+1)+" of "+v.length+"</small>"+A(d+1,"Next","stepNext")+"</nav>"}let p=[["bambu","Bambu Studio"],["orca","OrcaSlicer"],["stl","Other slicer"]],g="bambu";try{let v=localStorage.getItem("lumaSlicer");p.some(([u])=>u===v)&&(g=v)}catch{}let h={project:{bambu:["Download the 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project.","Select your installed printer and filament. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project.","The project requests Bambu Lab X1 Carbon settings. Select your own printer and filament, then confirm the layer height and the supports.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the complete STL kit and import the parts at 100% scale in millimetres.","Use the settings in the build notes. Enable supports where the notes ask for them. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]},parts:{bambu:["Download the complete 3MF project. It is prepared for Bambu Studio: open it with File \u2192 Open Project. Every part download is a 3MF too.","Print the picture with 100% infill and fine layers. Keep the scale at 100%.","Slice the plate and check the preview layer by layer before printing."],orca:["Download the complete 3MF project. It is prepared for OrcaSlicer: open it with File \u2192 Open Project. Every part download is a 3MF too.","Select your own printer and filament. Print the picture with 100% infill and fine layers.","Slice the plate and check the preview layer by layer before printing."],stl:["Download the STL parts and import them at 100% scale in millimetres.","Print the picture with 100% infill and fine layers. STL holds no colour: a colour picture downloads as a colour set with a standard 3MF and one STL per colour.","Print the fit test first, then the remaining parts."]}};function x(v){return'<section class="exportCentre" aria-label="Export centre"><h3>Export centre</h3><p class="sub">Choose your slicer. The steps and the main download follow it.</p><div class="slicerPick" role="group" aria-label="Slicer">'+p.map(([u,d])=>'<button data-slicer="'+u+'" aria-pressed="'+(u===g)+'">'+d+"</button>").join("")+'</div><ol class="slicerSteps">'+h[v][g].map(u=>"<li>"+u+"</li>").join("")+"</ol>"+(g==="orca"&&v==="project"?'<p class="sub">Checked with OrcaSlicer 2.4.2. No G-code is included.</p>':"")+"</section>"}let f=v=>'<ul class="readyList" aria-label="Before you download">'+v.map(([u,d])=>'<li class="'+(u?"ok":"todo")+'"><span aria-hidden="true">'+(u?"\u2713":"!")+"</span>"+d+"</li>").join("")+"</ul>";globalThis.LumaSettings={exportCentre:x,checklist:f,get slicer(){return g},setSlicer(v){if(p.some(([u])=>u===v)){g=v;try{localStorage.setItem("lumaSlicer",v)}catch{}}},stepNav:c,adjustedRgb:l,sections:n,icon:e,colourDefaults:i,colourBounds:s,supportsColour:r,readColour:o,colourControls:a}})();var tr=[[0,"Shape"],[1,"Picture"],[2,"Frame"],[6,"Stand"],[4,"Lighting"],[3,"Print"]];function fa(n,t){return(n?["Lamp","Front",null,null,"Lighting",null,"Exploded","Relief","Print view","Stand"]:["Lamp","Front",t?"Base":"Back","Inside","Lighting","Cable exit","Exploded","Relief","Print view","Stand"]).flatMap((i,s)=>i?[[s,i]]:[])}function pa(n,t,e){return fa(t,e).some(([i])=>i===n)?n:0}function er(n,t,e,i,s,r,o){let a=e,l=1;for(o[t+a]=1;a<i;){let c=Math.min(i,a+r),p=n[t+a],g=a+1,h=-1/0,x=1/0;for(let f=g;f<=c;f++){let v=f-a,u=n[t+f]-p,d=u/v;if(d>=h&&d<=x&&(g=f),h=Math.max(h,(u-s)/v),x=Math.min(x,(u+s)/v),h>x)break}o[t+g]=1,l++,a=g}return l}function zl(n,t,e,i){let{m:s,n:r,doses:o}=n,a=Math.max(1,Math.floor(s/e)),l=Math.max(1,Math.floor(r/i)),c=new Uint8Array(a*l);for(let g=0;g<l;g++)for(let h=0;h<a;h++){let x=3*(g*i*s+h*e),f=o[x+t];f&&(c[g*a+h]=8*((t?o[x]:0)+(t>1?o[x+1]:0))+f)}let p=null;for(let g=0;g<5;g++){let h=c.slice(),x=[];for(let f=0;f<l;f++)for(let v=0;v<a;v++){let u=f*a+v,d=h[u];if(d===0)continue;let A=1;for(;v+A<a&&h[u+A]===d;)A++;let b=A,S=1,L=A;for(let m=1;f+m<l&&h[u+m*a]===d;m++){let T=1;for(;T<A&&h[u+m*a+T]===d;)T++;if(g===0&&T<A)break;A=T;let D=(m+1)*A;(g===1||D>L||D===L&&g===3)&&(b=A,S=m+1,L=D)}if(g===4){for(b=1;v+b<a&&h[u+b]===d;)b++;for(S=1;f+S<l;){let m=u+S*a;if(v&&h[m-1]===d||v+b<a&&h[m+b]===d)break;let T=0;for(;T<b&&h[m+T]===d;)T++;if(T<b)break;S++}}for(let m=0;m<S;m++)h.fill(0,u+m*a,u+m*a+b);x.push(v*e,v+b===a?s:(v+b)*e,f*i,f+S===l?r:(f+S)*i,d)}(p===null||x.length<p.length)&&(p=x)}return p}function nr(n,t,e,i){let{m:s,n:r,u:o,v:a,z:l}=t,c=n.shape===1,p=s+1,g=o/s,h=Math.max(2,Math.floor(.62/g)),x=.006,f=new Uint8Array(l.length),v=new Int32Array(r+1),u=new Int32Array(r+1),d=N=>c?o*.5*Math.sqrt(Math.max(0,1-(2*N/r-1)**2)):o*.5,A=0;for(let N=0;N<=r;N++){let B=d(N),I=N*p;if(v[N]=A,B<1e-5){u[N]=A++;continue}let E=c?Math.floor((.5-B/o)*s+1e-4):0,w=s-E;if(n.compact){let Y=c&&w-E>2?1:0;Y&&(f[I+E]=f[I+w]=1,A+=2),A+=er(l,I,E+Y,w-Y,.01,Math.max(1,Math.floor(1.6/g)),f),u[N]=A-1;continue}let F=E,O=0,k=-1/0,G=1/0;f[I+E]=1,A++;for(let Y=E+1;Y<=w;Y++){let lt=Y-F,ot=l[I+Y]-l[I+F],X=ot/lt;lt>1&&(X<k||X>G||lt>h||c&&(Y===E+2||Y===w))&&(F=Y-1,f[I+F]=1,A++,k=-1/0,G=1/0),O=l[I+Y]-l[I+F],k=Math.max(k,(O-x)/(Y-F)),G=Math.min(G,(O+x)/(Y-F))}f[I+w]=1,u[N]=A++}let b=[];for(let N=v[0];N<=u[0];N++)b.push(N);for(let N=1;N<r;N++)b.push(u[N]);for(let N=u[r];N>=v[r];N--)b.push(N);for(let N=r-1;N>0;N--)b.push(v[N]);let S=b.length,L=new Float32Array(3*(A+(i?3:1)*S+1)),m=new Uint32Array(3*(2*A+(i?6:2)*S-2)),T=0,D=0;function H(N,B,I){L[T++]=N,L[T++]=B,L[T++]=e+I}function y(N,B,I){m[D++]=N,m[D++]=B,m[D++]=I}for(let N=0;N<=r;N++){let B=d(N),I=a*(N/r-.5),E=N*p;if(B<1e-5)H(0,I,l[E+(s>>1)]);else for(let G=0;G<=s;G++){if(!f[E+G])continue;let Y=Math.max(-B,Math.min(B,(G/s-.5)*o));H(Y,I,l[E+G])}if(N===0)continue;let w=v[N-1],F=v[N],O=u[N-1],k=u[N];for(;w<O||F<k;)F===k||w<O&&L[3*(w+1)]-L[3*F]<=L[3*(F+1)]-L[3*w]?(y(w,w+1,F),w++):(y(w,F+1,F),F++)}if(i){let N=0;for(let B of[Math.min(.11,n.band*.25),n.band]){let I=T/3;for(let E=0;E<S;E++){let w=3*b[E];H(L[w]*((o+2*B)/(o+2*N)),L[w+1]*((a+2*B)/(a+2*N)),n.edge)}for(let E=0;E<S;E++){let w=(E+1)%S;y(b[E],I+E,I+w),y(b[E],I+w,b[w])}for(let E=0;E<S;E++)b[E]=I+E;N=B}}let _=T/3;for(let N of b)H(L[3*N],L[3*N+1],0);H(0,0,0);for(let N=0;N<S;N++){let B=(N+1)%S;y(b[N],_+N,_+B),y(b[N],_+B,b[B]),y(_+S,_+B,_+N)}if(T!==L.length||D!==m.length)throw Error("Relief triangulation failed.");return{v:L,t:m}}function Vl(n,t,e,i,s){if(t.tube)return zh(n,t,e,i,s);let{w:r,h:o,R:a,circle:l,D:c}=t,p=new Float32Array((e+1)*(i+1));for(let g=0;g<=i;g++){let h=g/i;for(let x=0;x<=e;x++){let f=x/e,v=l?a-Math.hypot((f-.5)*r,(h-.5)*o):Math.min(r*Math.min(f,1-f),o*Math.min(h,1-h));p[g*(e+1)+x]=s(f,h,v)}}return nr(n,{m:e,n:i,u:r,v:o,z:p},c,!1)}function zh(n,t,e,i,s){let{ri:r,zi:o,h:a}=t,l=i+1,c=new Float32Array(e*l),p=new Uint8Array(c.length),g=new Uint32Array(e+1),h=Math.max(2,Math.floor(.82*i/a)),x=.006,f=0;for(let S=0;S<e;S++){let L=S*l;g[S]=f;let m=0,T=-1/0,D=1/0;p[L]=1,f++,c[L]=n.edge;for(let H=1;H<=i;H++){let y=H/i,_=s(S/e,y,a*Math.min(y,1-y)),N=Math.max(0,a*(1-y)-n.band);if(c[L+H]=H===i?n.edge:Math.min(c[L+H-1]+.92*a/i,Math.max(_,n.edge-.92*N)),n.compact)continue;let B=H-m,I=(c[L+H]-c[L+m])/B;B>1&&(I<T||I>D||B>h)&&(m=H-1,p[L+m]=1,f++,T=-1/0,D=1/0);let E=c[L+H]-c[L+m];T=Math.max(T,(E-x)/(H-m)),D=Math.min(D,(E+x)/(H-m))}n.compact?f+=er(c,L,0,i,.01,Math.max(1,Math.floor(1.6*i/a)),p)-1:(p[L+i]=1,f++)}g[e]=f;let v=new Float32Array(3*(f+2*e)),u=new Uint32Array(3*(2*f+4*e)),d=0,A=0,b=(S,L,m)=>{u[A++]=S,u[A++]=L,u[A++]=m};for(let S=0;S<e;S++){let L=2*Math.PI*(S/e-.5),m=Math.sin(L),T=-Math.cos(L);for(let D=0;D<=i;D++)if(p[S*l+D]){let H=r+c[S*l+D];v[d++]=H*m,v[d++]=H*T,v[d++]=o+a*D/i}for(let D=0;D<2;D++){let H=3*(f+S+e*D);v[H]=r*m,v[H+1]=r*T,v[H+2]=o+D*a}}for(let S=0;S<e;S++){let L=(S+1)%e,m=g[S+1]-1,T=g[L+1]-1,D=f+S,H=f+L,y=g[S],_=g[L];for(b(y,D,H),b(y,H,_),b(T,H+e,D+e),b(T,D+e,m),b(D,D+e,H),b(H,D+e,H+e);y<m||_<T;)_===T||y<m&&v[3*(y+1)+2]-v[3*_+2]<=v[3*(_+1)+2]-v[3*y+2]?(b(y,_,y+1),y++):(b(y,_,_+1),_++)}if(A!==u.length)throw Error("Sleeve triangulation failed.");return{v,t:u}}function En(n,t=!1){let e=ve(n),i=e.w-2*n.band,s=e.h-2*n.band,r=Math.max(.06,n.pitch,t?Math.sqrt(i*s/75e4):0);return{u:i,v:s,m:Math.max(4,2*Math.floor(i/(2*r)+1e-6)),n:Math.max(4,2*Math.floor(s/(2*r)+1e-6))}}function ir(n,t){let e=(i,s)=>Math.max(1,Math.ceil((n.strongDots?2:1.4)*n.nozzle*i/s-1e-6));return[e(t.m,t.u),e(t.n,t.v)]}function Vh(n,t,e,i,s){let r=(g,h)=>{let x=!1;for(let f=0,v=n.length-1;f<n.length;v=f++){let[u,d]=n[f],[A,b]=n[v];d>h!=b>h&&g<(A-u)*(h-d)/(b-d)+u&&(x=!x)}return x};if(![[t,e],[i,e],[i,s],[t,s]].every(([g,h])=>r(g,h)))return!1;let o=1e-8,a=t+o,l=i-o,c=e+o,p=s-o;for(let g=0,h=n.length-1;g<n.length;h=g++){let[x,f]=n[h],[v,u]=n[g];if(Math.max(x,v)<=a||Math.min(x,v)>=l||Math.max(f,u)<=c||Math.min(f,u)>=p)continue;let d=0,A=1;for(let[b,S,L,m]of[[x,v,a,l],[f,u,c,p]]){let T=S-b;if(T===0){if(b<=L||b>=m){A=-1;break}}else{let D=(L-b)/T,H=(m-b)/T;d=Math.max(d,Math.min(D,H)),A=Math.min(A,Math.max(D,H))}}if(d<A)return!1}return!0}function ma(n,t,e=!1,i=null){if(n.shape===2||n.vertical)throw Error("Colour pictures must be flat.");let s=i||En(n,e),{m:r,n:o,u:a,v:l}=s,[c,p]=ir(n,s),g=new Uint8Array(r*o*3),h=t.rgb,x=new Float32Array((r+1)*(o+1));if(!h)throw Error("Choose a colour picture.");let f=Ks(n),{ox:v=0,oy:u=0,full:d=s}=s,A=(t.w-1)/d.m,b=(t.h-1)/d.n,S=Int32Array.from({length:r+1},(D,H)=>3*Math.round((H+v)*A)),L=Int32Array.from({length:o+1},(D,H)=>3*t.w*Math.round((d.n-H-u)*b));for(let D=0;D<=o;D++)for(let H=0;H<=r;H++){let y=L[D]+S[H],_=h[y],N=h[y+1],B=h[y+2],I=(.72*Math.max(_,N,B)+.28*(.2126*_+.7152*N+.0722*B))/255;x[D*(r+1)+H]=n.lo+(n.hi-n.lo)*(1-I)}let m=n.blend??.78;function T(D,H){D+=v,H+=u;let y=n.cluster?2:1,_=Math.imul(Math.floor(D/(c*y))+4099*Math.floor(H/(p*y))+57,73244475);return _=Math.imul(_^_>>>16,73244475),.5+((_>>>0)/4294967296-.5)*m}for(let D=0,H;D<o;D=H){H=D+2*p>o?o:D+p;let y=n.shape===1?(Math.max(Math.abs(D-o/2),Math.abs(H-o/2))*2/o)**2:0;for(let _=0,N;_<r;_=N){if(N=_+2*c>r?r:_+c,n.colourOutline&&!Vh(n.colourOutline,a*(_/r-.5),l*(D/o-.5),a*(N/r-.5),l*(H/o-.5))||n.shape===1&&(Math.max(Math.abs(_-r/2),Math.abs(N-r/2))*2/r)**2+y>1)continue;let B=0,I=0,E=0;for(let Y=D;Y<=H;Y++){let lt=Y===D||Y===H?.5:1;for(let ot=_;ot<=N;ot++){let X=ot===_||ot===N?lt*.5:lt,ct=L[Y]+S[ot];B+=h[ct]*X,I+=h[ct+1]*X,E+=h[ct+2]*X}}let w=1/((N-_)*(H-D));B*=w,I*=w,E*=w;let F=f(B,I,E,T(_,D)),O=F&7,k=F>>3&7,G=F>>6;for(let Y=D;Y<H;Y++)for(let lt=_;lt<N;lt++){let ot=(Y*r+lt)*3;g[ot]=O,g[ot+1]=k,g[ot+2]=G}}}return{m:r,n:o,u:a,v:l,z:x,doses:g}}function Gl(n,t,e,i,s){let r=Math.min(n.m,Math.max(0,n.m*t)),o=Math.min(n.n,Math.max(0,n.n*e)),a=Math.min(n.m-1,Math.floor(r)),l=Math.min(n.n-1,Math.floor(o)),c=(l*n.m+a)*3;i[s]=n.doses[c],i[s+1]=n.doses[c+1],i[s+2]=n.doses[c+2];let p=l*(n.m+1)+a,g=r-a,h=o-l,x=n.m+1,f=n.z;return(f[p]*(1-g)+f[p+1]*g)*(1-h)+(f[p+x]*(1-g)+f[p+x+1]*g)*h}function Hh(n,t){let e=n.w/2,i=n.h/2,s=n.band,r=[],o=[];for(let l of[t,t+n.edge])for(let c of[0,s])r.push(-e+c,-i+c,l,e-c,-i+c,l,e-c,i-c,l,-e+c,i-c,l);function a(l,c,p,g){o.push(l,c,p,p,g,l)}for(let l=0;l<4;l++){let c=(l+1)%4;a(l,c,c+8,l+8),a(l+4,l+12,c+12,c+4),a(l,l+4,c+4,c),a(l+8,c+8,c+12,l+12)}return{name:"White margin",idx:0,v:Float32Array.from(r),t:Uint32Array.from(o)}}function Hl(n,t,e,i){let{m:s,n:r,u:o,v:a,doses:l}=n,c=t.compact?zl(n,e,...ir(t,n)):[],p=t.shape===1;if(!t.compact){let v=new Map;for(let u=0;u<r;u++){let d=new Map,A=-1,b=-1;for(let S=0;S<=s;S++){let L=(S+u*s)*3,m=0;if(S<s&&l[L+e]&&(!p||((Math.abs(S+.5-s/2)+.5)*2/s)**2+((Math.abs(u+.5-r/2)+.5)*2/r)**2<=1)&&(m=8*((e?l[L]:0)+(e>1?l[L+1]:0))+l[L+e]),b!==m){if(A>=0&&b>0){let T=(A*(s+1)+S)*64+b,D=v.get(T);D!==void 0?c[D+3]=u+1:(D=c.length,c.push(A,S,u,u+1,b)),d.set(T,D)}b=m,A=S}}v=d}}let g=c.length/5;if(!g)return null;let h=new Float32Array(g*24),x=new Uint32Array(g*36),f=[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7];for(let v=0;v<g;v++){let u=v*5,d=o*(c[u]/s-.5),A=o*(c[u+1]/s-.5),b=a*(c[u+2]/r-.5),S=a*(c[u+3]/r-.5),L=c[u+4],m=i+.2+(L>>3)*.1,T=m+L%8*.1;h.set([d,b,m,A,b,m,A,S,m,d,S,m,d,b,T,A,b,T,A,S,T,d,S,T],24*v);for(let D=0;D<36;D++)x[v*36+D]=8*v+f[D]}return{name:["Cyan","Magenta","Yellow"][e],idx:e+1,v:h,t:x}}function Wl(n,t,e,i){let s=[{idx:0,name:"White relief",v:e.v,t:e.t}];n.shape||s.push(Hh(n,i));for(let r=0;r<3;r++)if(n.lazy){let o=r;for(;o<t.doses.length&&!t.doses[o];)o+=3;o<t.doses.length&&s.push({idx:r+1,make:()=>Hl(t,n,r,i)})}else{let o=Hl(t,n,r,i);o&&s.push(o)}return s}function xn(n,t=!1){if(n.colour&&!t){let p=En(n);return{m:p.m,n:p.n,step:p.u/p.m,limited:!1}}let e=ve(n),i=e.lightWidth,s=e.lightHeight,r=t?355e3:1/0,o=Math.max(.06,n.pitch),a=Math.max(o,Math.sqrt(i*s*(e.circle?.8:1)/r)),l=Math.max(16,Math.floor(i/a)),c=Math.max(16,Math.floor(s/a));return e.tube&&(l=Math.max(16,Math.floor(l/4)*4)),e.circle&&(l=c=2*Math.floor(l/2)),{m:l,n:c,step:i/l,limited:a>o+5e-6}}function ga(n,t,e=!1,i=!0){let{h:s,w:r,R:o,ri:a,D:l,zi:c,circle:p,tube:g}=ve(n),{m:h,n:x}=xn(n,e),f,v,u=0,d=0,A=!!n.colour;if(A&&!e){let B=ma(n,t),I=nr(n,B,l,p||!i),E=i?Wl(n,B,I,l):[{idx:3,...I}];return{name:"Lithophane",idx:i?0:3,zone:"picture",orient:"z",mono:I,pieces:E}}let b=A?new Uint8Array((h+1)*(x+1)*3):null,S=(B,I)=>Math.max(0,Math.min(t.w-1,Math.round(B*(t.w-1))))+t.w*Math.max(0,Math.min(t.h-1,Math.round((1-I)*(t.h-1)))),L=A?ma(n,t,!0):null;if(A&&(n.shape===2||n.vertical))throw Error("Colour is available for flat prints only.");function m(B,I,E){if(E<=n.band+1e-4)return n.edge;if(A)return Gl(L,(B-.5)*r/L.u+.5,(I-.5)*s/L.v+.5,b,u);let w=t.p[S(B,I)]/255,F=n.lo+(1-w)*(n.hi-n.lo);return n.edge+(F-n.edge)*Math.min(1,(E-n.band)/(g?.85:Math.max(.115,n.pitch)))}if(!A&&!e&&(n.compact||h*x>36e5)){let B=Vl(n,ve(n),h,x,m);return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:B,pieces:[{idx:3,...B}]}}let T=(B,I,E)=>(f[u++]=B,f[u++]=I,f[u++]=E,u/3-1),D=(B,I,E)=>{v[d++]=B,v[d++]=I,v[d++]=E},H=(B,I,E,w)=>{D(B,E,w),D(B,w,I)},y=[];if(p){let B=Math.ceil(h/2),I=Array.from({length:B},(k,G)=>4*Math.ceil(gn*(G+1)*.5)),E=I.reduce((k,G)=>k+G,0),w=I[B-1];f=new Float32Array(3*(2+E+w)),v=new Uint32Array(3*(2*E+2*w)),T(0,0,l+m(.5,.5,o));let F=0,O=0;for(let k=0;k<B;k++){let G=u/3,Y=o*(k+1)/B,lt=I[k];for(let ot=0;ot<lt;ot++){let X=2*gn*ot/lt,ct=Y*Math.cos(X),_t=Y*Math.sin(X);T(ct,_t,l+m(ct/r+.5,_t/r+.5,o-Y))}if(k){let ot=0,X=0;for(;ot<O||X<lt;)(X+1)*O<=(ot+1)*lt?(D(F+ot%O,G+X%lt,G+(X+1)%lt),X++):(D(F+ot%O,G+X%lt,F+(ot+1)%O),ot++)}else for(let ot=0;ot<lt;ot++)D(0,G+ot,G+(ot+1)%lt);O=lt,F=G}for(let k=0;k<w;k++)y.push(F+k)}else{let B=g?new Float64Array(h):null,I=g?h:h+1,E=2*(h+x),w=I*(x+1)+(g?2*h:E+1);f=new Float32Array(w*3),v=new Uint32Array(3*(2*h*x+(g?6*h:3*E)));for(let F=0;F<=x;F++)for(let O=0;O<I;O++){let k=O/h,G=F/x;if(g){let Y=m(k,G,s*Math.min(G,1-G)),lt=Math.max(0,s*(1-G)-n.band),ot=F?Math.min(B[O]+.92*s/x,Math.max(Y,n.edge-.92*lt)):n.edge;B[O]=ot;let X=2*gn*(k-.5),ct=a+ot;T(ct*Math.sin(X),-ct*Math.cos(X),c+G*s)}else T((k-.5)*r,(G-.5)*s,l+m(k,G,Math.min(r*Math.min(k,1-k),s*Math.min(G,1-G))));if(F<x&&O<h){let Y=F*I+O,lt=F*I+(O+1)%I;D(Y,lt,Y+I),D(lt,lt+I,Y+I)}}if(g){let F=u/3;for(let O=0;O<2;O++)for(let k=0;k<h;k++){let G=2*gn*(k/h-.5);T(a*Math.sin(G),-a*Math.cos(G),c+O*s)}for(let O=0;O<h;O++){let k=(O+1)%h,G=F+O,Y=F+k;H(O,k,G,Y),H(x*h+k,x*h+O,Y+h,G+h),D(G,G+h,Y),D(Y,G+h,Y+h)}}else{for(let F=0;F<h;F++)y.push(F);for(let F=0;F<x;F++)y.push(F*I+h);for(let F=h;F>0;F--)y.push(x*I+F);for(let F=x;F>0;F--)y.push(F*I)}}if(!g){let B=u/3;for(let E of y)T(f[3*E],f[3*E+1],l);let I=T(0,0,l);for(let E=0;E<y.length;E++){let w=(E+1)%y.length;H(y[E],y[w],B+E,B+w),D(I,B+w,B+E)}}if(u!==f.length||d!==v.length)throw Error("Incorrect relief topology");return{name:"Lithophane",idx:3,zone:"picture",orient:"z",mono:{v:f,t:v,ink:b},pieces:[{idx:3,v:f,t:v}]}}function _a(n){let t=xn(n),e=t.m*t.n,i=n.nozzle===.2?n.colour?.1:.12:.2,s=xn({...n,pitch:i}),r=e*(n.shape===1?Math.PI/4:1)*2,o=e/(s.m*s.n),a=Math.ceil((e*(n.colour?115:80)+48e6)/1e6),l=e>35e5||o>2||n.pitch===.06;return{n:e,heavy:l,mem:a,ratio:o,optimum:i,mb:r*50/1e6,level:e>13e6?"Very large export":l?"Slow slicing likely":"Standard export"}}function sr(n){return"\uFEFF"+[["Group","Quantity","Part","Specification"],...ws(n)].map(t=>t.map(e=>'"'+String(e).replaceAll('"','""')+'"').join(",")).join(`\r
`)+`\r
`}var Oi="Unplug before assembly. Trim tape only at approved marks. Keep the plug and controller outside. Never power a wound reel or overlapping tape. Verify bend limits, the 5 V supply and temperature with the actual light.",di=n=>n?"5 V USB wrap tape \xB7 inline dimmer":"5 V USB side-bending strip \xB7 inline dimmer";function ws(n){let t=ve(n);return t.tea?[["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",1,t.tube?"LED tea-light base":"LED tea-light stand",n.frame?"Open M3 frame seat":"Frameless \xB7 "+(t.tube?"ring seat":"9 mm slot")],...n.frame?[["Printed",1,"Open M3 frame","Open back; no cable cover"],["Printed",1,t.tube?"M3 retaining ring":"M3 retaining frame","Remove to change the picture"],["Hardware",t.tube?3:4,"M3 screws","Choose length to suit the retaining part and insert; test before assembly"],["Hardware",t.tube?3:4,"M3 heat-set inserts","4 mm bore, 5.6 mm deep; check actual insert fit"]]:[],["Lighting",t.tea.count,"Flameless LED tea light","\xD8"+n.teaD+" mm body \xB7 measure before printing \xB7 never an open flame"]]:[["Printed",1,"USB cable cover","7.2 \xD7 6.5 mm bottom exit"],["Printed",1,t.tube?"Light tower":"Light well",t.route.name],["Printed",1,t.tube?"Opal sleeve":"Opal plate","Translucent white"],["Printed",1,t.tube?"Top cap":"Snap bezel",Ye[n.style]],["Printed",1,"Lithophane",n.colour?"CMY + white, flat":t.tube?"Upright sleeve":n.vertical?"Upright":"Flat"],["Printed",!t.tube&&n.stand===1?2:1,"Stand pieces",(t.tube?nn:en)[n.stand]],...n.fastener?[["Hardware",5,"M3 \xD7 10 mm round head screws","Check head in 6.5 mm recess"],["Hardware",5,"M3 heat-set inserts","4 mm printed bore, 5.6 mm deep. Check insert spec."]]:[["Printed feature",t.latches.length,"Rear snap tabs","Integral to cover, with side release windows"]],...n.kit?[]:[["Mounting",t.route.clips.length,globalThis.Wind.mountNames[n.mounts],n.mounts?n.clipStep+" mm target spacing, "+n.clipLift+" mm headroom, "+n.grip+" mm grip per edge":"Use the strip adhesive on a clean plate"]],...t.route.joins?.length?[["Lighting",t.route.runs.length,"Numbered cuts",globalThis.Wind.details(t.route)],["Hardware",t.route.joins.length,"Two-wire links",n.wireD+" mm insulated diameter per wire"],...n.join?[["Hardware",t.route.joins.length*2,"Compatible connector ends",[n.plugW,n.plugL,n.plugH].join(" \xD7 ")+" mm, verify fit"]]:[]]:[],...!n.kit&&!t.tube&&(n.mounts===2||t.route.joins?.length&&n.wireHold===2)?[["Printed",(n.mounts===2?t.route.clips.length:0)+(n.wireHold===2?t.route.joins.length:0),"Lock caps","Print flat side down"]]:[],...n.kit?[["Lighting",1,t.route.name,"Verify actual dimensions \xB7 https://www.amazon.de/dp/B0FKBWM7K1"]]:[["Lighting",1,di(t.tube),globalThis.Wind.label(t.route)+" \xB7 "+t.tape+" \xD7 "+t.thick+" mm \xB7 verify "+n.cut+" mm cut pitch."],...globalThis.Wind.supplies(t.tube).map(([e,i,s])=>["Reference","",i,s+" "+e])],["Lighting",1,"5 V USB supply","Match the rating of your light."]]}function xa(n){return n.kit===2||n.stand!==0?"":n.shape===1||n.shape===0&&n.style===5&&n.grain===2?"tree(auto)":n.shape===2&&n.style===5&&n.grain>0?"normal(auto)":""}function ya(n){return n.shape===2&&!n.kit&&!!n.mounts&&!n.calibration}function Ts(n){let t=ve(n),e=xn(n),i=new Map;if(n.colour){let s=En(n);e.m=s.m,e.n=s.n,e.step=s.u/s.m}return t.tea?`LUMA    /    ${Ve[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
Light     ${t.route.name} | \xD8${n.teaD} body | ${t.tube?"lights inside the ring":n.teaGap+" behind the picture"}

1    Print
${n.frame?"Open-frame design with four printed parts: picture, open M3 frame, retaining "+(t.tube?"ring":"frame")+", and tea-light "+(t.tube?"base":"stand")+".":"Frameless design with two printed parts, the picture and the "+(t.tube?"base":"stand")+"."} Print the ${t.tube?"base":"stand"} flat with the seat facing up. Inspect sliced layers and bed size before printing.

2    Assemble
${n.frame?"Fit "+(t.tube?3:4)+" M3 heat-set inserts in the 4 mm bores (5.6 mm deep). Check your actual inserts. Seat the picture in the open frame and secure the retaining "+(t.tube?"ring":"frame")+" with matching M3 screws. Check length and engagement; do not clamp or distort the picture. Lower the frame into its stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the 9 mm slot with the relief facing the display side."} Seat each light in its 4 mm recess. Test that the picture stands firmly.

3    Safety
${_n}
`:n.calibration?"Print all fit samples. Test any strip clips with the actual light and adhesive. Check the 7.2 \xD7 6.5 mm notch, the open stand channel, snap fit and the selected rear fasteners. Test your own cable without squeezing it.":`LUMA    /    ${Ve[n.shape].toUpperCase()}    /    BUILD NOTES
All dimensions are in mm. Prototype design. Test the fit samples first.

Picture   ${t.round?"\xD8":""}${t.w}${t.circle?"":" \xD7 "+t.h} | ${n.lo}\u2013${n.hi} relief | ${n.edge} edge | ${n.band} border
${n.colour?"CMY grid":"Sampling"}  ${e.m} \xD7 ${e.n} intervals, approx. ${e.step.toFixed(3)} mm | nozzle selection ${n.nozzle} mm
Mesh      ${n.compact?"Compact, 0.010 mm threshold along sampled lines":"Original Studio 6 mesh"}${n.colour?n.cluster?" | clustered colour dither":" | standard colour dither":""}
${n.colour?"Colour    "+Nl(n)+`
White base 0\u20130.20 mm | CMY in layers 3\u20139 | white relief above 0.90 mm. Inspect sliced layers by filament under the intended lighting.
`:""}Housing   ${t.tube?"\xD8"+Ae(t.A*2)+" \xD7 "+Ae(t.zt+3.75):Ae(t.A*2)+" \xD7 "+Ae(t.B*2)+" \xD7 "+Ae(t.F)} without stand
Pattern   ${Ye[n.style]} | ${(t.tube?nn:en)[n.stand]} ${t.tube?"base":"stand"} | clearance ${n.fit} per side
Light     ${globalThis.Wind.label(t.route)}
${n.kit?"Check puck and cable fit.":t.tape+" mm strip, "+t.thick+" mm thick. Verify "+n.cut+" mm marks. "+Math.round(t.total/n.cut)+" intervals. "+Ae(n.length-t.total)+" mm unused. Bend limit "+n.bend+" mm."}

1    Print and dry-fit
STLs are single-material solids. The lamp 3MF keeps the frame colours on separate plates by part. In colour picture mode, export a separate CMY + white 3MF for the image to stay within four spools per project. A picture STL only retains the surface shape. ${ui(n).large?"LARGE DESIGN. One full-size 3MF per part in the ZIP. Some parts can exceed 256 mm. Select a printer with enough XY and Z travel, centre each object at 100% and check for errors. No panel splitting.":"The layout assumes 256 \xD7 256 mm plates."} ${n.x1&&n.nozzle===.2?"The selected profile requests X1 Carbon, a 0.2 mm nozzle and Bambu PLA Basic.":"The project requests X1 Carbon with the selected nozzle and Generic PLA."} Select your installed printer and filament presets in Bambu Studio. Confirm the nozzle, build plate, filament mapping and purge tower location. Slice the plate and check Preview by filament before printing. No print speeds or G-code are supplied. Wood, metal and marble use physical relief on the rim, exterior walls, rear and stand. Fit surfaces are protected. Their appearance depends on filament. Use a translucent neutral material for both image and diffuser.
${n.style>=3?(n.smoothBack?"The outside rear face is smooth for faster slicing. ":"If slicing is slow, enable Smooth rear face in Finish. ")+(n.shape===2&&n.smoothCap?"The outside cap face is smooth. ":"")+"The 3MF sets a 45\xB0 bridge angle on any textured rim, cap or cover face. For STL, set this angle on those parts in the slicer. ":""}${xa(n)?"The Simple stand requests "+(n.shape===2?"normal":"tree")+" supports in the 3MF. For STL, enable supports on this stand. ":""}${ya(n)?"The light tower requests normal supports under the clip pairs. Remove supports carefully and check each lip before installing the strip. ":""}Print the rear housing and lighting part open side up, the plain rim or cap face down and the stand on its feet. Check the stand for bridges and overhangs. Loop, Helix, Orrery and other open designs may need local supports. Keep supports clear of the seats and check stability before fitting the lamp. For textured parts including the back, review the first-layer lands and bridges or orient the textured face up with local support under the rim. Check the latch windows and lead guides. ${t.tube?"Print both sleeves upright. The model limits outward relief growth to 0.92 mm per mm of height, which can soften sharp tonal changes. Use a brim if needed. The image joins at the back.":n.colour?"Print the CMY + white picture flat. In the sliced filament preview, look for white up to 0.20 mm, pigment only between 0.20 and 0.90 mm, and white relief above 0.90 mm. Individual pigment layers depend on the picture. Use white in slot 1 and C, M, Y in slots 2, 3, 4. The colour zones are quantized at 0.10 mm. With a 0.2 nozzle inspect the 0.04 layer override above 1 mm in Bambu Studio.":n.vertical?"Print upright along the bed Y axis. "+(n.brace?"Four sacrificial side ribs are included. Keep aligned as one assembly. Remove ribs and any arc cradle after cooling and trim the contact points before fitting.":"Add slicer supports for the upright plate."):"Print flat with the relief up."} Check 100% infill on the picture. CMY + white is a simulated colour separation. Local photo conversion uses a 0.2 mm white foundation, up to seven 0.1 mm pigment steps and white relief. Keep all colour inserts assembled in the white relief. Check the actual sliced paths and use a test image to calibrate the colour dose. For upright monochrome use 0.12 mm layers. Inspect the sliced preview and test exposure with your filament. Deburr all mating surfaces and check snap flex before installing the strip.

2    Install the lighting
${n.fastener?"Check the five 4 mm insert bores and 5.6 mm depth before fitting. Test your inserts first.":"Try the rear latch and release-window samples. The printed tabs flex inward during assembly. Check the latch for damage after release."}
${n.kit?"Seat the puck with the lead aligned to the bottom.":globalThis.Wind.note+(t.tube?" Feed the free tip through the base. Wind from the USB end at the foot upwards.":" "+globalThis.Wind.fitting(n,t.route)+" "+globalThis.Wind.caution)}

3    Route the USB cable
${n.kit?"\xD860 \xD7 8 mm USB disc \xB7 https://www.amazon.de/dp/B0FKBWM7K1":di(t.tube)+" \xB7 "+globalThis.Wind.supplies(t.tube).map(([s,r])=>r+" "+s).join(`
`)}
${Oi}
Seat the lead in the bottom notch of the 8.5 mm cover. ${n.fastener?"Check slack and close with five M3 \xD7 10 round head screws. Verify engagement and clearance before tightening.":"Align the edges. Press gradually until all "+t.latches.length+" tabs engage. Release by pushing the tongues inward through the side windows, one at a time."}

4    Fit the picture
${n.kit&&t.tube?"Slide the opal sleeve and picture into their bottom seats. Set the lift-off cap on both sleeves. Check stability before use.":t.tube?"Slide the opal sleeve into the inner channel and the picture into the outer channel with the relief outside. Align the cap with the four tower windows and engage evenly. The sleeve hides these catches. Check that the cap can pull free during a dry fit before installing the sleeves.":"Engage the opal plate under the four small tabs. Lay the picture in the locating rim with the relief facing the display side. Bring the lighting well down onto the face-down rim, align the hooks and press evenly. To change the picture, lift the lamp from the base and release each hook through its side window."}
Lower into the stand, routing the cable back through the centred groove. Keep the cable off the bearing faces. The groove guides the cable and provides no pull protection.


`}function Xl(n,t,e,i,s){let r=Ks(n)(t,e,i,.5),o=r&7,a=r>>3&7,l=r>>6;return[280*s*Math.exp(-.3*o-.052*a-.028*l),269*s*Math.exp(-.045*o-.55*a-.045*l),252*s*Math.exp(-.035*o-.053*a-1.045*l)]}function As(n){let t=ve(n);return t.tea?[["Measure the light",4,"Measure the body diameter of your flameless LED tea light and enter it under Lighting."],["Print the picture",8,"Keep the edges clean. Inspect your sliced picture and check bed size before printing."],["Print the stand",9,t.tube?"Print the base flat with the ring seat facing up.":"Print the stand flat with the slot facing up."],["Check the slot",9,n.frame?"The open frame should slide into the matching stand without force.":t.tube?"The sleeve should slide into the ring seat without force.":"The picture should slide into the 9 mm slot without force and stand upright."],["Place the lights",4,t.route.name+". Seat each light in its 4 mm recess."],["Fit the picture",0,n.frame?"Fit the M3 inserts, seat the picture and screw on the retaining part. Check screw length and engagement. Place the open frame in its matching stand.":t.tube?"Lower the sleeve into the ring seat with the relief outside.":"Lower the picture into the slot with the relief facing the display side."],["Check stability",0,"Test that the picture stands firmly. Keep it away from edges and out of reach of children and pets."],["Flameless only",4,_n],["Check the glow",0,"Expect a soft glow that is brighter near the base. Test with your actual lights in a dim room."],["Check the assembled lamp",0,"Recheck stability whenever you change the lights or the picture."]]:[["Measure the light",4,n.kit?"Verify the \xD860 \xD7 8 mm puck and lead.":"Confirm the strip, marked interval, cut permission and bend radius."],["Test the fit",5,"Check any strip clips with the actual light. Try the cable notch and stand groove. Check both mating fastener samples."],["Print the parts",8,"Keep mating faces clean. Inspect your sliced picture and check bed size before printing."],n.fastener?["Fit five inserts",2,"Check the insert sample first. Install from the rear of the lighting part."]:["Try the rear latches",2,"Fit the rear latch test to its window sample. Press the tongue through the side opening to release. Check for cracking."],["Prepare the light",4,globalThis.Wind.label(t.route)+(n.kit?"":t.route.joins?.length?" \xB7 "+globalThis.Wind.details(t.route):" \xB7 Unplug the reel. Trim at one approved mark, keeping the USB end.")],["Mount the light",4,n.kit?"Seat the puck with the cable at the bottom. Check adhesive and fit.":t.tube?"Feed the free end up through the base slot. Wind from the powered end at the base to the free end at the top.":globalThis.Wind.fitting(n,t.route)],["Route the lead",3,"Lay the cord in the open lower notch. Align the stand groove and leave slack."],["Close the cover",5,n.fastener?"Use five M3 \xD7 10 screws. Check engagement. Keep the plug and any inline control outside.":"Align the cable opening. Press the edges in sequence and verify all "+t.latches.length+" tabs click into their windows. To open, press the tabs inwards one at a time."],["Fit the picture",6,t.tube?"Fit both sleeves and seat the top cap.":"Seat the diffuser, align the image and snap on the rim."],["Check the assembled lamp",0,"Check stability and cable slack before connecting a suitable 5 V USB supply. Test brightness and heat."]]}var Es=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function va(n,t,e){let i=ve(n),s=i.route,r=Math.max(34,s.outer||0,s.tower?0:i.B,s.tower?0:i.A)+10;return`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Luma \xB7 ${Ve[n.shape]} build guide</title>
 <style>body{font:16px/1.6 system-ui;color:#183636;max-width:760px;margin:6vw auto;padding:0 20px}a{color:#057569}h2{border-top:1px solid #becdc7;padding-top:22px;margin-top:32px}tr:nth-child(odd),aside{background:#edf5f2}td,aside{padding:12px}pre{white-space:pre-wrap;font:inherit}svg{max-width:100%}li{margin:8px 0}tr,li{break-inside:avoid}</style>
 <h1>Luma Studio \xB7 ${Ve[n.shape]}</h1>${i.tea?"<p>"+_n+"</p><aside>"+s.name+" \xB7 \xD8"+n.teaD+" mm \xB7 "+(i.tube?"lights inside the ring":n.teaGap+" mm behind the picture")+"</aside><!--":""}<a href="${n.kit?"https://www.amazon.de/dp/B0FKBWM7K1":globalThis.Wind.supplies(i.tube)[0][0]}">${n.kit?s.name:di(i.tube)} \u2197</a><p>${Oi}</p>
 <aside>${globalThis.Wind.label(s)} \xB7 8.5 mm rear cover \xB7 bottom cable groove</aside>
 <h2>${n.kit?"Puck and cable":i.tube?"Tower wrap":"Strip path"}</h2>
 ${s.runs?.length?'<svg width="340" viewBox="'+[-r,-r,2*r,2*r].join(" ")+'">'+globalThis.Wind.diagram(s,i.tape)+'<path d="M0 '+-s.lead.at(-1)[1]+"V"+i.B+'" stroke="#148881" stroke-width="3"/></svg>':`<svg width="340" viewBox="${-r} ${-r} ${2*r} ${2*r}">${n.kit?'<circle r="30" fill="#dfa154"/>':'<polyline stroke="#d69634" stroke-width="'+(i.tube?2.4:i.tape)+'" fill="none" points="'+s.points.map(([o,a,l])=>o.toFixed(2)+","+(i.tube?r*.8-l*1.6*r/s.rise+.11*a:-a).toFixed(2)).join(" ")+'"/>'}${(i.tube?[]:s.clips||[]).map(([o,a,l])=>`<g fill="#295656" transform="translate(${o} ${-a}) rotate(${-l*180/Math.PI})"><rect x="${i.tape/2-n.grip}" y="-1.6" width="${1.73+n.grip}" height="3.2"/><rect x="${-i.tape/2-1.73}" y="-1.6" width="${1.73+n.grip}" height="3.2"/></g>`).join("")}<path d="M0 ${n.kit?30:i.tube?.8*r:s.outer}V${r}" stroke="#148881" stroke-width="3"/></svg>`}
 ${i.tea?"-->":""}<h2>Assembly checklist</h2><ol>${As(n).map(([o,,a],l)=>`<li><label><input type="checkbox" ${e[l]?"checked":""}> <b>${Es(o)}</b> \xB7 ${Es(a)}</label></li>`).join("")}</ol>
 <h2>Parts</h2><table>${ws(n).map(([,o,a,l])=>`<tr><td>${o?o+" \xD7":""} ${Es(a)}</td><td>${Es(l)}</td></tr>`).join("")}</table>
 <h2>Print and assembly details</h2><pre>${Es(t)}</pre></html>`}var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gh=0,ql=1,Wh=2;var qc=1,Xh=2,Ln=3,ei=0,Ie=1,Dn=2,Qn=0,ts=1,Yl=2,Zl=3,jl=4,qh=5,vi=100,Yh=101,Zh=102,jh=103,$h=104,Kh=200,Jh=201,Qh=202,tu=203,Ja=204,Qa=205,eu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,to=0,eo=1,no=2,ss=3,io=4,so=5,ro=6,ao=7,Yc=0,hu=1,uu=2,ti=0,du=1,fu=2,pu=3,mu=4,gu=5,_u=6,xu=7;var Zc=300,rs=301,as=302,oo=303,lo=304,ta=306,co=1e3,Si=1001,ho=1002,$e=1003,yu=1004;var rr=1005;var ln=1006,ba=1007;var wi=1008;var On=1009,jc=1010,$c=1011,ks=1012,fl=1013,Ti=1014,Un=1015,Xs=1016,pl=1017,ml=1018,os=1020,Kc=35902,Jc=1021,Qc=1022,cn=1023,th=1024,eh=1025,es=1026,ls=1027,nh=1028,gl=1029,ih=1030,_l=1031;var xl=1033,Ar=33776,Cr=33777,Rr=33778,Pr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,xo=37496,yo=37808,vo=37809,bo=37810,Mo=37811,So=37812,wo=37813,To=37814,Eo=37815,Ao=37816,Co=37817,Ro=37818,Po=37819,Io=37820,Lo=37821,Ir=36492,Do=36494,Uo=36495,sh=36283,No=36284,Fo=36285,Oo=36286;var Dr=2300,ko=2301,Ma=2302,$l=2400,Kl=2401,Jl=2402;var vu=3200,bu=3201;var rh=0,Mu=1,vn="",je="srgb",si="srgb-linear",yl="display-p3",ea="display-p3-linear",Ur="linear",me="srgb",Nr="rec709",Fr="p3";var ki=7680;var Ql=519,Su=512,wu=513,Tu=514,ah=515,Eu=516,Au=517,Cu=518,Ru=519,tc=35044;var ec="300 es",Nn=2e3,Or=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nc=1234567,Ns=Math.PI/180,Bs=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function vl(n,t){return(n%t+t)%t}function Pu(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Iu(n,t,e){return n!==t?(e-n)/(t-n):0}function Fs(n,t,e){return(1-e)*n+e*t}function Lu(n,t,e,i){return Fs(n,t,1-Math.exp(-e*i))}function Du(n,t=1){return t-Math.abs(vl(n,t*2)-t)}function Uu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Nu(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fu(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ou(n,t){return n+Math.random()*(t-n)}function ku(n){return n*(.5-Math.random())}function Bu(n){n!==void 0&&(nc=n);let t=nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zu(n){return n*Ns}function Vu(n){return n*Bs}function Hu(n){return(n&n-1)===0&&n!==0}function Gu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xu(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),p=o((t+i)/2),g=r((t-i)/2),h=o((t-i)/2),x=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*p,l*g,l*h,a*c);break;case"YZY":n.set(l*h,a*p,l*g,a*c);break;case"ZXZ":n.set(l*g,l*h,a*p,a*c);break;case"XZX":n.set(a*p,l*f,l*x,a*c);break;case"YXY":n.set(l*x,a*p,l*f,a*c);break;case"ZYZ":n.set(l*f,l*x,a*p,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var oh={DEG2RAD:Ns,RAD2DEG:Bs,generateUUID:ms,clamp:Pe,euclideanModulo:vl,mapLinear:Pu,inverseLerp:Iu,lerp:Fs,damp:Lu,pingpong:Du,smoothstep:Uu,smootherstep:Nu,randInt:Fu,randFloat:Ou,randFloatSpread:ku,seededRandom:Bu,degToRad:zu,radToDeg:Vu,isPowerOfTwo:Hu,ceilPowerOfTwo:Gu,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:Xu,normalize:Ne,denormalize:Ji},Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=a,p[3]=e,p[4]=r,p[5]=l,p[6]=i,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],p=i[4],g=i[7],h=i[2],x=i[5],f=i[8],v=s[0],u=s[3],d=s[6],A=s[1],b=s[4],S=s[7],L=s[2],m=s[5],T=s[8];return r[0]=o*v+a*A+l*L,r[3]=o*u+a*b+l*m,r[6]=o*d+a*S+l*T,r[1]=c*v+p*A+g*L,r[4]=c*u+p*b+g*m,r[7]=c*d+p*S+g*T,r[2]=h*v+x*A+f*L,r[5]=h*u+x*b+f*m,r[8]=h*d+x*S+f*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8];return e*o*p-e*a*c-i*r*p+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],g=p*o-a*c,h=a*l-p*r,x=c*r-o*l,f=e*g+i*h+s*x;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=g*v,t[1]=(s*c-p*i)*v,t[2]=(a*i-s*o)*v,t[3]=h*v,t[4]=(p*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=x*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new ne;function lh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qu(){let n=kr("canvas");return n.style.display="block",n}var ic={};function Lr(n){n in ic||(ic[n]=!0,console.warn(n))}function Yu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Zu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ju(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var sc=new ne().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rc=new ne().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Cs={[si]:{transfer:Ur,primaries:Nr,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[je]:{transfer:me,primaries:Nr,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ea]:{transfer:Ur,primaries:Fr,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(rc),fromReference:n=>n.applyMatrix3(sc)},[yl]:{transfer:me,primaries:Fr,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(rc),fromReference:n=>n.applyMatrix3(sc).convertLinearToSRGB()}},$u=new Set([si,ea]),le={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!$u.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Cs[t].toReference,s=Cs[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Cs[n].primaries},getTransfer:function(n){return n===vn?Ur:Cs[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Cs[t].luminanceCoefficients)}};function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bi,Bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=kr("canvas")),Bi.width=t.width,Bi.height=t.height;let i=Bi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ns(e[i]/255)*255):e[i]=ns(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ku=0,Br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ju=0,Xe=class n extends kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Si,s=Si,r=ln,o=wi,a=cn,l=On,c=n.DEFAULT_ANISOTROPY,p=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ms(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case co:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case co:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=Zc;Xe.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],p=l[4],g=l[8],h=l[1],x=l[5],f=l[9],v=l[2],u=l[6],d=l[10];if(Math.abs(p-h)<.01&&Math.abs(g-v)<.01&&Math.abs(f-u)<.01){if(Math.abs(p+h)<.1&&Math.abs(g+v)<.1&&Math.abs(f+u)<.1&&Math.abs(c+x+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(x+1)/2,L=(d+1)/2,m=(p+h)/4,T=(g+v)/4,D=(f+u)/4;return b>S&&b>L?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=m/i,r=T/i):S>L?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=m/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=T/r,s=D/r),this.set(i,s,r,e),this}let A=Math.sqrt((u-f)*(u-f)+(g-v)*(g-v)+(h-p)*(h-p));return Math.abs(A)<.001&&(A=1),this.x=(u-f)/A,this.y=(g-v)/A,this.z=(h-p)/A,this.w=Math.acos((c+x+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends kn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Xe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Br(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends zo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zr=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],p=i[s+2],g=i[s+3],h=r[o+0],x=r[o+1],f=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=p,t[e+3]=g;return}if(a===1){t[e+0]=h,t[e+1]=x,t[e+2]=f,t[e+3]=v;return}if(g!==v||l!==h||c!==x||p!==f){let u=1-a,d=l*h+c*x+p*f+g*v,A=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let L=Math.sqrt(b),m=Math.atan2(L,d*A);u=Math.sin(u*m)/L,a=Math.sin(a*m)/L}let S=a*A;if(l=l*u+h*S,c=c*u+x*S,p=p*u+f*S,g=g*u+v*S,u===1-a){let L=1/Math.sqrt(l*l+c*c+p*p+g*g);l*=L,c*=L,p*=L,g*=L}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],p=i[s+3],g=r[o],h=r[o+1],x=r[o+2],f=r[o+3];return t[e]=a*f+p*g+l*x-c*h,t[e+1]=l*f+p*h+c*g-a*x,t[e+2]=c*f+p*x+a*h-l*g,t[e+3]=p*f-a*g-l*h-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),p=a(s/2),g=a(r/2),h=l(i/2),x=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=h*p*g+c*x*f,this._y=c*x*g-h*p*f,this._z=c*p*f+h*x*g,this._w=c*p*g-h*x*f;break;case"YXZ":this._x=h*p*g+c*x*f,this._y=c*x*g-h*p*f,this._z=c*p*f-h*x*g,this._w=c*p*g+h*x*f;break;case"ZXY":this._x=h*p*g-c*x*f,this._y=c*x*g+h*p*f,this._z=c*p*f+h*x*g,this._w=c*p*g-h*x*f;break;case"ZYX":this._x=h*p*g-c*x*f,this._y=c*x*g+h*p*f,this._z=c*p*f-h*x*g,this._w=c*p*g+h*x*f;break;case"YZX":this._x=h*p*g+c*x*f,this._y=c*x*g+h*p*f,this._z=c*p*f-h*x*g,this._w=c*p*g-h*x*f;break;case"XZY":this._x=h*p*g-c*x*f,this._y=c*x*g-h*p*f,this._z=c*p*f+h*x*g,this._w=c*p*g+h*x*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],p=e[6],g=e[10],h=i+a+g;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(p-l)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(i>a&&i>g){let x=2*Math.sqrt(1+i-a-g);this._w=(p-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(a>g){let x=2*Math.sqrt(1+a-i-g);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+p)/x}else{let x=2*Math.sqrt(1+g-i-a);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(l+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,p=e._w;return this._x=i*p+o*a+s*c-r*l,this._y=s*p+o*l+r*a-i*c,this._z=r*p+o*c+i*l-s*a,this._w=o*p-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let x=1-e;return this._w=x*o+e*this._w,this._x=x*i+e*this._x,this._y=x*s+e*this._y,this._z=x*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),p=Math.atan2(c,a),g=Math.sin((1-e)*p)/c,h=Math.sin(e*p)/c;return this._w=o*g+this._w*h,this._x=i*g+this._x*h,this._y=s*g+this._y*h,this._z=r*g+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ac.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),p=2*(a*e-r*s),g=2*(r*i-o*e);return this.x=e+l*c+o*g-a*p,this.y=i+l*p+a*c-r*g,this.z=s+l*g+r*p-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ea.copy(this).projectOnVector(t),this.sub(Ea)}reflect(t){return this.sub(Ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ea=new K,ac=new hn,zn=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(r,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ar.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ar.copy(i.boundingBox)),ar.applyMatrix4(t.matrixWorld),this.union(ar)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),or.subVectors(this.max,Rs),zi.subVectors(t.a,Rs),Vi.subVectors(t.b,Rs),Hi.subVectors(t.c,Rs),qn.subVectors(Vi,zi),Yn.subVectors(Hi,Vi),fi.subVectors(zi,Hi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-fi.z,fi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,fi.z,0,-fi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-fi.y,fi.x,0];return!Aa(e,zi,Vi,Hi,or)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,zi,Vi,Hi,or))?!1:(lr.crossVectors(qn,Yn),e=[lr.x,lr.y,lr.z],Aa(e,zi,Vi,Hi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},An=[new K,new K,new K,new K,new K,new K,new K,new K],sn=new K,ar=new zn,zi=new K,Vi=new K,Hi=new K,qn=new K,Yn=new K,fi=new K,Rs=new K,or=new K,lr=new K,pi=new K;function Aa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pi.fromArray(n,r);let a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),p=i.dot(pi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>a)return!1}return!0}var Qu=new zn,Ps=new K,Ca=new K,zs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ps,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Ca)),this.expandByPoint(Ps.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new K,Ra=new K,cr=new K,Zn=new K,Pa=new K,hr=new K,Ia=new K,Vs=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ra.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(Ra);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cr),a=Zn.dot(this.direction),l=-Zn.dot(cr),c=Zn.lengthSq(),p=Math.abs(1-o*o),g,h,x,f;if(p>0)if(g=o*l-a,h=o*a-l,f=r*p,g>=0)if(h>=-f)if(h<=f){let v=1/p;g*=v,h*=v,x=g*(g+o*h+2*a)+h*(o*g+h+2*l)+c}else h=r,g=Math.max(0,-(o*h+a)),x=-g*g+h*(h+2*l)+c;else h=-r,g=Math.max(0,-(o*h+a)),x=-g*g+h*(h+2*l)+c;else h<=-f?(g=Math.max(0,-(-o*r+a)),h=g>0?-r:Math.min(Math.max(-r,-l),r),x=-g*g+h*(h+2*l)+c):h<=f?(g=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(g=Math.max(0,-(o*r+a)),h=g>0?r:Math.min(Math.max(-r,-l),r),x=-g*g+h*(h+2*l)+c);else h=o>0?-r:r,g=Math.max(0,-(o*h+a)),x=-g*g+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Ra).addScaledVector(cr,h),x}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),p>=0?(r=(t.min.y-h.y)*p,o=(t.max.y-h.y)*p):(r=(t.max.y-h.y)*p,o=(t.min.y-h.y)*p),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(t.min.z-h.z)*g,l=(t.max.z-h.z)*g):(a=(t.max.z-h.z)*g,l=(t.min.z-h.z)*g),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,i,s,r){Pa.subVectors(e,t),hr.subVectors(i,t),Ia.crossVectors(Pa,hr);let o=this.direction.dot(Ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,t);let l=a*this.direction.dot(hr.crossVectors(Zn,hr));if(l<0)return null;let c=a*this.direction.dot(Pa.cross(Zn));if(c<0||l+c>o)return null;let p=-a*Zn.dot(Ia);return p<0?null:this.at(p/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,o,a,l,c,p,g,h,x,f,v,u){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,p,g,h,x,f,v,u)}set(t,e,i,s,r,o,a,l,c,p,g,h,x,f,v,u){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=p,d[10]=g,d[14]=h,d[3]=x,d[7]=f,d[11]=v,d[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let h=o*p,x=o*g,f=a*p,v=a*g;e[0]=l*p,e[4]=-l*g,e[8]=c,e[1]=x+f*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=f+x*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*p,x=l*g,f=c*p,v=c*g;e[0]=h+v*a,e[4]=f*a-x,e[8]=o*c,e[1]=o*g,e[5]=o*p,e[9]=-a,e[2]=x*a-f,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*p,x=l*g,f=c*p,v=c*g;e[0]=h-v*a,e[4]=-o*g,e[8]=f+x*a,e[1]=x+f*a,e[5]=o*p,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*p,x=o*g,f=a*p,v=a*g;e[0]=l*p,e[4]=f*c-x,e[8]=h*c+v,e[1]=l*g,e[5]=v*c+h,e[9]=x*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,x=o*c,f=a*l,v=a*c;e[0]=l*p,e[4]=v-h*g,e[8]=f*g+x,e[1]=g,e[5]=o*p,e[9]=-a*p,e[2]=-c*p,e[6]=x*g+f,e[10]=h-v*g}else if(t.order==="XZY"){let h=o*l,x=o*c,f=a*l,v=a*c;e[0]=l*p,e[4]=-g,e[8]=c*p,e[1]=h*g+v,e[5]=o*p,e[9]=x*g-f,e[2]=f*g-x,e[6]=a*p,e[10]=v*g+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,i){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),jn.crossVectors(i,Ge),jn.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),jn.crossVectors(i,Ge)),jn.normalize(),ur.crossVectors(Ge,jn),s[0]=jn.x,s[4]=ur.x,s[8]=Ge.x,s[1]=jn.y,s[5]=ur.y,s[9]=Ge.y,s[2]=jn.z,s[6]=ur.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],p=i[1],g=i[5],h=i[9],x=i[13],f=i[2],v=i[6],u=i[10],d=i[14],A=i[3],b=i[7],S=i[11],L=i[15],m=s[0],T=s[4],D=s[8],H=s[12],y=s[1],_=s[5],N=s[9],B=s[13],I=s[2],E=s[6],w=s[10],F=s[14],O=s[3],k=s[7],G=s[11],Y=s[15];return r[0]=o*m+a*y+l*I+c*O,r[4]=o*T+a*_+l*E+c*k,r[8]=o*D+a*N+l*w+c*G,r[12]=o*H+a*B+l*F+c*Y,r[1]=p*m+g*y+h*I+x*O,r[5]=p*T+g*_+h*E+x*k,r[9]=p*D+g*N+h*w+x*G,r[13]=p*H+g*B+h*F+x*Y,r[2]=f*m+v*y+u*I+d*O,r[6]=f*T+v*_+u*E+d*k,r[10]=f*D+v*N+u*w+d*G,r[14]=f*H+v*B+u*F+d*Y,r[3]=A*m+b*y+S*I+L*O,r[7]=A*T+b*_+S*E+L*k,r[11]=A*D+b*N+S*w+L*G,r[15]=A*H+b*B+S*F+L*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],p=t[2],g=t[6],h=t[10],x=t[14],f=t[3],v=t[7],u=t[11],d=t[15];return f*(+r*l*g-s*c*g-r*a*h+i*c*h+s*a*x-i*l*x)+v*(+e*l*x-e*c*h+r*o*h-s*o*x+s*c*p-r*l*p)+u*(+e*c*g-e*a*x-r*o*g+i*o*x+r*a*p-i*c*p)+d*(-s*a*p-e*l*g+e*a*h+s*o*g-i*o*h+i*l*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],p=t[8],g=t[9],h=t[10],x=t[11],f=t[12],v=t[13],u=t[14],d=t[15],A=g*u*c-v*h*c+v*l*x-a*u*x-g*l*d+a*h*d,b=f*h*c-p*u*c-f*l*x+o*u*x+p*l*d-o*h*d,S=p*v*c-f*g*c+f*a*x-o*v*x-p*a*d+o*g*d,L=f*g*l-p*v*l-f*a*h+o*v*h+p*a*u-o*g*u,m=e*A+i*b+s*S+r*L;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/m;return t[0]=A*T,t[1]=(v*h*r-g*u*r-v*s*x+i*u*x+g*s*d-i*h*d)*T,t[2]=(a*u*r-v*l*r+v*s*c-i*u*c-a*s*d+i*l*d)*T,t[3]=(g*l*r-a*h*r-g*s*c+i*h*c+a*s*x-i*l*x)*T,t[4]=b*T,t[5]=(p*u*r-f*h*r+f*s*x-e*u*x-p*s*d+e*h*d)*T,t[6]=(f*l*r-o*u*r-f*s*c+e*u*c+o*s*d-e*l*d)*T,t[7]=(o*h*r-p*l*r+p*s*c-e*h*c-o*s*x+e*l*x)*T,t[8]=S*T,t[9]=(f*g*r-p*v*r-f*i*x+e*v*x+p*i*d-e*g*d)*T,t[10]=(o*v*r-f*a*r+f*i*c-e*v*c-o*i*d+e*a*d)*T,t[11]=(p*a*r-o*g*r-p*i*c+e*g*c+o*i*x-e*a*x)*T,t[12]=L*T,t[13]=(p*v*s-f*g*s+f*i*h-e*v*h-p*i*u+e*g*u)*T,t[14]=(f*a*s-o*v*s-f*i*l+e*v*l+o*i*u-e*a*u)*T,t[15]=(o*g*s-p*a*s+p*i*l-e*g*l-o*i*h+e*a*h)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,p=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,p*a+i,p*l-s*o,0,c*l-s*a,p*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,p=o+o,g=a+a,h=r*c,x=r*p,f=r*g,v=o*p,u=o*g,d=a*g,A=l*c,b=l*p,S=l*g,L=i.x,m=i.y,T=i.z;return s[0]=(1-(v+d))*L,s[1]=(x+S)*L,s[2]=(f-b)*L,s[3]=0,s[4]=(x-S)*m,s[5]=(1-(h+d))*m,s[6]=(u+A)*m,s[7]=0,s[8]=(f+b)*T,s[9]=(u-A)*T,s[10]=(1-(h+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gi.set(s[0],s[1],s[2]).length(),o=Gi.set(s[4],s[5],s[6]).length(),a=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);let c=1/r,p=1/o,g=1/a;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=p,rn.elements[5]*=p,rn.elements[6]*=p,rn.elements[8]*=g,rn.elements[9]*=g,rn.elements[10]*=g,e.setFromRotationMatrix(rn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Nn){let l=this.elements,c=2*r/(e-t),p=2*r/(i-s),g=(e+t)/(e-t),h=(i+s)/(i-s),x,f;if(a===Nn)x=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Or)x=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=g,l[12]=0,l[1]=0,l[5]=p,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Nn){let l=this.elements,c=1/(e-t),p=1/(i-s),g=1/(o-r),h=(e+t)*c,x=(i+s)*p,f,v;if(a===Nn)f=(o+r)*g,v=-2*g;else if(a===Or)f=r*g,v=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*p,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gi=new K,rn=new ge,td=new K(0,0,0),ed=new K(1,1,1),jn=new K,ur=new K,Ge=new K,oc=new ge,lc=new hn,bn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],p=s[9],g=s[2],h=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nd=0,cc=new K,Wi=new hn,Rn=new ge,dr=new K,Is=new K,id=new K,sd=new hn,hc=new K(1,0,0),uc=new K(0,1,0),dc=new K(0,0,1),fc={type:"added"},rd={type:"removed"},Xi={type:"childadded",child:null},La={type:"childremoved",child:null},Oe=class n extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new bn,i=new hn,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(uc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(uc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?dr.copy(t):dr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Is,dr,this.up):Rn.lookAt(dr,Is,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),La.child=t,this.dispatchEvent(La),La.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),p=o(t.images),g=o(t.shapes),h=o(t.skeletons),x=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),h.length>0&&(i.skeletons=h),x.length>0&&(i.animations=x),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let p=a[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new K(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new K,Pn=new K,Da=new K,In=new K,qi=new K,Yi=new K,pc=new K,Ua=new K,Na=new K,Fa=new K,Oa=new he,ka=new he,Ba=new he,bi=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){an.subVectors(s,e),Pn.subVectors(i,e),Da.subVectors(t,e);let o=an.dot(an),a=an.dot(Pn),l=an.dot(Da),c=Pn.dot(Pn),p=Pn.dot(Da),g=o*c-a*a;if(g===0)return r.set(0,0,0),null;let h=1/g,x=(c*l-a*p)*h,f=(o*p-a*l)*h;return r.set(1-x-f,f,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Oa.setScalar(0),ka.setScalar(0),Ba.setScalar(0),Oa.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,i),Ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Oa,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Ba,r.z),o}static isFrontFacing(t,e,i,s){return an.subVectors(i,e),Pn.subVectors(t,e),an.cross(Pn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),an.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qi.subVectors(s,i),Yi.subVectors(r,i),Ua.subVectors(t,i);let l=qi.dot(Ua),c=Yi.dot(Ua);if(l<=0&&c<=0)return e.copy(i);Na.subVectors(t,s);let p=qi.dot(Na),g=Yi.dot(Na);if(p>=0&&g<=p)return e.copy(s);let h=l*g-p*c;if(h<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(qi,o);Fa.subVectors(t,r);let x=qi.dot(Fa),f=Yi.dot(Fa);if(f>=0&&x<=f)return e.copy(r);let v=x*c-l*f;if(v<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(Yi,a);let u=p*f-x*g;if(u<=0&&g-p>=0&&x-f>=0)return pc.subVectors(r,s),a=(g-p)/(g-p+(x-f)),e.copy(s).addScaledVector(pc,a);let d=1/(u+v+h);return o=v*d,a=h*d,e.copy(i).addScaledVector(qi,o).addScaledVector(Yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},fr={h:0,s:0,l:0};function za(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=vl(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=za(o,r,t+1/3),this.g=za(o,r,t),this.b=za(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=ch[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return le.fromWorkingColorSpace(Re.copy(this),t),Math.round(Pe(Re.r*255,0,255))*65536+Math.round(Pe(Re.g*255,0,255))*256+Math.round(Pe(Re.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Re.copy(this),e);let i=Re.r,s=Re.g,r=Re.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,p=(a+o)/2;if(a===o)l=0,c=0;else{let g=o-a;switch(c=p<=.5?g/(o+a):g/(2-o-a),o){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=je){le.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,i=Re.g,s=Re.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(fr);let i=Fs($n.h,fr.h,e),s=Fs($n.s,fr.s,e),r=Fs($n.l,fr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new re;re.NAMES=ch;var ad=0,Ei=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ts,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=Qa,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new K,pr=new Jt,Ee=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ji(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}};var Hr=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Gr=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fn=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},od=0,Ze=new ge,Va=new Oe,Zi=new K,We=new zn,Ls=new zn,Te=new K,Vn=class n extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?Gr:Hr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Fn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];We.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(We.min,Ls.min),We.expandByPoint(Te),Te.addVectors(We.max,Ls.max),We.expandByPoint(Te)):(We.expandByPoint(Ls.min),We.expandByPoint(Ls.max))}We.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,p=a.count;c<p;c++)Te.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(t,c),Te.add(Zi)),s=Math.max(s,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new K,l[D]=new K;let c=new K,p=new K,g=new K,h=new Jt,x=new Jt,f=new Jt,v=new K,u=new K;function d(D,H,y){c.fromBufferAttribute(i,D),p.fromBufferAttribute(i,H),g.fromBufferAttribute(i,y),h.fromBufferAttribute(r,D),x.fromBufferAttribute(r,H),f.fromBufferAttribute(r,y),p.sub(c),g.sub(c),x.sub(h),f.sub(h);let _=1/(x.x*f.y-f.x*x.y);isFinite(_)&&(v.copy(p).multiplyScalar(f.y).addScaledVector(g,-x.y).multiplyScalar(_),u.copy(g).multiplyScalar(x.x).addScaledVector(p,-f.x).multiplyScalar(_),a[D].add(v),a[H].add(v),a[y].add(v),l[D].add(u),l[H].add(u),l[y].add(u))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,H=A.length;D<H;++D){let y=A[D],_=y.start,N=y.count;for(let B=_,I=_+N;B<I;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new K,S=new K,L=new K,m=new K;function T(D){L.fromBufferAttribute(s,D),m.copy(L);let H=a[D];b.copy(H),b.sub(L.multiplyScalar(L.dot(H))).normalize(),S.crossVectors(m,H);let _=S.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,_)}for(let D=0,H=A.length;D<H;++D){let y=A[D],_=y.start,N=y.count;for(let B=_,I=_+N;B<I;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,x=i.count;h<x;h++)i.setXYZ(h,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,p=new K,g=new K;if(t)for(let h=0,x=t.count;h<x;h+=3){let f=t.getX(h+0),v=t.getX(h+1),u=t.getX(h+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,u),p.subVectors(o,r),g.subVectors(s,r),p.cross(g),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,u),a.add(p),l.add(p),c.add(p),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let h=0,x=e.count;h<x;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),p.subVectors(o,r),g.subVectors(s,r),p.cross(g),i.setXYZ(h+0,p.x,p.y,p.z),i.setXYZ(h+1,p.x,p.y,p.z),i.setXYZ(h+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){let c=a.array,p=a.itemSize,g=a.normalized,h=new c.constructor(l.length*p),x=0,f=0;for(let v=0,u=l.length;v<u;v++){a.isInterleavedBufferAttribute?x=l[v]*a.data.stride+a.offset:x=l[v]*p;for(let d=0;d<p;d++)h[f++]=c[x++]}return new Ee(h,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let p=0,g=c.length;p<g;p++){let h=c[p],x=t(h,i);l.push(x)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let g=0,h=c.length;g<h;g++){let x=c[g];p.push(x.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],g=r[c];for(let h=0,x=g.length;h<x;h++)p.push(g[h].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,p=o.length;c<p;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mc=new ge,mi=new Vs,mr=new zs,gc=new K,gr=new K,_r=new K,xr=new K,Ha=new K,yr=new K,_c=new K,vr=new K,ue=class extends Oe{constructor(t=new Vn,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let p=a[l],g=r[l];p!==0&&(Ha.fromBufferAttribute(g,t),o?yr.addScaledVector(Ha,p):yr.addScaledVector(Ha.sub(e),p))}e.add(yr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(mr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(mr,gc)===null||mi.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(r).invert(),mi.copy(t.ray).applyMatrix4(mc),!(i.boundingBox!==null&&mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,g=r.attributes.normal,h=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=h.length;f<v;f++){let u=h[f],d=o[u.materialIndex],A=Math.max(u.start,x.start),b=Math.min(a.count,Math.min(u.start+u.count,x.start+x.count));for(let S=A,L=b;S<L;S+=3){let m=a.getX(S),T=a.getX(S+1),D=a.getX(S+2);s=br(this,d,t,i,c,p,g,m,T,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let f=Math.max(0,x.start),v=Math.min(a.count,x.start+x.count);for(let u=f,d=v;u<d;u+=3){let A=a.getX(u),b=a.getX(u+1),S=a.getX(u+2);s=br(this,o,t,i,c,p,g,A,b,S),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,v=h.length;f<v;f++){let u=h[f],d=o[u.materialIndex],A=Math.max(u.start,x.start),b=Math.min(l.count,Math.min(u.start+u.count,x.start+x.count));for(let S=A,L=b;S<L;S+=3){let m=S,T=S+1,D=S+2;s=br(this,d,t,i,c,p,g,m,T,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let f=Math.max(0,x.start),v=Math.min(l.count,x.start+x.count);for(let u=f,d=v;u<d;u+=3){let A=u,b=u+1,S=u+2;s=br(this,o,t,i,c,p,g,A,b,S),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function ld(n,t,e,i,s,r,o,a){let l;if(t.side===Ie?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ei,a),l===null)return null;vr.copy(a),vr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(vr);return c<e.near||c>e.far?null:{distance:c,point:vr.clone(),object:n}}function br(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,gr),n.getVertexPosition(l,_r),n.getVertexPosition(c,xr);let p=ld(n,t,e,i,gr,_r,xr,_c);if(p){let g=new K;bi.getBarycoord(_c,gr,_r,xr,g),s&&(p.uv=bi.getInterpolatedAttribute(s,a,l,c,g,new Jt)),r&&(p.uv1=bi.getInterpolatedAttribute(r,a,l,c,g,new Jt)),o&&(p.normal=bi.getInterpolatedAttribute(o,a,l,c,g,new K),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new K,materialIndex:0};bi.getNormal(gr,_r,xr,h.normal),p.face=h,p.barycoord=g}return p}var Ai=class n extends Vn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],p=[],g=[],h=0,x=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Fn(c,3)),this.setAttribute("normal",new Fn(p,3)),this.setAttribute("uv",new Fn(g,2));function f(v,u,d,A,b,S,L,m,T,D,H){let y=S/T,_=L/D,N=S/2,B=L/2,I=m/2,E=T+1,w=D+1,F=0,O=0,k=new K;for(let G=0;G<w;G++){let Y=G*_-B;for(let lt=0;lt<E;lt++){let ot=lt*y-N;k[v]=ot*A,k[u]=Y*b,k[d]=I,c.push(k.x,k.y,k.z),k[v]=0,k[u]=0,k[d]=m>0?1:-1,p.push(k.x,k.y,k.z),g.push(lt/T),g.push(1-G/D),F+=1}}for(let G=0;G<D;G++)for(let Y=0;Y<T;Y++){let lt=h+Y+E*G,ot=h+Y+E*(G+1),X=h+(Y+1)+E*(G+1),ct=h+(Y+1)+E*G;l.push(lt,ot,ct),l.push(ot,X,ct),O+=6}a.addGroup(x,O,H),x+=O,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Fe(n){let t={};for(let e=0;e<n.length;e++){let i=cs(n[e]);for(let s in i)t[s]=i[s]}return t}function cd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var hd={clone:cs,merge:Fe},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new K,xc=new Jt,yc=new Jt,Be=class extends Wr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,xc,yc),e.subVectors(yc,xc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ns*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ji=-90,$i=1,Ho=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(ji,$i,t,e);s.layers=this.layers,this.add(s);let r=new Be(ji,$i,t,e);r.layers=this.layers,this.add(r);let o=new Be(ji,$i,t,e);o.layers=this.layers,this.add(o);let a=new Be(ji,$i,t,e);a.layers=this.layers,this.add(a);let l=new Be(ji,$i,t,e);l.layers=this.layers,this.add(l);let c=new Be(ji,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,p]=this.children,g=t.getRenderTarget(),h=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,p),t.setRenderTarget(g,h,x),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Xr=class extends Xe{constructor(t,e,i,s,r,o,a,l,c,p){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,i,s,r,o,a,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Go=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ie,blending:Qn});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=ln),new Ho(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ga=new K,fd=new K,pd=new ne,on=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ga.subVectors(i,e).cross(fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ga),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pd.getNormalMatrix(t),s=this.coplanarPoint(Ga).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new zs,Mr=new K,Hs=class{constructor(t=new on,e=new on,i=new on,s=new on,r=new on,o=new on){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Nn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],p=s[5],g=s[6],h=s[7],x=s[8],f=s[9],v=s[10],u=s[11],d=s[12],A=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-r,h-c,u-x,S-d).normalize(),i[1].setComponents(l+r,h+c,u+x,S+d).normalize(),i[2].setComponents(l+o,h+p,u+f,S+A).normalize(),i[3].setComponents(l-o,h-p,u-f,S-A).normalize(),i[4].setComponents(l-a,h-g,u-v,S-b).normalize(),e===Nn)i[5].setComponents(l+a,h+g,u+v,S+b).normalize();else if(e===Or)i[5].setComponents(a,g,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function md(n){let t=new WeakMap;function e(a,l){let c=a.array,p=a.usage,g=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,p),a.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:g}}function i(a,l,c){let p=l.array,g=l.updateRanges;if(n.bindBuffer(c,a),g.length===0)n.bufferSubData(c,0,p);else{g.sort((x,f)=>x.start-f.start);let h=0;for(let x=1;x<g.length;x++){let f=g[h],v=g[x];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++h,g[h]=v)}g.length=h+1;for(let x=0,f=g.length;x<f;x++){let v=g[x];n.bufferSubData(c,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=t.get(a);(!p||p.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hs=class n extends Vn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,p=l+1,g=t/a,h=e/l,x=[],f=[],v=[],u=[];for(let d=0;d<p;d++){let A=d*h-o;for(let b=0;b<c;b++){let S=b*g-r;f.push(S,-A,0),v.push(0,0,1),u.push(b/a),u.push(1-d/l)}}for(let d=0;d<l;d++)for(let A=0;A<a;A++){let b=A+c*d,S=A+c*(d+1),L=A+1+c*(d+1),m=A+1+c*d;x.push(b,S,m),x.push(S,L,m)}this.setIndex(x),this.setAttribute("position",new Fn(f,3)),this.setAttribute("normal",new Fn(v,3)),this.setAttribute("uv",new Fn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Md=`#ifdef USE_AOMAP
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
#endif`,Sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wd=`#ifdef USE_BATCHING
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
#endif`,Td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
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
#endif`,Pd=`#ifdef USE_BUMPMAP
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
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vd=`vec3 transformedNormal = objectNormal;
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
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`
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
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ef=`#if defined( USE_POINTS_UV )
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
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,If=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,Tp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Wp=`uniform float size;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,jp=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:gd,alphahash_pars_fragment:_d,alphamap_fragment:xd,alphamap_pars_fragment:yd,alphatest_fragment:vd,alphatest_pars_fragment:bd,aomap_fragment:Md,aomap_pars_fragment:Sd,batching_pars_vertex:wd,batching_vertex:Td,begin_vertex:Ed,beginnormal_vertex:Ad,bsdfs:Cd,iridescence_fragment:Rd,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Id,clipping_planes_pars_fragment:Ld,clipping_planes_pars_vertex:Dd,clipping_planes_vertex:Ud,color_fragment:Nd,color_pars_fragment:Fd,color_pars_vertex:Od,color_vertex:kd,common:Bd,cube_uv_reflection_fragment:zd,defaultnormal_vertex:Vd,displacementmap_pars_vertex:Hd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:qd,colorspace_pars_fragment:Yd,envmap_fragment:Zd,envmap_common_pars_fragment:jd,envmap_pars_fragment:$d,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:Jd,fog_vertex:Qd,fog_pars_vertex:tf,fog_fragment:ef,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:hf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:_f,lights_fragment_end:xf,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:Mf,map_fragment:Sf,map_pars_fragment:wf,map_particle_fragment:Tf,map_particle_pars_fragment:Ef,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Rf,morphcolor_vertex:Pf,morphnormal_vertex:If,morphtarget_pars_vertex:Lf,morphtarget_vertex:Df,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Ff,normal_pars_vertex:Of,normal_vertex:kf,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Gf,opaque_fragment:Wf,packing:Xf,premultiplied_alpha_fragment:qf,project_vertex:Yf,dithering_fragment:Zf,dithering_pars_fragment:jf,roughnessmap_fragment:$f,roughnessmap_pars_fragment:Kf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:Qf,shadowmap_vertex:tp,shadowmask_pars_fragment:ep,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:fp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:_p,backgroundCube_vert:xp,backgroundCube_frag:yp,cube_vert:vp,cube_frag:bp,depth_vert:Mp,depth_frag:Sp,distanceRGBA_vert:wp,distanceRGBA_frag:Tp,equirect_vert:Ep,equirect_frag:Ap,linedashed_vert:Cp,linedashed_frag:Rp,meshbasic_vert:Pp,meshbasic_frag:Ip,meshlambert_vert:Lp,meshlambert_frag:Dp,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Fp,meshnormal_frag:Op,meshphong_vert:kp,meshphong_frag:Bp,meshphysical_vert:zp,meshphysical_frag:Vp,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:Wp,points_frag:Xp,shadow_vert:qp,shadow_frag:Yp,sprite_vert:Zp,sprite_frag:jp},Rt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},yn={basic:{uniforms:Fe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Fe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Fe([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Fe([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Fe([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Fe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Fe([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Fe([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Fe([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Fe([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Fe([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Fe([Rt.common,Rt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Fe([Rt.lights,Rt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};yn.physical={uniforms:Fe([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Sr={r:0,b:0,g:0},_i=new bn,$p=new ge;function Kp(n,t,e,i,s,r,o){let a=new re(0),l=r===!0?0:1,c,p,g=null,h=0,x=null;function f(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function v(A){let b=!1,S=f(A);S===null?d(a,l):S&&S.isColor&&(d(S,1),b=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function u(A,b){let S=f(b);S&&(S.isCubeTexture||S.mapping===ta)?(p===void 0&&(p=new ue(new Ai(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:cs(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(L,m,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),_i.copy(b.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),p.material.uniforms.envMap.value=S,p.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4($p.makeRotationFromEuler(_i)),p.material.toneMapped=le.getTransfer(S.colorSpace)!==me,(g!==S||h!==S.version||x!==n.toneMapping)&&(p.material.needsUpdate=!0,g=S,h=S.version,x=n.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ue(new hs(2,2),new Mn({name:"BackgroundMaterial",uniforms:cs(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(S.colorSpace)!==me,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(g!==S||h!==S.version||x!==n.toneMapping)&&(c.material.needsUpdate=!0,g=S,h=S.version,x=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function d(A,b){A.getRGB(Sr,hh(n)),i.buffers.color.setClear(Sr.r,Sr.g,Sr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,d(a,l)},render:v,addToRenderList:u}}function Jp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(y,_,N,B,I){let E=!1,w=g(B,N,_);r!==w&&(r=w,c(r.object)),E=x(y,B,N,I),E&&f(y,B,N,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(E||o)&&(o=!1,S(y,_,N,B),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function p(y){return n.deleteVertexArray(y)}function g(y,_,N){let B=N.wireframe===!0,I=i[y.id];I===void 0&&(I={},i[y.id]=I);let E=I[_.id];E===void 0&&(E={},I[_.id]=E);let w=E[B];return w===void 0&&(w=h(l()),E[B]=w),w}function h(y){let _=[],N=[],B=[];for(let I=0;I<e;I++)_[I]=0,N[I]=0,B[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:N,attributeDivisors:B,object:y,attributes:{},index:null}}function x(y,_,N,B){let I=r.attributes,E=_.attributes,w=0,F=N.getAttributes();for(let O in F)if(F[O].location>=0){let G=I[O],Y=E[O];if(Y===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),G===void 0||G.attribute!==Y||Y&&G.data!==Y.data)return!0;w++}return r.attributesNum!==w||r.index!==B}function f(y,_,N,B){let I={},E=_.attributes,w=0,F=N.getAttributes();for(let O in F)if(F[O].location>=0){let G=E[O];G===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));let Y={};Y.attribute=G,G&&G.data&&(Y.data=G.data),I[O]=Y,w++}r.attributes=I,r.attributesNum=w,r.index=B}function v(){let y=r.newAttributes;for(let _=0,N=y.length;_<N;_++)y[_]=0}function u(y){d(y,0)}function d(y,_){let N=r.newAttributes,B=r.enabledAttributes,I=r.attributeDivisors;N[y]=1,B[y]===0&&(n.enableVertexAttribArray(y),B[y]=1),I[y]!==_&&(n.vertexAttribDivisor(y,_),I[y]=_)}function A(){let y=r.newAttributes,_=r.enabledAttributes;for(let N=0,B=_.length;N<B;N++)_[N]!==y[N]&&(n.disableVertexAttribArray(N),_[N]=0)}function b(y,_,N,B,I,E,w){w===!0?n.vertexAttribIPointer(y,_,N,I,E):n.vertexAttribPointer(y,_,N,B,I,E)}function S(y,_,N,B){v();let I=B.attributes,E=N.getAttributes(),w=_.defaultAttributeValues;for(let F in E){let O=E[F];if(O.location>=0){let k=I[F];if(k===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let G=k.normalized,Y=k.itemSize,lt=t.get(k);if(lt===void 0)continue;let ot=lt.buffer,X=lt.type,ct=lt.bytesPerElement,_t=X===n.INT||X===n.UNSIGNED_INT||k.gpuType===fl;if(k.isInterleavedBufferAttribute){let xt=k.data,Ct=xt.stride,Tt=k.offset;if(xt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<O.locationSize;Ft++)d(O.location+Ft,xt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<O.locationSize;Ft++)u(O.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Ft=0;Ft<O.locationSize;Ft++)b(O.location+Ft,Y/O.locationSize,X,G,Ct*ct,(Tt+Y/O.locationSize*Ft)*ct,_t)}else{if(k.isInstancedBufferAttribute){for(let xt=0;xt<O.locationSize;xt++)d(O.location+xt,k.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let xt=0;xt<O.locationSize;xt++)u(O.location+xt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let xt=0;xt<O.locationSize;xt++)b(O.location+xt,Y/O.locationSize,X,G,Y*ct,Y/O.locationSize*xt*ct,_t)}}else if(w!==void 0){let G=w[F];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(O.location,G);break;case 3:n.vertexAttrib3fv(O.location,G);break;case 4:n.vertexAttrib4fv(O.location,G);break;default:n.vertexAttrib1fv(O.location,G)}}}}A()}function L(){D();for(let y in i){let _=i[y];for(let N in _){let B=_[N];for(let I in B)p(B[I].object),delete B[I];delete _[N]}delete i[y]}}function m(y){if(i[y.id]===void 0)return;let _=i[y.id];for(let N in _){let B=_[N];for(let I in B)p(B[I].object),delete B[I];delete _[N]}delete i[y.id]}function T(y){for(let _ in i){let N=i[_];if(N[y.id]===void 0)continue;let B=N[y.id];for(let I in B)p(B[I].object),delete B[I];delete N[y.id]}}function D(){H(),o=!0,r!==s&&(r=s,c(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:H,dispose:L,releaseStatesOfGeometry:m,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:u,disableUnusedAttributes:A}}function Qp(n,t,e){let i;function s(c){i=c}function r(c,p){n.drawArrays(i,c,p),e.update(p,i,1)}function o(c,p,g){g!==0&&(n.drawArraysInstanced(i,c,p,g),e.update(p,i,g))}function a(c,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,p,0,g);let x=0;for(let f=0;f<g;f++)x+=p[f];e.update(x,i,1)}function l(c,p,g,h){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<c.length;f++)o(c[f],p[f],h[f]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,p,0,h,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v];for(let v=0;v<h.length;v++)e.update(f,i,h[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==cn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let D=T===Xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==On&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Un&&!D)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let g=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){let T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=f>0,m=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reverseDepthBuffer:h,maxTextures:x,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:L,maxSamples:m}}function em(n){let t=this,e=null,i=0,s=!1,r=!1,o=new on,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let x=g.length!==0||h||i!==0||s;return s=h,i=g.length,x},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){e=p(g,h,0)},this.setState=function(g,h,x){let f=g.clippingPlanes,v=g.clipIntersection,u=g.clipShadows,d=n.get(g);if(!s||f===null||f.length===0||r&&!u)r?p(null):c();else{let A=r?0:i,b=A*4,S=d.clippingState||null;l.value=S,S=p(f,h,b,x);for(let L=0;L!==b;++L)S[L]=e[L];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(g,h,x,f){let v=g!==null?g.length:0,u=null;if(v!==0){if(u=l.value,f!==!0||u===null){let d=x+v*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(u===null||u.length<d)&&(u=new Float32Array(d));for(let b=0,S=x;b!==v;++b,S+=4)o.copy(g[b]).applyMatrix4(A,a),o.normal.toArray(u,S),u[S+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}function nm(n){let t=new WeakMap;function e(o,a){return a===oo?o.mapping=rs:a===lo&&(o.mapping=as),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===oo||a===lo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Go(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var us=class extends Wr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=p*this.view.offsetY,l=a-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qi=4,vc=[.125,.215,.35,.446,.526,.582],Mi=20,Wa=new us,bc=new re,Xa=null,qa=0,Ya=0,Za=!1,yi=(1+Math.sqrt(5))/2,Ki=1/yi,Mc=[new K(-yi,Ki,0),new K(yi,Ki,0),new K(-Ki,0,yi),new K(Ki,0,yi),new K(0,yi,-Ki),new K(0,yi,Ki),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xa,qa,Ya),this._renderer.xr.enabled=Za,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Xs,format:cn,colorSpace:si,depthBuffer:!1},s=Sc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(r)),this._blurMaterial=sm(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Wa)}_sceneToCubeUV(t,e,i,s){let a=new Be(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,h=p.toneMapping;p.getClearColor(bc),p.toneMapping=ti,p.autoClear=!1;let x=new ni({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),f=new ue(new Ai,x),v=!1,u=t.background;u?u.isColor&&(x.color.copy(u),t.background=null,v=!0):(x.color.copy(bc),v=!0);for(let d=0;d<6;d++){let A=d%3;A===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):A===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let b=this._cubeSize;wr(s,A*b,d>2?b:0,b,b),p.setRenderTarget(s),v&&p.render(f,a),p.render(t,a)}f.geometry.dispose(),f.material.dispose(),p.toneMapping=h,p.autoClear=g,t.background=u}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rs||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Wa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mc[(s-r-1)%Mc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,g=new ue(this._lodPlanes[s],c),h=c.uniforms,x=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*Mi-1),v=r/f,u=isFinite(r)?1+Math.floor(p*v):Mi;u>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Mi}`);let d=[],A=0;for(let T=0;T<Mi;++T){let D=T/v,H=Math.exp(-D*D/2);d.push(H),T===0?A+=H:T<u&&(A+=2*H)}for(let T=0;T<d.length;T++)d[T]=d[T]/A;h.envMap.value=t.texture,h.samples.value=u,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:b}=this;h.dTheta.value=f,h.mipInt.value=b-i;let S=this._sizeLods[s],L=3*S*(s>b-Qi?s-b+Qi:0),m=4*(this._cubeSize-S);wr(e,L,m,3*S,2*S),l.setRenderTarget(e),l.render(g,Wa)}};function im(n){let t=[],e=[],i=[],s=n,r=n-Qi+1+vc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Qi?l=vc[o-n+Qi-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),p=-c,g=1+c,h=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,f=6,v=3,u=2,d=1,A=new Float32Array(v*f*x),b=new Float32Array(u*f*x),S=new Float32Array(d*f*x);for(let m=0;m<x;m++){let T=m%3*2/3-1,D=m>2?0:-1,H=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];A.set(H,v*f*m),b.set(h,u*f*m);let y=[m,m,m,m,m,m];S.set(y,d*f*m)}let L=new Vn;L.setAttribute("position",new Ee(A,v)),L.setAttribute("uv",new Ee(b,u)),L.setAttribute("faceIndex",new Ee(S,d)),t.push(L),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sc(n,t,e){let i=new Bn(n,t,e);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sm(n,t,e){let i=new Float32Array(Mi),s=new K(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function wc(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Tc(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function bl(){return`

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
	`}function rm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===oo||l===lo,p=l===rs||l===as;if(c||p){let g=t.get(a),h=g!==void 0?g.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new ds(n)),g=c?e.fromEquirectangular(a,g):e.fromCubemap(a,g),g.texture.pmremVersion=a.pmremVersion,t.set(a,g),g.texture;if(g!==void 0)return g.texture;{let x=a.image;return c&&x&&x.height>0||p&&x&&s(x)?(e===null&&(e=new ds(n)),g=c?e.fromEquirectangular(a):e.fromCubemap(a),g.texture.pmremVersion=a.pmremVersion,t.set(a,g),a.addEventListener("dispose",r),g.texture):null}}}return a}function s(a){let l=0,c=6;for(let p=0;p<c;p++)a[p]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function am(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function om(n,t,e,i){let s={},r=new WeakMap;function o(g){let h=g.target;h.index!==null&&t.remove(h.index);for(let f in h.attributes)t.remove(h.attributes[f]);for(let f in h.morphAttributes){let v=h.morphAttributes[f];for(let u=0,d=v.length;u<d;u++)t.remove(v[u])}h.removeEventListener("dispose",o),delete s[h.id];let x=r.get(h);x&&(t.remove(x),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(g,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(g){let h=g.attributes;for(let f in h)t.update(h[f],n.ARRAY_BUFFER);let x=g.morphAttributes;for(let f in x){let v=x[f];for(let u=0,d=v.length;u<d;u++)t.update(v[u],n.ARRAY_BUFFER)}}function c(g){let h=[],x=g.index,f=g.attributes.position,v=0;if(x!==null){let A=x.array;v=x.version;for(let b=0,S=A.length;b<S;b+=3){let L=A[b+0],m=A[b+1],T=A[b+2];h.push(L,m,m,T,T,L)}}else if(f!==void 0){let A=f.array;v=f.version;for(let b=0,S=A.length/3-1;b<S;b+=3){let L=b+0,m=b+1,T=b+2;h.push(L,m,m,T,T,L)}}else return;let u=new(lh(h)?Gr:Hr)(h,1);u.version=v;let d=r.get(g);d&&t.remove(d),r.set(g,u)}function p(g){let h=r.get(g);if(h){let x=g.index;x!==null&&h.version<x.version&&c(g)}else c(g);return r.get(g)}return{get:a,update:l,getWireframeAttribute:p}}function lm(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,x){n.drawElements(i,x,r,h*o),e.update(x,i,1)}function c(h,x,f){f!==0&&(n.drawElementsInstanced(i,x,r,h*o,f),e.update(x,i,f))}function p(h,x,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,h,0,f);let u=0;for(let d=0;d<f;d++)u+=x[d];e.update(u,i,1)}function g(h,x,f,v){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h.length;d++)c(h[d]/o,x[d],v[d]);else{u.multiDrawElementsInstancedWEBGL(i,x,0,r,h,0,v,0,f);let d=0;for(let A=0;A<f;A++)d+=x[A];for(let A=0;A<v.length;A++)e.update(d,i,v[A])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function cm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hm(n,t,e){let i=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,p=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=p!==void 0?p.length:0,h=i.get(a);if(h===void 0||h.count!==g){let H=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",H)};h!==void 0&&h.texture.dispose();let x=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],b=0;x===!0&&(b=1),f===!0&&(b=2),v===!0&&(b=3);let S=a.attributes.position.count*b,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let m=new Float32Array(S*L*4*g),T=new zr(m,S,L,g);T.type=Un,T.needsUpdate=!0;let D=b*4;for(let y=0;y<g;y++){let _=u[y],N=d[y],B=A[y],I=S*L*4*y;for(let E=0;E<_.count;E++){let w=E*D;x===!0&&(s.fromBufferAttribute(_,E),m[I+w+0]=s.x,m[I+w+1]=s.y,m[I+w+2]=s.z,m[I+w+3]=0),f===!0&&(s.fromBufferAttribute(N,E),m[I+w+4]=s.x,m[I+w+5]=s.y,m[I+w+6]=s.z,m[I+w+7]=0),v===!0&&(s.fromBufferAttribute(B,E),m[I+w+8]=s.x,m[I+w+9]=s.y,m[I+w+10]=s.z,m[I+w+11]=B.itemSize===4?s.w:1)}}h={count:g,texture:T,size:new Jt(S,L)},i.set(a,h),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let x=0;for(let v=0;v<c.length;v++)x+=c[v];let f=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function um(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,p=l.geometry,g=t.get(l,p);if(s.get(g)!==c&&(t.update(g),s.set(g,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return g}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qr=class extends Xe{constructor(t,e,i,s,r,o,a,l,c,p=es){if(p!==es&&p!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===es&&(i=Ti),i===void 0&&p===ls&&(i=os),super(null,s,r,o,a,l,p,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dh=new Xe,Ec=new qr(1,1),fh=new zr,ph=new Vo,mh=new Xr,Ac=[],Cc=[],Rc=new Float32Array(16),Pc=new Float32Array(9),Ic=new Float32Array(4);function gs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ac[s];if(r===void 0&&(r=new Float32Array(s),Ac[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Me(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Se(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function na(n,t){let e=Cc[t];e===void 0&&(e=new Int32Array(t),Cc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2fv(this.addr,t),Se(e,t)}}function pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;n.uniform3fv(this.addr,t),Se(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4fv(this.addr,t),Se(e,t)}}function gm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Ic.set(i),n.uniformMatrix2fv(this.addr,!1,Ic),Se(e,i)}}function _m(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Pc.set(i),n.uniformMatrix3fv(this.addr,!1,Pc),Se(e,i)}}function xm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Me(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,i))return;Rc.set(i),n.uniformMatrix4fv(this.addr,!1,Rc),Se(e,i)}}function ym(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2iv(this.addr,t),Se(e,t)}}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3iv(this.addr,t),Se(e,t)}}function Mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4iv(this.addr,t),Se(e,t)}}function Sm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;n.uniform2uiv(this.addr,t),Se(e,t)}}function Tm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;n.uniform3uiv(this.addr,t),Se(e,t)}}function Em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;n.uniform4uiv(this.addr,t),Se(e,t)}}function Am(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ec.compareFunction=ah,r=Ec):r=dh,e.setTexture2D(t||r,s)}function Cm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ph,s)}function Rm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mh,s)}function Pm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fh,s)}function Im(n){switch(n){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return _m;case 35676:return xm;case 5124:case 35670:return ym;case 35667:case 35671:return vm;case 35668:case 35672:return bm;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return wm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Lm(n,t){n.uniform1fv(this.addr,t)}function Dm(n,t){let e=gs(t,this.size,2);n.uniform2fv(this.addr,e)}function Um(n,t){let e=gs(t,this.size,3);n.uniform3fv(this.addr,e)}function Nm(n,t){let e=gs(t,this.size,4);n.uniform4fv(this.addr,e)}function Fm(n,t){let e=gs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Om(n,t){let e=gs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function km(n,t){let e=gs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bm(n,t){n.uniform1iv(this.addr,t)}function zm(n,t){n.uniform2iv(this.addr,t)}function Vm(n,t){n.uniform3iv(this.addr,t)}function Hm(n,t){n.uniform4iv(this.addr,t)}function Gm(n,t){n.uniform1uiv(this.addr,t)}function Wm(n,t){n.uniform2uiv(this.addr,t)}function Xm(n,t){n.uniform3uiv(this.addr,t)}function qm(n,t){n.uniform4uiv(this.addr,t)}function Ym(n,t,e){let i=this.cache,s=t.length,r=na(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dh,r[o])}function Zm(n,t,e){let i=this.cache,s=t.length,r=na(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ph,r[o])}function jm(n,t,e){let i=this.cache,s=t.length,r=na(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mh,r[o])}function $m(n,t,e){let i=this.cache,s=t.length,r=na(e,s);Me(i,r)||(n.uniform1iv(this.addr,r),Se(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fh,r[o])}function Km(n){switch(n){case 5126:return Lm;case 35664:return Dm;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return km;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return $m}}var Wo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}},Xo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Km(e.type)}},qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ja=/(\w+)(\])?(\[|\.)?/g;function Lc(n,t){n.seq.push(t),n.map[t.id]=t}function Jm(n,t,e){let i=n.name,s=i.length;for(ja.lastIndex=0;;){let r=ja.exec(i),o=ja.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lc(e,c===void 0?new Wo(a,n,t):new Xo(a,n,t));break}else{let g=e.map[a];g===void 0&&(g=new qo(a),Lc(e,g)),e=g}}}var is=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jm(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Dc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qm=37297,tg=0;function eg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function ng(n){let t=le.getPrimaries(le.workingColorSpace),e=le.getPrimaries(n),i;switch(t===e?i="":t===Fr&&e===Nr?i="LinearDisplayP3ToLinearSRGB":t===Nr&&e===Fr&&(i="LinearSRGBToLinearDisplayP3"),n){case si:case ea:return[i,"LinearTransferOETF"];case je:case yl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Uc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+eg(n.getShaderSource(t),o)}else return s}function ig(n,t){let e=ng(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sg(n,t){let e;switch(t){case du:e="Linear";break;case fu:e="Reinhard";break;case pu:e="Cineon";break;case mu:e="ACESFilmic";break;case _u:e="AgX";break;case xu:e="Neutral";break;case gu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tr=new K;function rg(){le.getLuminanceCoefficients(Tr);let n=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function og(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Us(n){return n!==""}function Nc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(n){return n.replace(cg,ug)}var hg=new Map;function ug(n,t){let e=ee[t];if(e===void 0){let i=hg.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(n){return n.replace(dg,fg)}function fg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function pg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function mg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function _g(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yc:t="ENVMAP_BLENDING_MULTIPLY";break;case hu:t="ENVMAP_BLENDING_MIX";break;case uu:t="ENVMAP_BLENDING_ADD";break}return t}function xg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function yg(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pg(e),c=mg(e),p=gg(e),g=_g(e),h=xg(e),x=ag(e),f=og(r),v=s.createProgram(),u,d,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Us).join(`
`),u.length>0&&(u+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Us).join(`
`),d.length>0&&(d+=`
`)):(u=[kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),d=[kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ee.tonemapping_pars_fragment:"",e.toneMapping!==ti?sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,ig("linearToOutputTexel",e.outputColorSpace),rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=Yo(o),o=Nc(o,e),o=Fc(o,e),a=Yo(a),a=Nc(a,e),a=Fc(a,e),o=Oc(o),a=Oc(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,u=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,d=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=A+u+o,S=A+d+a,L=Dc(s,s.VERTEX_SHADER,b),m=Dc(s,s.FRAGMENT_SHADER,S);s.attachShader(v,L),s.attachShader(v,m),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(_){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(L).trim(),I=s.getShaderInfoLog(m).trim(),E=!0,w=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(E=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,m);else{let F=Uc(s,L,"vertex"),O=Uc(s,m,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+N+`
`+F+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||I==="")&&(w=!1);w&&(_.diagnostics={runnable:E,programLog:N,vertexShader:{log:B,prefix:u},fragmentShader:{log:I,prefix:d}})}s.deleteShader(L),s.deleteShader(m),D=new is(s,v),H=lg(s,v)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let H;this.getAttributes=function(){return H===void 0&&T(this),H};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Qm)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=m,this}var vg=0,Zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jo(t),e.set(t,i)),i}},jo=class{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}};function bg(n,t,e,i,s,r,o){let a=new Vr,l=new Zo,c=new Set,p=[],g=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,x=s.vertexTextures,f=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,_,N,B,I){let E=B.fog,w=I.geometry,F=y.isMeshStandardMaterial?B.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),k=O&&O.mapping===ta?O.image.height:null,G=v[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let Y=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,lt=Y!==void 0?Y.length:0,ot=0;w.morphAttributes.position!==void 0&&(ot=1),w.morphAttributes.normal!==void 0&&(ot=2),w.morphAttributes.color!==void 0&&(ot=3);let X,ct,_t,xt;if(G){let ye=yn[G];X=ye.vertexShader,ct=ye.fragmentShader}else X=y.vertexShader,ct=y.fragmentShader,l.update(y),_t=l.getVertexShaderID(y),xt=l.getFragmentShaderID(y);let Ct=n.getRenderTarget(),Tt=I.isInstancedMesh===!0,Ft=I.isBatchedMesh===!0,At=!!y.map,Pt=!!y.matcap,V=!!O,ie=!!y.aoMap,Ot=!!y.lightMap,Ht=!!y.bumpMap,Et=!!y.normalMap,Yt=!!y.displacementMap,kt=!!y.emissiveMap,R=!!y.metalnessMap,M=!!y.roughnessMap,Z=y.anisotropy>0,st=y.clearcoat>0,nt=y.dispersion>0,J=y.iridescence>0,gt=y.sheen>0,rt=y.transmission>0,ht=Z&&!!y.anisotropyMap,pt=st&&!!y.clearcoatMap,it=st&&!!y.clearcoatNormalMap,ft=st&&!!y.clearcoatRoughnessMap,mt=J&&!!y.iridescenceMap,dt=J&&!!y.iridescenceThicknessMap,St=gt&&!!y.sheenColorMap,Xt=gt&&!!y.sheenRoughnessMap,Wt=!!y.specularMap,Bt=!!y.specularColorMap,W=!!y.specularIntensityMap,wt=rt&&!!y.transmissionMap,$=rt&&!!y.thicknessMap,at=!!y.gradientMap,vt=!!y.alphaMap,bt=y.alphaTest>0,Qt=!!y.alphaHash,ae=!!y.extensions,Zt=ti;y.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let Kt={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:ct,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&I._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&I.instanceColor!==null,instancingMorph:Tt&&I.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:si,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:Pt,envMap:V,envMapMode:V&&O.mapping,envMapCubeUVHeight:k,aoMap:ie,lightMap:Ot,bumpMap:Ht,normalMap:Et,displacementMap:x&&Yt,emissiveMap:kt,normalMapObjectSpace:Et&&y.normalMapType===Mu,normalMapTangentSpace:Et&&y.normalMapType===rh,metalnessMap:R,roughnessMap:M,anisotropy:Z,anisotropyMap:ht,clearcoat:st,clearcoatMap:pt,clearcoatNormalMap:it,clearcoatRoughnessMap:ft,dispersion:nt,iridescence:J,iridescenceMap:mt,iridescenceThicknessMap:dt,sheen:gt,sheenColorMap:St,sheenRoughnessMap:Xt,specularMap:Wt,specularColorMap:Bt,specularIntensityMap:W,transmission:rt,transmissionMap:wt,thicknessMap:$,gradientMap:at,opaque:y.transparent===!1&&y.blending===ts&&y.alphaToCoverage===!1,alphaMap:vt,alphaTest:bt,alphaHash:Qt,combine:y.combine,mapUv:At&&u(y.map.channel),aoMapUv:ie&&u(y.aoMap.channel),lightMapUv:Ot&&u(y.lightMap.channel),bumpMapUv:Ht&&u(y.bumpMap.channel),normalMapUv:Et&&u(y.normalMap.channel),displacementMapUv:Yt&&u(y.displacementMap.channel),emissiveMapUv:kt&&u(y.emissiveMap.channel),metalnessMapUv:R&&u(y.metalnessMap.channel),roughnessMapUv:M&&u(y.roughnessMap.channel),anisotropyMapUv:ht&&u(y.anisotropyMap.channel),clearcoatMapUv:pt&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&u(y.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&u(y.sheenRoughnessMap.channel),specularMapUv:Wt&&u(y.specularMap.channel),specularColorMapUv:Bt&&u(y.specularColorMap.channel),specularIntensityMapUv:W&&u(y.specularIntensityMap.channel),transmissionMapUv:wt&&u(y.transmissionMap.channel),thicknessMapUv:$&&u(y.thicknessMap.channel),alphaMapUv:vt&&u(y.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Et||Z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!w.attributes.uv&&(At||vt),fog:!!E,useFog:y.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:h,skinning:I.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ot,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dn,flipSided:y.side===Ie,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ae&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&y.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function A(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)_.push(N),_.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(b(_,y),S(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function b(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function S(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.alphaToCoverage&&a.enable(20),y.push(a.mask)}function L(y){let _=v[y.type],N;if(_){let B=yn[_];N=hd.clone(B.uniforms)}else N=y.uniforms;return N}function m(y,_){let N;for(let B=0,I=p.length;B<I;B++){let E=p[B];if(E.cacheKey===_){N=E,++N.usedTimes;break}}return N===void 0&&(N=new yg(n,_,y,r),p.push(N)),N}function T(y){if(--y.usedTimes===0){let _=p.indexOf(y);p[_]=p[p.length-1],p.pop(),y.destroy()}}function D(y){l.remove(y)}function H(){l.dispose()}return{getParameters:d,getProgramCacheKey:A,getUniforms:L,acquireProgram:m,releaseProgram:T,releaseShaderCache:D,programs:p,dispose:H}}function Mg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Bc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(g,h,x,f,v,u){let d=n[t];return d===void 0?(d={id:g.id,object:g,geometry:h,material:x,groupOrder:f,renderOrder:g.renderOrder,z:v,group:u},n[t]=d):(d.id=g.id,d.object=g,d.geometry=h,d.material=x,d.groupOrder=f,d.renderOrder=g.renderOrder,d.z=v,d.group=u),t++,d}function a(g,h,x,f,v,u){let d=o(g,h,x,f,v,u);x.transmission>0?i.push(d):x.transparent===!0?s.push(d):e.push(d)}function l(g,h,x,f,v,u){let d=o(g,h,x,f,v,u);x.transmission>0?i.unshift(d):x.transparent===!0?s.unshift(d):e.unshift(d)}function c(g,h){e.length>1&&e.sort(g||Sg),i.length>1&&i.sort(h||Bc),s.length>1&&s.sort(h||Bc)}function p(){for(let g=t,h=n.length;g<h;g++){let x=n[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:p,sort:c}}function wg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new zc,n.set(i,[o])):s>=r.length?(o=new zc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new re};break;case"SpotLight":e={position:new K,direction:new K,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function Eg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ag=0;function Cg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Rg(n){let t=new Tg,e=Eg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);let s=new K,r=new ge,o=new ge;function a(c){let p=0,g=0,h=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let x=0,f=0,v=0,u=0,d=0,A=0,b=0,S=0,L=0,m=0,T=0;c.sort(Cg);for(let H=0,y=c.length;H<y;H++){let _=c[H],N=_.color,B=_.intensity,I=_.distance,E=_.shadow&&_.shadow.map?_.shadow.map.texture:null;if(_.isAmbientLight)p+=N.r*B,g+=N.g*B,h+=N.b*B;else if(_.isLightProbe){for(let w=0;w<9;w++)i.probe[w].addScaledVector(_.sh.coefficients[w],B);T++}else if(_.isDirectionalLight){let w=t.get(_);if(w.color.copy(_.color).multiplyScalar(_.intensity),_.castShadow){let F=_.shadow,O=e.get(_);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,i.directionalShadow[x]=O,i.directionalShadowMap[x]=E,i.directionalShadowMatrix[x]=_.shadow.matrix,A++}i.directional[x]=w,x++}else if(_.isSpotLight){let w=t.get(_);w.position.setFromMatrixPosition(_.matrixWorld),w.color.copy(N).multiplyScalar(B),w.distance=I,w.coneCos=Math.cos(_.angle),w.penumbraCos=Math.cos(_.angle*(1-_.penumbra)),w.decay=_.decay,i.spot[v]=w;let F=_.shadow;if(_.map&&(i.spotLightMap[L]=_.map,L++,F.updateMatrices(_),_.castShadow&&m++),i.spotLightMatrix[v]=F.matrix,_.castShadow){let O=e.get(_);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=E,S++}v++}else if(_.isRectAreaLight){let w=t.get(_);w.color.copy(N).multiplyScalar(B),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),i.rectArea[u]=w,u++}else if(_.isPointLight){let w=t.get(_);if(w.color.copy(_.color).multiplyScalar(_.intensity),w.distance=_.distance,w.decay=_.decay,_.castShadow){let F=_.shadow,O=e.get(_);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,i.pointShadow[f]=O,i.pointShadowMap[f]=E,i.pointShadowMatrix[f]=_.shadow.matrix,b++}i.point[f]=w,f++}else if(_.isHemisphereLight){let w=t.get(_);w.skyColor.copy(_.color).multiplyScalar(B),w.groundColor.copy(_.groundColor).multiplyScalar(B),i.hemi[d]=w,d++}}u>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=h;let D=i.hash;(D.directionalLength!==x||D.pointLength!==f||D.spotLength!==v||D.rectAreaLength!==u||D.hemiLength!==d||D.numDirectionalShadows!==A||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==T)&&(i.directional.length=x,i.spot.length=v,i.rectArea.length=u,i.point.length=f,i.hemi.length=d,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+L-m,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=m,i.numLightProbes=T,D.directionalLength=x,D.pointLength=f,D.spotLength=v,D.rectAreaLength=u,D.hemiLength=d,D.numDirectionalShadows=A,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=T,i.version=Ag++)}function l(c,p){let g=0,h=0,x=0,f=0,v=0,u=p.matrixWorldInverse;for(let d=0,A=c.length;d<A;d++){let b=c[d];if(b.isDirectionalLight){let S=i.directional[g];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),g++}else if(b.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),x++}else if(b.isRectAreaLight){let S=i.rectArea[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(u),o.identity(),r.copy(b.matrixWorld),r.premultiply(u),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),f++}else if(b.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(u),h++}else if(b.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(u),v++}}}return{setup:a,setupView:l,state:i}}function Vc(n){let t=new Rg(n),e=[],i=[];function s(p){c.camera=p,e.length=0,i.length=0}function r(p){e.push(p)}function o(p){i.push(p)}function a(){t.setup(e)}function l(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pg(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vc(n),t.set(s,[a])):r>=o.length?(a=new Vc(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var $o=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`;function Dg(n,t,e){let i=new Hs,s=new Jt,r=new Jt,o=new he,a=new $o({depthPacking:bu}),l=new Ko,c={},p=e.maxTextureSize,g={[ei]:Ie,[Ie]:ei,[Dn]:Dn},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Ig,fragmentShader:Lg}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let f=new Vn;f.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(f,h),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let d=this.type;this.render=function(m,T,D){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||m.length===0)return;let H=n.getRenderTarget(),y=n.getActiveCubeFace(),_=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=d!==Ln&&this.type===Ln,I=d===Ln&&this.type!==Ln;for(let E=0,w=m.length;E<w;E++){let F=m[E],O=F.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let k=O.getFrameExtents();if(s.multiply(k),r.copy(O.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/k.x),s.x=r.x*k.x,O.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/k.y),s.y=r.y*k.y,O.mapSize.y=r.y)),O.map===null||B===!0||I===!0){let Y=this.type!==Ln?{minFilter:$e,magFilter:$e}:{};O.map!==null&&O.map.dispose(),O.map=new Bn(s.x,s.y,Y),O.map.texture.name=F.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let G=O.getViewportCount();for(let Y=0;Y<G;Y++){let lt=O.getViewport(Y);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),N.viewport(o),O.updateMatrices(F,Y),i=O.getFrustum(),S(T,D,O.camera,F,this.type)}O.isPointLightShadow!==!0&&this.type===Ln&&A(O,D),O.needsUpdate=!1}d=this.type,u.needsUpdate=!1,n.setRenderTarget(H,y,_)};function A(m,T){let D=t.update(v);h.defines.VSM_SAMPLES!==m.blurSamples&&(h.defines.VSM_SAMPLES=m.blurSamples,x.defines.VSM_SAMPLES=m.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),m.mapPass===null&&(m.mapPass=new Bn(s.x,s.y)),h.uniforms.shadow_pass.value=m.map.texture,h.uniforms.resolution.value=m.mapSize,h.uniforms.radius.value=m.radius,n.setRenderTarget(m.mapPass),n.clear(),n.renderBufferDirect(T,null,D,h,v,null),x.uniforms.shadow_pass.value=m.mapPass.texture,x.uniforms.resolution.value=m.mapSize,x.uniforms.radius.value=m.radius,n.setRenderTarget(m.map),n.clear(),n.renderBufferDirect(T,null,D,x,v,null)}function b(m,T,D,H){let y=null,_=D.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(_!==void 0)y=_;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=y.uuid,B=T.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let E=I[B];E===void 0&&(E=y.clone(),I[B]=E,T.addEventListener("dispose",L)),y=E}if(y.visible=T.visible,y.wireframe=T.wireframe,H===Ln?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:g[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=n.properties.get(y);N.light=D}return y}function S(m,T,D,H,y){if(m.visible===!1)return;if(m.layers.test(T.layers)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&y===Ln)&&(!m.frustumCulled||i.intersectsObject(m))){m.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,m.matrixWorld);let B=t.update(m),I=m.material;if(Array.isArray(I)){let E=B.groups;for(let w=0,F=E.length;w<F;w++){let O=E[w],k=I[O.materialIndex];if(k&&k.visible){let G=b(m,k,H,y);m.onBeforeShadow(n,m,T,D,B,G,O),n.renderBufferDirect(D,null,B,G,m,O),m.onAfterShadow(n,m,T,D,B,G,O)}}}else if(I.visible){let E=b(m,I,H,y);m.onBeforeShadow(n,m,T,D,B,E,null),n.renderBufferDirect(D,null,B,E,m,null),m.onAfterShadow(n,m,T,D,B,E,null)}}let N=m.children;for(let B=0,I=N.length;B<I;B++)S(N[B],T,D,H,y)}function L(m){m.target.removeEventListener("dispose",L);for(let D in c){let H=c[D],y=m.target.uuid;y in H&&(H[y].dispose(),delete H[y])}}}var Ug={[to]:eo,[no]:ro,[io]:ao,[ss]:so,[eo]:to,[ro]:no,[ao]:io,[so]:ss};function Ng(n){function t(){let W=!1,wt=new he,$=null,at=new he(0,0,0,0);return{setMask:function(vt){$!==vt&&!W&&(n.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){W=vt},setClear:function(vt,bt,Qt,ae,Zt){Zt===!0&&(vt*=ae,bt*=ae,Qt*=ae),wt.set(vt,bt,Qt,ae),at.equals(wt)===!1&&(n.clearColor(vt,bt,Qt,ae),at.copy(wt))},reset:function(){W=!1,$=null,at.set(-1,0,0,0)}}}function e(){let W=!1,wt=!1,$=null,at=null,vt=null;return{setReversed:function(bt){wt=bt},setTest:function(bt){bt?_t(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(bt){$!==bt&&!W&&(n.depthMask(bt),$=bt)},setFunc:function(bt){if(wt&&(bt=Ug[bt]),at!==bt){switch(bt){case to:n.depthFunc(n.NEVER);break;case eo:n.depthFunc(n.ALWAYS);break;case no:n.depthFunc(n.LESS);break;case ss:n.depthFunc(n.LEQUAL);break;case io:n.depthFunc(n.EQUAL);break;case so:n.depthFunc(n.GEQUAL);break;case ro:n.depthFunc(n.GREATER);break;case ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=bt}},setLocked:function(bt){W=bt},setClear:function(bt){vt!==bt&&(n.clearDepth(bt),vt=bt)},reset:function(){W=!1,$=null,at=null,vt=null}}}function i(){let W=!1,wt=null,$=null,at=null,vt=null,bt=null,Qt=null,ae=null,Zt=null;return{setTest:function(Kt){W||(Kt?_t(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(Kt){wt!==Kt&&!W&&(n.stencilMask(Kt),wt=Kt)},setFunc:function(Kt,ye,Le){($!==Kt||at!==ye||vt!==Le)&&(n.stencilFunc(Kt,ye,Le),$=Kt,at=ye,vt=Le)},setOp:function(Kt,ye,Le){(bt!==Kt||Qt!==ye||ae!==Le)&&(n.stencilOp(Kt,ye,Le),bt=Kt,Qt=ye,ae=Le)},setLocked:function(Kt){W=Kt},setClear:function(Kt){Zt!==Kt&&(n.clearStencil(Kt),Zt=Kt)},reset:function(){W=!1,wt=null,$=null,at=null,vt=null,bt=null,Qt=null,ae=null,Zt=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,l=new WeakMap,c={},p={},g=new WeakMap,h=[],x=null,f=!1,v=null,u=null,d=null,A=null,b=null,S=null,L=null,m=new re(0,0,0),T=0,D=!1,H=null,y=null,_=null,N=null,B=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,w=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(F)[1]),E=w>=1):F.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),E=w>=2);let O=null,k={},G=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),lt=new he().fromArray(G),ot=new he().fromArray(Y);function X(W,wt,$,at){let vt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(W,bt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<$;Qt++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(wt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return bt}let ct={};ct[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),r.setFunc(ss),Ot(!1),Ht(ql),_t(n.CULL_FACE),V(Qn);function _t(W){c[W]!==!0&&(n.enable(W),c[W]=!0)}function xt(W){c[W]!==!1&&(n.disable(W),c[W]=!1)}function Ct(W,wt){return p[W]!==wt?(n.bindFramebuffer(W,wt),p[W]=wt,W===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=wt),W===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function Tt(W,wt){let $=h,at=!1;if(W){$=g.get(wt),$===void 0&&($=[],g.set(wt,$));let vt=W.textures;if($.length!==vt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Qt=vt.length;bt<Qt;bt++)$[bt]=n.COLOR_ATTACHMENT0+bt;$.length=vt.length,at=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,at=!0);at&&n.drawBuffers($)}function Ft(W){return x!==W?(n.useProgram(W),x=W,!0):!1}let At={[vi]:n.FUNC_ADD,[Yh]:n.FUNC_SUBTRACT,[Zh]:n.FUNC_REVERSE_SUBTRACT};At[jh]=n.MIN,At[$h]=n.MAX;let Pt={[Kh]:n.ZERO,[Jh]:n.ONE,[Qh]:n.SRC_COLOR,[Ja]:n.SRC_ALPHA,[ru]:n.SRC_ALPHA_SATURATE,[iu]:n.DST_COLOR,[eu]:n.DST_ALPHA,[tu]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[su]:n.ONE_MINUS_DST_COLOR,[nu]:n.ONE_MINUS_DST_ALPHA,[au]:n.CONSTANT_COLOR,[ou]:n.ONE_MINUS_CONSTANT_COLOR,[lu]:n.CONSTANT_ALPHA,[cu]:n.ONE_MINUS_CONSTANT_ALPHA};function V(W,wt,$,at,vt,bt,Qt,ae,Zt,Kt){if(W===Qn){f===!0&&(xt(n.BLEND),f=!1);return}if(f===!1&&(_t(n.BLEND),f=!0),W!==qh){if(W!==v||Kt!==D){if((u!==vi||b!==vi)&&(n.blendEquation(n.FUNC_ADD),u=vi,b=vi),Kt)switch(W){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFunc(n.ONE,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}d=null,A=null,S=null,L=null,m.set(0,0,0),T=0,v=W,D=Kt}return}vt=vt||wt,bt=bt||$,Qt=Qt||at,(wt!==u||vt!==b)&&(n.blendEquationSeparate(At[wt],At[vt]),u=wt,b=vt),($!==d||at!==A||bt!==S||Qt!==L)&&(n.blendFuncSeparate(Pt[$],Pt[at],Pt[bt],Pt[Qt]),d=$,A=at,S=bt,L=Qt),(ae.equals(m)===!1||Zt!==T)&&(n.blendColor(ae.r,ae.g,ae.b,Zt),m.copy(ae),T=Zt),v=W,D=!1}function ie(W,wt){W.side===Dn?xt(n.CULL_FACE):_t(n.CULL_FACE);let $=W.side===Ie;wt&&($=!$),Ot($),W.blending===ts&&W.transparent===!1?V(Qn):V(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),r.setFunc(W.depthFunc),r.setTest(W.depthTest),r.setMask(W.depthWrite),s.setMask(W.colorWrite);let at=W.stencilWrite;o.setTest(at),at&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Yt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(W){H!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),H=W)}function Ht(W){W!==Gh?(_t(n.CULL_FACE),W!==y&&(W===ql?n.cullFace(n.BACK):W===Wh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),y=W}function Et(W){W!==_&&(E&&n.lineWidth(W),_=W)}function Yt(W,wt,$){W?(_t(n.POLYGON_OFFSET_FILL),(N!==wt||B!==$)&&(n.polygonOffset(wt,$),N=wt,B=$)):xt(n.POLYGON_OFFSET_FILL)}function kt(W){W?_t(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function R(W){W===void 0&&(W=n.TEXTURE0+I-1),O!==W&&(n.activeTexture(W),O=W)}function M(W,wt,$){$===void 0&&(O===null?$=n.TEXTURE0+I-1:$=O);let at=k[$];at===void 0&&(at={type:void 0,texture:void 0},k[$]=at),(at.type!==W||at.texture!==wt)&&(O!==$&&(n.activeTexture($),O=$),n.bindTexture(W,wt||ct[W]),at.type=W,at.texture=wt)}function Z(){let W=k[O];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function mt(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(W){lt.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),lt.copy(W))}function St(W){ot.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),ot.copy(W))}function Xt(W,wt){let $=l.get(wt);$===void 0&&($=new WeakMap,l.set(wt,$));let at=$.get(W);at===void 0&&(at=n.getUniformBlockIndex(wt,W.name),$.set(W,at))}function Wt(W,wt){let at=l.get(wt).get(W);a.get(wt)!==at&&(n.uniformBlockBinding(wt,at,W.__bindingPointIndex),a.set(wt,at))}function Bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},O=null,k={},p={},g=new WeakMap,h=[],x=null,f=!1,v=null,u=null,d=null,A=null,b=null,S=null,L=null,m=new re(0,0,0),T=0,D=!1,H=null,y=null,_=null,N=null,B=null,lt.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:_t,disable:xt,bindFramebuffer:Ct,drawBuffers:Tt,useProgram:Ft,setBlending:V,setMaterial:ie,setFlipSided:Ot,setCullFace:Ht,setLineWidth:Et,setPolygonOffset:Yt,setScissorTest:kt,activeTexture:R,bindTexture:M,unbindTexture:Z,compressedTexImage2D:st,compressedTexImage3D:nt,texImage2D:ft,texImage3D:mt,updateUBOMapping:Xt,uniformBlockBinding:Wt,texStorage2D:pt,texStorage3D:it,texSubImage2D:J,texSubImage3D:gt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:dt,viewport:St,reset:Bt}}function Hc(n,t,e,i){let s=Fg(i);switch(e){case Jc:return n*t;case th:return n*t;case eh:return n*t*2;case nh:return n*t/s.components*s.byteLength;case gl:return n*t/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case _l:return n*t*2/s.components*s.byteLength;case Qc:return n*t*3/s.components*s.byteLength;case cn:return n*t*4/s.components*s.byteLength;case xl:return n*t*4/s.components*s.byteLength;case Ar:case Cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fo:case mo:return Math.max(n,16)*Math.max(t,8)/4;case uo:case po:return Math.max(n,8)*Math.max(t,8)/2;case go:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case To:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ir:case Do:case Uo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case No:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fo:case Oo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fg(n){switch(n){case On:case jc:return{byteLength:1,components:1};case ks:case $c:case Xs:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Ti:case fl:case Un:return{byteLength:4,components:1};case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Og(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,p=new WeakMap,g,h=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,M){return x?new OffscreenCanvas(R,M):kr("canvas")}function v(R,M,Z){let st=1,nt=kt(R);if((nt.width>Z||nt.height>Z)&&(st=Z/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(st*nt.width),gt=Math.floor(st*nt.height);g===void 0&&(g=f(J,gt));let rt=M?f(J,gt):g;return rt.width=J,rt.height=gt,rt.getContext("2d").drawImage(R,0,0,J,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+gt+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function u(R){return R.generateMipmaps&&R.minFilter!==$e&&R.minFilter!==ln}function d(R){n.generateMipmap(R)}function A(R,M,Z,st,nt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=M;if(M===n.RED&&(Z===n.FLOAT&&(J=n.R32F),Z===n.HALF_FLOAT&&(J=n.R16F),Z===n.UNSIGNED_BYTE&&(J=n.R8)),M===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.R8UI),Z===n.UNSIGNED_SHORT&&(J=n.R16UI),Z===n.UNSIGNED_INT&&(J=n.R32UI),Z===n.BYTE&&(J=n.R8I),Z===n.SHORT&&(J=n.R16I),Z===n.INT&&(J=n.R32I)),M===n.RG&&(Z===n.FLOAT&&(J=n.RG32F),Z===n.HALF_FLOAT&&(J=n.RG16F),Z===n.UNSIGNED_BYTE&&(J=n.RG8)),M===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.RG8UI),Z===n.UNSIGNED_SHORT&&(J=n.RG16UI),Z===n.UNSIGNED_INT&&(J=n.RG32UI),Z===n.BYTE&&(J=n.RG8I),Z===n.SHORT&&(J=n.RG16I),Z===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),Z===n.UNSIGNED_INT&&(J=n.RGB32UI),Z===n.BYTE&&(J=n.RGB8I),Z===n.SHORT&&(J=n.RGB16I),Z===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),Z===n.UNSIGNED_INT&&(J=n.RGBA32UI),Z===n.BYTE&&(J=n.RGBA8I),Z===n.SHORT&&(J=n.RGBA16I),Z===n.INT&&(J=n.RGBA32I)),M===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),M===n.RGBA){let gt=nt?Ur:le.getTransfer(st);Z===n.FLOAT&&(J=n.RGBA32F),Z===n.HALF_FLOAT&&(J=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(J=gt===me?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(R,M){let Z;return R?M===null||M===Ti||M===os?Z=n.DEPTH24_STENCIL8:M===Un?Z=n.DEPTH32F_STENCIL8:M===ks&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ti||M===os?Z=n.DEPTH_COMPONENT24:M===Un?Z=n.DEPTH_COMPONENT32F:M===ks&&(Z=n.DEPTH_COMPONENT16),Z}function S(R,M){return u(R)===!0||R.isFramebufferTexture&&R.minFilter!==$e&&R.minFilter!==ln?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function L(R){let M=R.target;M.removeEventListener("dispose",L),T(M),M.isVideoTexture&&p.delete(M)}function m(R){let M=R.target;M.removeEventListener("dispose",m),H(M)}function T(R){let M=i.get(R);if(M.__webglInit===void 0)return;let Z=R.source,st=h.get(Z);if(st){let nt=st[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&D(R),Object.keys(st).length===0&&h.delete(Z)}i.remove(R)}function D(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let Z=R.source,st=h.get(Z);delete st[M.__cacheKey],o.memory.textures--}function H(R){let M=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(M.__webglFramebuffer[st]))for(let nt=0;nt<M.__webglFramebuffer[st].length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[st][nt]);else n.deleteFramebuffer(M.__webglFramebuffer[st]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[st])}else{if(Array.isArray(M.__webglFramebuffer))for(let st=0;st<M.__webglFramebuffer.length;st++)n.deleteFramebuffer(M.__webglFramebuffer[st]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let st=0;st<M.__webglColorRenderbuffer.length;st++)M.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[st]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Z=R.textures;for(let st=0,nt=Z.length;st<nt;st++){let J=i.get(Z[st]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(Z[st])}i.remove(R)}let y=0;function _(){y=0}function N(){let R=y;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),y+=1,R}function B(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function I(R,M){let Z=i.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let st=R.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ot(Z,R,M);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+M)}function E(R,M){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){ot(Z,R,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+M)}function w(R,M){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){ot(Z,R,M);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+M)}function F(R,M){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){X(Z,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+M)}let O={[co]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[ho]:n.MIRRORED_REPEAT},k={[$e]:n.NEAREST,[yu]:n.NEAREST_MIPMAP_NEAREST,[rr]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[ba]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},G={[Su]:n.NEVER,[Ru]:n.ALWAYS,[wu]:n.LESS,[ah]:n.LEQUAL,[Tu]:n.EQUAL,[Cu]:n.GEQUAL,[Eu]:n.GREATER,[Au]:n.NOTEQUAL};function Y(R,M){if(M.type===Un&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ln||M.magFilter===ba||M.magFilter===rr||M.magFilter===wi||M.minFilter===ln||M.minFilter===ba||M.minFilter===rr||M.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,O[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,O[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,O[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,k[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,k[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,G[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==rr&&M.minFilter!==wi||M.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function lt(R,M){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L));let st=M.source,nt=h.get(st);nt===void 0&&(nt={},h.set(st,nt));let J=B(M);if(J!==R.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),nt[J].usedTimes++;let gt=nt[R.__cacheKey];gt!==void 0&&(nt[R.__cacheKey].usedTimes--,gt.usedTimes===0&&D(M)),R.__cacheKey=J,R.__webglTexture=nt[J].texture}return Z}function ot(R,M,Z){let st=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=n.TEXTURE_3D);let nt=lt(R,M),J=M.source;e.bindTexture(st,R.__webglTexture,n.TEXTURE0+Z);let gt=i.get(J);if(J.version!==gt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Z);let rt=le.getPrimaries(le.workingColorSpace),ht=M.colorSpace===vn?null:le.getPrimaries(M.colorSpace),pt=M.colorSpace===vn||rt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let it=v(M.image,!1,s.maxTextureSize);it=Yt(M,it);let ft=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),dt=A(M.internalFormat,ft,mt,M.colorSpace,M.isVideoTexture);Y(st,M);let St,Xt=M.mipmaps,Wt=M.isVideoTexture!==!0,Bt=gt.__version===void 0||nt===!0,W=J.dataReady,wt=S(M,it);if(M.isDepthTexture)dt=b(M.format===ls,M.type),Bt&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,dt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,dt,it.width,it.height,0,ft,mt,null));else if(M.isDataTexture)if(Xt.length>0){Wt&&Bt&&e.texStorage2D(n.TEXTURE_2D,wt,dt,Xt[0].width,Xt[0].height);for(let $=0,at=Xt.length;$<at;$++)St=Xt[$],Wt?W&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,St.width,St.height,ft,mt,St.data):e.texImage2D(n.TEXTURE_2D,$,dt,St.width,St.height,0,ft,mt,St.data);M.generateMipmaps=!1}else Wt?(Bt&&e.texStorage2D(n.TEXTURE_2D,wt,dt,it.width,it.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,ft,mt,it.data)):e.texImage2D(n.TEXTURE_2D,0,dt,it.width,it.height,0,ft,mt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Wt&&Bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,dt,Xt[0].width,Xt[0].height,it.depth);for(let $=0,at=Xt.length;$<at;$++)if(St=Xt[$],M.format!==cn)if(ft!==null)if(Wt){if(W)if(M.layerUpdates.size>0){let vt=Hc(St.width,St.height,M.format,M.type);for(let bt of M.layerUpdates){let Qt=St.data.subarray(bt*vt/St.data.BYTES_PER_ELEMENT,(bt+1)*vt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,bt,St.width,St.height,1,ft,Qt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,it.depth,ft,St.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,dt,St.width,St.height,it.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,St.width,St.height,it.depth,ft,mt,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,dt,St.width,St.height,it.depth,0,ft,mt,St.data)}else{Wt&&Bt&&e.texStorage2D(n.TEXTURE_2D,wt,dt,Xt[0].width,Xt[0].height);for(let $=0,at=Xt.length;$<at;$++)St=Xt[$],M.format!==cn?ft!==null?Wt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,St.width,St.height,ft,St.data):e.compressedTexImage2D(n.TEXTURE_2D,$,dt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?W&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,St.width,St.height,ft,mt,St.data):e.texImage2D(n.TEXTURE_2D,$,dt,St.width,St.height,0,ft,mt,St.data)}else if(M.isDataArrayTexture)if(Wt){if(Bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,dt,it.width,it.height,it.depth),W)if(M.layerUpdates.size>0){let $=Hc(it.width,it.height,M.format,M.type);for(let at of M.layerUpdates){let vt=it.data.subarray(at*$/it.data.BYTES_PER_ELEMENT,(at+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,it.width,it.height,1,ft,mt,vt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,mt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,dt,it.width,it.height,it.depth,0,ft,mt,it.data);else if(M.isData3DTexture)Wt?(Bt&&e.texStorage3D(n.TEXTURE_3D,wt,dt,it.width,it.height,it.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,mt,it.data)):e.texImage3D(n.TEXTURE_3D,0,dt,it.width,it.height,it.depth,0,ft,mt,it.data);else if(M.isFramebufferTexture){if(Bt)if(Wt)e.texStorage2D(n.TEXTURE_2D,wt,dt,it.width,it.height);else{let $=it.width,at=it.height;for(let vt=0;vt<wt;vt++)e.texImage2D(n.TEXTURE_2D,vt,dt,$,at,0,ft,mt,null),$>>=1,at>>=1}}else if(Xt.length>0){if(Wt&&Bt){let $=kt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,wt,dt,$.width,$.height)}for(let $=0,at=Xt.length;$<at;$++)St=Xt[$],Wt?W&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,ft,mt,St):e.texImage2D(n.TEXTURE_2D,$,dt,ft,mt,St);M.generateMipmaps=!1}else if(Wt){if(Bt){let $=kt(it);e.texStorage2D(n.TEXTURE_2D,wt,dt,$.width,$.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,mt,it)}else e.texImage2D(n.TEXTURE_2D,0,dt,ft,mt,it);u(M)&&d(st),gt.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function X(R,M,Z){if(M.image.length!==6)return;let st=lt(R,M),nt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);let J=i.get(nt);if(nt.version!==J.__version||st===!0){e.activeTexture(n.TEXTURE0+Z);let gt=le.getPrimaries(le.workingColorSpace),rt=M.colorSpace===vn?null:le.getPrimaries(M.colorSpace),ht=M.colorSpace===vn||gt===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let at=0;at<6;at++)!pt&&!it?ft[at]=v(M.image[at],!0,s.maxCubemapSize):ft[at]=it?M.image[at].image:M.image[at],ft[at]=Yt(M,ft[at]);let mt=ft[0],dt=r.convert(M.format,M.colorSpace),St=r.convert(M.type),Xt=A(M.internalFormat,dt,St,M.colorSpace),Wt=M.isVideoTexture!==!0,Bt=J.__version===void 0||st===!0,W=nt.dataReady,wt=S(M,mt);Y(n.TEXTURE_CUBE_MAP,M);let $;if(pt){Wt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Xt,mt.width,mt.height);for(let at=0;at<6;at++){$=ft[at].mipmaps;for(let vt=0;vt<$.length;vt++){let bt=$[vt];M.format!==cn?dt!==null?Wt?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,bt.width,bt.height,dt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,Xt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,bt.width,bt.height,dt,St,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,Xt,bt.width,bt.height,0,dt,St,bt.data)}}}else{if($=M.mipmaps,Wt&&Bt){$.length>0&&wt++;let at=kt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Xt,at.width,at.height)}for(let at=0;at<6;at++)if(it){Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ft[at].width,ft[at].height,dt,St,ft[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Xt,ft[at].width,ft[at].height,0,dt,St,ft[at].data);for(let vt=0;vt<$.length;vt++){let Qt=$[vt].image[at].image;Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Qt.width,Qt.height,dt,St,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,Xt,Qt.width,Qt.height,0,dt,St,Qt.data)}}else{Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,dt,St,ft[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Xt,dt,St,ft[at]);for(let vt=0;vt<$.length;vt++){let bt=$[vt];Wt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,dt,St,bt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,Xt,dt,St,bt.image[at])}}}u(M)&&d(n.TEXTURE_CUBE_MAP),J.__version=nt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ct(R,M,Z,st,nt,J){let gt=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),ht=A(Z.internalFormat,gt,rt,Z.colorSpace);if(!i.get(M).__hasExternalTextures){let it=Math.max(1,M.width>>J),ft=Math.max(1,M.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,ht,it,ft,M.depth,0,gt,rt,null):e.texImage2D(nt,J,ht,it,ft,0,gt,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Ht(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,nt,i.get(Z).__webglTexture,0,Ot(M)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,nt,i.get(Z).__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(R,M,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let st=M.depthTexture,nt=st&&st.isDepthTexture?st.type:null,J=b(M.stencilBuffer,nt),gt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=Ot(M);Ht(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,J,M.width,M.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,R)}else{let st=M.textures;for(let nt=0;nt<st.length;nt++){let J=st[nt],gt=r.convert(J.format,J.colorSpace),rt=r.convert(J.type),ht=A(J.internalFormat,gt,rt,J.colorSpace),pt=Ot(M);Z&&Ht(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,ht,M.width,M.height):Ht(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,ht,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ht,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),I(M.depthTexture,0);let st=i.get(M.depthTexture).__webglTexture,nt=Ot(M);if(M.depthTexture.format===es)Ht(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(M.depthTexture.format===ls)Ht(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Ct(R){let M=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=st}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");xt(M.__webglFramebuffer,R)}else if(Z){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=n.createRenderbuffer(),_t(M.__webglDepthbuffer[st],R,!1);else{let nt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),_t(M.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(R,M,Z){let st=i.get(R);M!==void 0&&ct(st.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ct(R)}function Ft(R){let M=R.texture,Z=i.get(R),st=i.get(M);R.addEventListener("dispose",m);let nt=R.textures,J=R.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=M.version,o.memory.textures++),J){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let ht=0;ht<M.mipmaps.length;ht++)Z.__webglFramebuffer[rt][ht]=n.createFramebuffer()}else Z.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(gt)for(let rt=0,ht=nt.length;rt<ht;rt++){let pt=i.get(nt[rt]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Ht(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<nt.length;rt++){let ht=nt[rt];Z.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let pt=r.convert(ht.format,ht.colorSpace),it=r.convert(ht.type),ft=A(ht.internalFormat,pt,it,ht.colorSpace,R.isXRRenderTarget===!0),mt=Ot(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,ft,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),Y(n.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)ct(Z.__webglFramebuffer[rt][ht],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else ct(Z.__webglFramebuffer[rt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);u(M)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let rt=0,ht=nt.length;rt<ht;rt++){let pt=nt[rt],it=i.get(pt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Y(n.TEXTURE_2D,pt),ct(Z.__webglFramebuffer,R,pt,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,0),u(pt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,st.__webglTexture),Y(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)ct(Z.__webglFramebuffer[ht],R,M,n.COLOR_ATTACHMENT0,rt,ht);else ct(Z.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,rt,0);u(M)&&d(rt),e.unbindTexture()}R.depthBuffer&&Ct(R)}function At(R){let M=R.textures;for(let Z=0,st=M.length;Z<st;Z++){let nt=M[Z];if(u(nt)){let J=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,gt=i.get(nt).__webglTexture;e.bindTexture(J,gt),d(J),e.unbindTexture()}}}let Pt=[],V=[];function ie(R){if(R.samples>0){if(Ht(R)===!1){let M=R.textures,Z=R.width,st=R.height,nt=n.COLOR_BUFFER_BIT,J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(R),rt=M.length>1;if(rt)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);let pt=i.get(M[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,Z,st,0,0,Z,st,nt,n.NEAREST),l===!0&&(Pt.length=0,V.length=0,Pt.push(n.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Pt.push(J),V.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,gt.__webglColorRenderbuffer[ht]);let pt=i.get(M[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ot(R){return Math.min(s.maxSamples,R.samples)}function Ht(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Et(R){let M=o.render.frame;p.get(R)!==M&&(p.set(R,M),R.update())}function Yt(R,M){let Z=R.colorSpace,st=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==si&&Z!==vn&&(le.getTransfer(Z)===me?(st!==cn||nt!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),M}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=_,this.setTexture2D=I,this.setTexture2DArray=E,this.setTexture3D=w,this.setTextureCube=F,this.rebindTextures=Tt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ht}function kg(n,t){function e(i,s=vn){let r,o=le.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===pl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jc)return n.BYTE;if(i===$c)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===fl)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Xs)return n.HALF_FLOAT;if(i===Jc)return n.ALPHA;if(i===Qc)return n.RGB;if(i===cn)return n.RGBA;if(i===th)return n.LUMINANCE;if(i===eh)return n.LUMINANCE_ALPHA;if(i===es)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===nh)return n.RED;if(i===gl)return n.RED_INTEGER;if(i===ih)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===Ar||i===Cr||i===Rr||i===Pr)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uo||i===fo||i===po||i===mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===go||i===_o||i===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===go||i===_o)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yo||i===vo||i===bo||i===Mo||i===So||i===wo||i===To||i===Eo||i===Ao||i===Co||i===Ro||i===Po||i===Io||i===Lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===So)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Co)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ro)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Po)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Io)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ir||i===Do||i===Uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ir)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===No||i===Fo||i===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Jo=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Jn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bg={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,i),d=this._getHandJoint(c,v);u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=u.radius),d.visible=u!==null}let p=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=p.position.distanceTo(g.position),x=.02,f=.005;c.inputState.pinching&&h>x+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=x-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,Qo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:zg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends kn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,p=null,g=null,h=null,x=null,f=null,v=new Qo,u=e.getContextAttributes(),d=null,A=null,b=[],S=[],L=new Jt,m=null,T=new Be;T.layers.enable(1),T.viewport=new he;let D=new Be;D.layers.enable(2),D.viewport=new he;let H=[T,D],y=new Jo;y.layers.enable(1),y.layers.enable(2);let _=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ct=b[X];return ct===void 0&&(ct=new Os,b[X]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(X){let ct=b[X];return ct===void 0&&(ct=new Os,b[X]=ct),ct.getGripSpace()},this.getHand=function(X){let ct=b[X];return ct===void 0&&(ct=new Os,b[X]=ct),ct.getHandSpace()};function B(X){let ct=S.indexOf(X.inputSource);if(ct===-1)return;let _t=b[ct];_t!==void 0&&(_t.update(X.inputSource,X.frame,c||o),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",E);for(let X=0;X<b.length;X++){let ct=S[X];ct!==null&&(S[X]=null,b[X].disconnect(ct))}_=null,N=null,v.reset(),t.setRenderTarget(d),x=null,h=null,g=null,s=null,A=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(m),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return g},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",I),s.addEventListener("inputsourceschange",E),u.xrCompatible!==!0&&await e.makeXRCompatible(),m=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let ct={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new Bn(x.framebufferWidth,x.framebufferHeight,{format:cn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil})}else{let ct=null,_t=null,xt=null;u.depth&&(xt=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=u.stencil?ls:es,_t=u.stencil?os:Ti);let Ct={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};g=new XRWebGLBinding(s,e),h=g.createProjectionLayer(Ct),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new Bn(h.textureWidth,h.textureHeight,{format:cn,type:On,depthTexture:new qr(h.textureWidth,h.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function E(X){for(let ct=0;ct<X.removed.length;ct++){let _t=X.removed[ct],xt=S.indexOf(_t);xt>=0&&(S[xt]=null,b[xt].disconnect(_t))}for(let ct=0;ct<X.added.length;ct++){let _t=X.added[ct],xt=S.indexOf(_t);if(xt===-1){for(let Tt=0;Tt<b.length;Tt++)if(Tt>=S.length){S.push(_t),xt=Tt;break}else if(S[Tt]===null){S[Tt]=_t,xt=Tt;break}if(xt===-1)break}let Ct=b[xt];Ct&&Ct.connect(_t)}}let w=new K,F=new K;function O(X,ct,_t){w.setFromMatrixPosition(ct.matrixWorld),F.setFromMatrixPosition(_t.matrixWorld);let xt=w.distanceTo(F),Ct=ct.projectionMatrix.elements,Tt=_t.projectionMatrix.elements,Ft=Ct[14]/(Ct[10]-1),At=Ct[14]/(Ct[10]+1),Pt=(Ct[9]+1)/Ct[5],V=(Ct[9]-1)/Ct[5],ie=(Ct[8]-1)/Ct[0],Ot=(Tt[8]+1)/Tt[0],Ht=Ft*ie,Et=Ft*Ot,Yt=xt/(-ie+Ot),kt=Yt*-ie;if(ct.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(kt),X.translateZ(Yt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ct[10]===-1)X.projectionMatrix.copy(ct.projectionMatrix),X.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let R=Ft+Yt,M=At+Yt,Z=Ht-kt,st=Et+(xt-kt),nt=Pt*At/M*R,J=V*At/M*R;X.projectionMatrix.makePerspective(Z,st,nt,J,R,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function k(X,ct){ct===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ct.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ct=X.near,_t=X.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),y.near=D.near=T.near=ct,y.far=D.far=T.far=_t,(_!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),_=y.near,N=y.far);let xt=X.parent,Ct=y.cameras;k(y,xt);for(let Tt=0;Tt<Ct.length;Tt++)k(Ct[Tt],xt);Ct.length===2?O(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),G(X,y,xt)};function G(X,ct,_t){_t===null?X.matrix.copy(ct.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(ct.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ct.projectionMatrix),X.projectionMatrixInverse.copy(ct.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Y=null;function lt(X,ct){if(p=ct.getViewerPose(c||o),f=ct,p!==null){let _t=p.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let xt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,xt=!0);for(let Tt=0;Tt<_t.length;Tt++){let Ft=_t[Tt],At=null;if(x!==null)At=x.getViewport(Ft);else{let V=g.getViewSubImage(h,Ft);At=V.viewport,Tt===0&&(t.setRenderTargetTextures(A,V.colorTexture,h.ignoreDepthValues?void 0:V.depthStencilTexture),t.setRenderTarget(A))}let Pt=H[Tt];Pt===void 0&&(Pt=new Be,Pt.layers.enable(Tt),Pt.viewport=new he,H[Tt]=Pt),Pt.matrix.fromArray(Ft.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ft.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(At.x,At.y,At.width,At.height),Tt===0&&(y.matrix.copy(Pt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),xt===!0&&y.cameras.push(Pt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Tt=g.getDepthInformation(_t[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,s.renderState)}}for(let _t=0;_t<b.length;_t++){let xt=S[_t],Ct=b[_t];xt!==null&&Ct!==void 0&&Ct.update(xt,ct,c||o)}Y&&Y(X,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),f=null}let ot=new uh;ot.setAnimationLoop(lt),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},xi=new bn,Hg=new ge;function Gg(n,t){function e(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function i(u,d){d.color.getRGB(u.fogColor.value,hh(n)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function s(u,d,A,b,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(u,d):d.isMeshToonMaterial?(r(u,d),g(u,d)):d.isMeshPhongMaterial?(r(u,d),p(u,d)):d.isMeshStandardMaterial?(r(u,d),h(u,d),d.isMeshPhysicalMaterial&&x(u,d,S)):d.isMeshMatcapMaterial?(r(u,d),f(u,d)):d.isMeshDepthMaterial?r(u,d):d.isMeshDistanceMaterial?(r(u,d),v(u,d)):d.isMeshNormalMaterial?r(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&a(u,d)):d.isPointsMaterial?l(u,d,A,b):d.isSpriteMaterial?c(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,e(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Ie&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,e(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Ie&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,e(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,e(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let A=t.get(d),b=A.envMap,S=A.envMapRotation;b&&(u.envMap.value=b,xi.copy(S),xi.x*=-1,xi.y*=-1,xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(xi)),u.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform))}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,A,b){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*A,u.scale.value=b*.5,d.map&&(u.map.value=d.map,e(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function c(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,e(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,e(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function p(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function g(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function h(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function x(u,d,A){u.ior.value=d.ior,d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ie&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=A.texture,u.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,u.specularIntensityMapTransform))}function f(u,d){d.matcap&&(u.matcap.value=d.matcap)}function v(u,d){let A=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(A.matrixWorld),u.nearDistance.value=A.shadow.camera.near,u.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wg(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,b){let S=b.program;i.uniformBlockBinding(A,S)}function c(A,b){let S=s[A.id];S===void 0&&(f(A),S=p(A),s[A.id]=S,A.addEventListener("dispose",u));let L=b.program;i.updateUBOMapping(A,L);let m=t.render.frame;r[A.id]!==m&&(h(A),r[A.id]=m)}function p(A){let b=g();A.__bindingPointIndex=b;let S=n.createBuffer(),L=A.__size,m=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,m),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function g(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let b=s[A.id],S=A.uniforms,L=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let m=0,T=S.length;m<T;m++){let D=Array.isArray(S[m])?S[m]:[S[m]];for(let H=0,y=D.length;H<y;H++){let _=D[H];if(x(_,m,H,L)===!0){let N=_.__offset,B=Array.isArray(_.value)?_.value:[_.value],I=0;for(let E=0;E<B.length;E++){let w=B[E],F=v(w);typeof w=="number"||typeof w=="boolean"?(_.__data[0]=w,n.bufferSubData(n.UNIFORM_BUFFER,N+I,_.__data)):w.isMatrix3?(_.__data[0]=w.elements[0],_.__data[1]=w.elements[1],_.__data[2]=w.elements[2],_.__data[3]=0,_.__data[4]=w.elements[3],_.__data[5]=w.elements[4],_.__data[6]=w.elements[5],_.__data[7]=0,_.__data[8]=w.elements[6],_.__data[9]=w.elements[7],_.__data[10]=w.elements[8],_.__data[11]=0):(w.toArray(_.__data,I),I+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,_.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(A,b,S,L){let m=A.value,T=b+"_"+S;if(L[T]===void 0)return typeof m=="number"||typeof m=="boolean"?L[T]=m:L[T]=m.clone(),!0;{let D=L[T];if(typeof m=="number"||typeof m=="boolean"){if(D!==m)return L[T]=m,!0}else if(D.equals(m)===!1)return D.copy(m),!0}return!1}function f(A){let b=A.uniforms,S=0,L=16;for(let T=0,D=b.length;T<D;T++){let H=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,_=H.length;y<_;y++){let N=H[y],B=Array.isArray(N.value)?N.value:[N.value];for(let I=0,E=B.length;I<E;I++){let w=B[I],F=v(w),O=S%L,k=O%F.boundary,G=O+k;S+=k,G!==0&&L-G<F.storage&&(S+=L-G),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=F.storage}}}let m=S%L;return m>0&&(S+=L-m),A.__size=S,A.__cache={},this}function v(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function u(A){let b=A.target;b.removeEventListener("dispose",u);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Yr=class{constructor(t={}){let{canvas:e=qu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let x=new Uint32Array(4),f=new Int32Array(4),v=null,u=null,d=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=ti,this.toneMappingExposure=1;let b=this,S=!1,L=0,m=0,T=null,D=-1,H=null,y=new he,_=new he,N=null,B=new re(0),I=0,E=e.width,w=e.height,F=1,O=null,k=null,G=new he(0,0,E,w),Y=new he(0,0,E,w),lt=!1,ot=new Hs,X=!1,ct=!1,_t=new ge,xt=new ge,Ct=new K,Tt=new he,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Pt(){return T===null?F:1}let V=i;function ie(C,q){return e.getContext(C,q)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){let q="webgl2";if(V=ie(q,C),V===null)throw ie(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ot,Ht,Et,Yt,kt,R,M,Z,st,nt,J,gt,rt,ht,pt,it,ft,mt,dt,St,Xt,Wt,Bt,W;function wt(){Ot=new am(V),Ot.init(),Wt=new kg(V,Ot),Ht=new tm(V,Ot,t,Wt),Et=new Ng(V),Ht.reverseDepthBuffer&&Et.buffers.depth.setReversed(!0),Yt=new cm(V),kt=new Mg,R=new Og(V,Ot,Et,kt,Ht,Wt,Yt),M=new nm(b),Z=new rm(b),st=new md(V),Bt=new Jp(V,st),nt=new om(V,st,Yt,Bt),J=new um(V,nt,st,Yt),dt=new hm(V,Ht,R),it=new em(kt),gt=new bg(b,M,Z,Ot,Ht,Bt,it),rt=new Gg(b,kt),ht=new wg,pt=new Pg(Ot),mt=new Kp(b,M,Z,Et,J,h,l),ft=new Dg(b,J,Ht),W=new Wg(V,Yt,Ht,Et),St=new Qp(V,Ot,Yt),Xt=new lm(V,Ot,Yt),Yt.programs=gt.programs,b.capabilities=Ht,b.extensions=Ot,b.properties=kt,b.renderLists=ht,b.shadowMap=ft,b.state=Et,b.info=Yt}wt();let $=new tl(b,V);this.xr=$,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=Ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(E,w,!1))},this.getSize=function(C){return C.set(E,w)},this.setSize=function(C,q,et=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=C,w=q,e.width=Math.floor(C*F),e.height=Math.floor(q*F),et===!0&&(e.style.width=C+"px",e.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(E*F,w*F).floor()},this.setDrawingBufferSize=function(C,q,et){E=C,w=q,F=et,e.width=Math.floor(C*et),e.height=Math.floor(q*et),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(G)},this.setViewport=function(C,q,et,Q){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,q,et,Q),Et.viewport(y.copy(G).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(Y)},this.setScissor=function(C,q,et,Q){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,q,et,Q),Et.scissor(_.copy(Y).multiplyScalar(F).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){Et.setScissorTest(lt=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(C=!0,q=!0,et=!0){let Q=0;if(C){let j=!1;if(T!==null){let Mt=T.texture.format;j=Mt===xl||Mt===_l||Mt===gl}if(j){let Mt=T.texture.type,Dt=Mt===On||Mt===Ti||Mt===ks||Mt===os||Mt===pl||Mt===ml,Nt=mt.getClearColor(),Vt=mt.getClearAlpha(),Ut=Nt.r,jt=Nt.g,Gt=Nt.b;Dt?(x[0]=Ut,x[1]=jt,x[2]=Gt,x[3]=Vt,V.clearBufferuiv(V.COLOR,0,x)):(f[0]=Ut,f[1]=jt,f[2]=Gt,f[3]=Vt,V.clearBufferiv(V.COLOR,0,f))}else Q|=V.COLOR_BUFFER_BIT}q&&(Q|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),et&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),ht.dispose(),pt.dispose(),kt.dispose(),M.dispose(),Z.dispose(),J.dispose(),Bt.dispose(),W.dispose(),gt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Hn),$.removeEventListener("sessionend",dn),De.stop()};function at(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Yt.autoReset,q=ft.enabled,et=ft.autoUpdate,Q=ft.needsUpdate,j=ft.type;wt(),Yt.autoReset=C,ft.enabled=q,ft.autoUpdate=et,ft.needsUpdate=Q,ft.type=j}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qt(C){let q=C.target;q.removeEventListener("dispose",Qt),ae(q)}function ae(C){Zt(C),kt.remove(C)}function Zt(C){let q=kt.get(C).programs;q!==void 0&&(q.forEach(function(et){gt.releaseProgram(et)}),C.isShaderMaterial&&gt.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,et,Q,j,Mt){q===null&&(q=Ft);let Dt=j.isMesh&&j.matrixWorld.determinant()<0,Nt=xs(C,q,et,Q,j);Et.setMaterial(Q,Dt);let Vt=et.index,Ut=1;if(Q.wireframe===!0){if(Vt=nt.getWireframeAttribute(et),Vt===void 0)return;Ut=2}let jt=et.drawRange,Gt=et.attributes.position,oe=jt.start*Ut,ce=(jt.start+jt.count)*Ut;Mt!==null&&(oe=Math.max(oe,Mt.start*Ut),ce=Math.min(ce,(Mt.start+Mt.count)*Ut)),Vt!==null?(oe=Math.max(oe,0),ce=Math.min(ce,Vt.count)):Gt!=null&&(oe=Math.max(oe,0),ce=Math.min(ce,Gt.count));let fe=ce-oe;if(fe<0||fe===1/0)return;Bt.setup(j,Q,Nt,et,Vt);let P,z=St;if(Vt!==null&&(P=st.get(Vt),z=Xt,z.setIndex(P)),j.isMesh)Q.wireframe===!0?(Et.setLineWidth(Q.wireframeLinewidth*Pt()),z.setMode(V.LINES)):z.setMode(V.TRIANGLES);else if(j.isLine){let U=Q.linewidth;U===void 0&&(U=1),Et.setLineWidth(U*Pt()),j.isLineSegments?z.setMode(V.LINES):j.isLineLoop?z.setMode(V.LINE_LOOP):z.setMode(V.LINE_STRIP)}else j.isPoints?z.setMode(V.POINTS):j.isSprite&&z.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)z.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))z.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let U=j._multiDrawStarts,tt=j._multiDrawCounts,ut=j._multiDrawCount,Lt=Vt?st.get(Vt).bytesPerElement:1,It=kt.get(Q).currentProgram.getUniforms();for(let zt=0;zt<ut;zt++)It.setValue(V,"_gl_DrawID",zt),z.render(U[zt]/Lt,tt[zt])}else if(j.isInstancedMesh)z.renderInstances(oe,fe,j.count);else if(et.isInstancedBufferGeometry){let U=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,tt=Math.min(et.instanceCount,U);z.renderInstances(oe,fe,tt)}else z.render(oe,fe)};function Kt(C,q,et){C.transparent===!0&&C.side===Dn&&C.forceSinglePass===!1?(C.side=Ie,C.needsUpdate=!0,Gn(C,q,et),C.side=ei,C.needsUpdate=!0,Gn(C,q,et),C.side=Dn):Gn(C,q,et)}this.compile=function(C,q,et=null){et===null&&(et=C),u=pt.get(et),u.init(q),A.push(u),et.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),C!==et&&C.traverseVisible(function(j){j.isLight&&j.layers.test(q.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();let Q=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let Nt=Mt[Dt];Kt(Nt,et,j),Q.add(Nt)}else Kt(Mt,et,j),Q.add(Mt)}),A.pop(),u=null,Q},this.compileAsync=function(C,q,et=null){let Q=this.compile(C,q,et);return new Promise(j=>{function Mt(){if(Q.forEach(function(Dt){kt.get(Dt).currentProgram.isReady()&&Q.delete(Dt)}),Q.size===0){j(C);return}setTimeout(Mt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ye=null;function Le(C){ye&&ye(C)}function Hn(){De.stop()}function dn(){De.start()}let De=new uh;De.setAnimationLoop(Le),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(C){ye=C,$.setAnimationLoop(C),C===null?De.stop():De.start()},$.addEventListener("sessionstart",Hn),$.addEventListener("sessionend",dn),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(q),q=$.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,q,T),u=pt.get(C,A.length),u.init(q),A.push(u),xt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ot.setFromProjectionMatrix(xt),ct=this.localClippingEnabled,X=it.init(this.clippingPlanes,ct),v=ht.get(C,d.length),v.init(),d.push(v),$.enabled===!0&&$.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&ri(Mt,q,-1/0,b.sortObjects)}ri(C,q,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(O,k),At=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,At&&mt.addToRenderList(v,C),this.info.render.frame++,X===!0&&it.beginShadows();let et=u.state.shadowsArray;ft.render(et,C,q),X===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=v.opaque,j=v.transmissive;if(u.setupLights(),q.isArrayCamera){let Mt=q.cameras;if(j.length>0)for(let Dt=0,Nt=Mt.length;Dt<Nt;Dt++){let Vt=Mt[Dt];ai(Q,j,C,Vt)}At&&mt.render(C);for(let Dt=0,Nt=Mt.length;Dt<Nt;Dt++){let Vt=Mt[Dt];Je(v,C,Vt,Vt.viewport)}}else j.length>0&&ai(Q,j,C,q),At&&mt.render(C),Je(v,C,q);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(b,C,q),Bt.resetDefaultState(),D=-1,H=null,A.pop(),A.length>0?(u=A[A.length-1],X===!0&&it.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function ri(C,q,et,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ot.intersectsSprite(C)){Q&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xt);let Dt=J.update(C),Nt=C.material;Nt.visible&&v.push(C,Dt,Nt,et,Tt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ot.intersectsObject(C))){let Dt=J.update(C),Nt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Tt.copy(Dt.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(xt)),Array.isArray(Nt)){let Vt=Dt.groups;for(let Ut=0,jt=Vt.length;Ut<jt;Ut++){let Gt=Vt[Ut],oe=Nt[Gt.materialIndex];oe&&oe.visible&&v.push(C,Dt,oe,et,Tt.z,Gt)}}else Nt.visible&&v.push(C,Dt,Nt,et,Tt.z,null)}}let Mt=C.children;for(let Dt=0,Nt=Mt.length;Dt<Nt;Dt++)ri(Mt[Dt],q,et,Q)}function Je(C,q,et,Q){let j=C.opaque,Mt=C.transmissive,Dt=C.transparent;u.setupLightsView(et),X===!0&&it.setGlobalState(b.clippingPlanes,et),Q&&Et.viewport(y.copy(Q)),j.length>0&&Di(j,q,et),Mt.length>0&&Di(Mt,q,et),Dt.length>0&&Di(Dt,q,et),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ai(C,q,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Q.id]===void 0&&(u.state.transmissionRenderTarget[Q.id]=new Bn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Xs:On,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let Mt=u.state.transmissionRenderTarget[Q.id],Dt=Q.viewport||y;Mt.setSize(Dt.z,Dt.w);let Nt=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(B),I=b.getClearAlpha(),I<1&&b.setClearColor(16777215,.5),b.clear(),At&&mt.render(et);let Vt=b.toneMapping;b.toneMapping=ti;let Ut=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),u.setupLightsView(Q),X===!0&&it.setGlobalState(b.clippingPlanes,Q),Di(C,et,Q),R.updateMultisampleRenderTarget(Mt),R.updateRenderTargetMipmap(Mt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Gt=0,oe=q.length;Gt<oe;Gt++){let ce=q[Gt],fe=ce.object,P=ce.geometry,z=ce.material,U=ce.group;if(z.side===Dn&&fe.layers.test(Q.layers)){let tt=z.side;z.side=Ie,z.needsUpdate=!0,Zs(fe,et,Q,P,z,U),z.side=tt,z.needsUpdate=!0,jt=!0}}jt===!0&&(R.updateMultisampleRenderTarget(Mt),R.updateRenderTargetMipmap(Mt))}b.setRenderTarget(Nt),b.setClearColor(B,I),Ut!==void 0&&(Q.viewport=Ut),b.toneMapping=Vt}function Di(C,q,et){let Q=q.isScene===!0?q.overrideMaterial:null;for(let j=0,Mt=C.length;j<Mt;j++){let Dt=C[j],Nt=Dt.object,Vt=Dt.geometry,Ut=Q===null?Dt.material:Q,jt=Dt.group;Nt.layers.test(et.layers)&&Zs(Nt,q,et,Vt,Ut,jt)}}function Zs(C,q,et,Q,j,Mt){C.onBeforeRender(b,q,et,Q,j,Mt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(b,q,et,Q,C,Mt),j.transparent===!0&&j.side===Dn&&j.forceSinglePass===!1?(j.side=Ie,j.needsUpdate=!0,b.renderBufferDirect(et,q,Q,j,C,Mt),j.side=ei,j.needsUpdate=!0,b.renderBufferDirect(et,q,Q,j,C,Mt),j.side=Dn):b.renderBufferDirect(et,q,Q,j,C,Mt),C.onAfterRender(b,q,et,Q,j,Mt)}function Gn(C,q,et){q.isScene!==!0&&(q=Ft);let Q=kt.get(C),j=u.state.lights,Mt=u.state.shadowsArray,Dt=j.state.version,Nt=gt.getParameters(C,j.state,Mt,q,et),Vt=gt.getProgramCacheKey(Nt),Ut=Q.programs;Q.environment=C.isMeshStandardMaterial?q.environment:null,Q.fog=q.fog,Q.envMap=(C.isMeshStandardMaterial?Z:M).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",Qt),Ut=new Map,Q.programs=Ut);let jt=Ut.get(Vt);if(jt!==void 0){if(Q.currentProgram===jt&&Q.lightsStateVersion===Dt)return fn(C,Nt),jt}else Nt.uniforms=gt.getUniforms(C),C.onBeforeCompile(Nt,b),jt=gt.acquireProgram(Nt,Vt),Ut.set(Vt,jt),Q.uniforms=Nt.uniforms;let Gt=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Gt.clippingPlanes=it.uniform),fn(C,Nt),Q.needsLights=oi(C),Q.lightsStateVersion=Dt,Q.needsLights&&(Gt.ambientLightColor.value=j.state.ambient,Gt.lightProbe.value=j.state.probe,Gt.directionalLights.value=j.state.directional,Gt.directionalLightShadows.value=j.state.directionalShadow,Gt.spotLights.value=j.state.spot,Gt.spotLightShadows.value=j.state.spotShadow,Gt.rectAreaLights.value=j.state.rectArea,Gt.ltc_1.value=j.state.rectAreaLTC1,Gt.ltc_2.value=j.state.rectAreaLTC2,Gt.pointLights.value=j.state.point,Gt.pointLightShadows.value=j.state.pointShadow,Gt.hemisphereLights.value=j.state.hemi,Gt.directionalShadowMap.value=j.state.directionalShadowMap,Gt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Gt.spotShadowMap.value=j.state.spotShadowMap,Gt.spotLightMatrix.value=j.state.spotLightMatrix,Gt.spotLightMap.value=j.state.spotLightMap,Gt.pointShadowMap.value=j.state.pointShadowMap,Gt.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=jt,Q.uniformsList=null,jt}function qe(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=is.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function fn(C,q){let et=kt.get(C);et.outputColorSpace=q.outputColorSpace,et.batching=q.batching,et.batchingColor=q.batchingColor,et.instancing=q.instancing,et.instancingColor=q.instancingColor,et.instancingMorph=q.instancingMorph,et.skinning=q.skinning,et.morphTargets=q.morphTargets,et.morphNormals=q.morphNormals,et.morphColors=q.morphColors,et.morphTargetsCount=q.morphTargetsCount,et.numClippingPlanes=q.numClippingPlanes,et.numIntersection=q.numClipIntersection,et.vertexAlphas=q.vertexAlphas,et.vertexTangents=q.vertexTangents,et.toneMapping=q.toneMapping}function xs(C,q,et,Q,j){q.isScene!==!0&&(q=Ft),R.resetTextureUnits();let Mt=q.fog,Dt=Q.isMeshStandardMaterial?q.environment:null,Nt=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:si,Vt=(Q.isMeshStandardMaterial?Z:M).get(Q.envMap||Dt),Ut=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,jt=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Gt=!!et.morphAttributes.position,oe=!!et.morphAttributes.normal,ce=!!et.morphAttributes.color,fe=ti;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(fe=b.toneMapping);let P=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,z=P!==void 0?P.length:0,U=kt.get(Q),tt=u.state.lights;if(X===!0&&(ct===!0||C!==H)){let qt=C===H&&Q.id===D;it.setState(Q,C,qt)}let ut=!1;Q.version===U.__version?(U.needsLights&&U.lightsStateVersion!==tt.state.version||U.outputColorSpace!==Nt||j.isBatchedMesh&&U.batching===!1||!j.isBatchedMesh&&U.batching===!0||j.isBatchedMesh&&U.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&U.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&U.instancing===!1||!j.isInstancedMesh&&U.instancing===!0||j.isSkinnedMesh&&U.skinning===!1||!j.isSkinnedMesh&&U.skinning===!0||j.isInstancedMesh&&U.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&U.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&U.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&U.instancingMorph===!1&&j.morphTexture!==null||U.envMap!==Vt||Q.fog===!0&&U.fog!==Mt||U.numClippingPlanes!==void 0&&(U.numClippingPlanes!==it.numPlanes||U.numIntersection!==it.numIntersection)||U.vertexAlphas!==Ut||U.vertexTangents!==jt||U.morphTargets!==Gt||U.morphNormals!==oe||U.morphColors!==ce||U.toneMapping!==fe||U.morphTargetsCount!==z)&&(ut=!0):(ut=!0,U.__version=Q.version);let Lt=U.currentProgram;ut===!0&&(Lt=Gn(Q,q,j));let It=!1,zt=!1,$t=!1,te=Lt.getUniforms(),se=U.uniforms;if(Et.useProgram(Lt.program)&&(It=!0,zt=!0,$t=!0),Q.id!==D&&(D=Q.id,zt=!0),It||H!==C){Ht.reverseDepthBuffer?(_t.copy(C.projectionMatrix),Zu(_t),ju(_t),te.setValue(V,"projectionMatrix",_t)):te.setValue(V,"projectionMatrix",C.projectionMatrix),te.setValue(V,"viewMatrix",C.matrixWorldInverse);let qt=te.map.cameraPosition;qt!==void 0&&qt.setValue(V,Ct.setFromMatrixPosition(C.matrixWorld)),Ht.logarithmicDepthBuffer&&te.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&te.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,zt=!0,$t=!0)}if(j.isSkinnedMesh){te.setOptional(V,j,"bindMatrix"),te.setOptional(V,j,"bindMatrixInverse");let qt=j.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),te.setValue(V,"boneTexture",qt.boneTexture,R))}j.isBatchedMesh&&(te.setOptional(V,j,"batchingTexture"),te.setValue(V,"batchingTexture",j._matricesTexture,R),te.setOptional(V,j,"batchingIdTexture"),te.setValue(V,"batchingIdTexture",j._indirectTexture,R),te.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&te.setValue(V,"batchingColorTexture",j._colorsTexture,R));let ke=et.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&dt.update(j,et,Lt),(zt||U.receiveShadow!==j.receiveShadow)&&(U.receiveShadow=j.receiveShadow,te.setValue(V,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(se.envMap.value=Vt,se.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&q.environment!==null&&(se.envMapIntensity.value=q.environmentIntensity),zt&&(te.setValue(V,"toneMappingExposure",b.toneMappingExposure),U.needsLights&&Ui(se,$t),Mt&&Q.fog===!0&&rt.refreshFogUniforms(se,Mt),rt.refreshMaterialUniforms(se,Q,F,w,u.state.transmissionRenderTarget[C.id]),is.upload(V,qe(U),se,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(is.upload(V,qe(U),se,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&te.setValue(V,"center",j.center),te.setValue(V,"modelViewMatrix",j.modelViewMatrix),te.setValue(V,"normalMatrix",j.normalMatrix),te.setValue(V,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let qt=Q.uniformsGroups;for(let pe=0,Qe=qt.length;pe<Qe;pe++){let pn=qt[pe];W.update(pn,Lt),W.bind(pn,Lt)}}return Lt}function Ui(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function oi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return m},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,q,et){kt.get(C.texture).__webglTexture=q,kt.get(C.depthTexture).__webglTexture=et;let Q=kt.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=et===void 0,Q.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,q){let et=kt.get(C);et.__webglFramebuffer=q,et.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,et=0){T=C,L=q,m=et;let Q=!0,j=null,Mt=!1,Dt=!1;if(C){let Vt=kt.get(C);if(Vt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(V.FRAMEBUFFER,null),Q=!1;else if(Vt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(Vt.__hasExternalTextures)R.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Gt=C.depthTexture;if(Vt.__boundDepthTexture!==Gt){if(Gt!==null&&kt.has(Gt)&&(C.width!==Gt.image.width||C.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Dt=!0);let jt=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[q])?j=jt[q][et]:j=jt[q],Mt=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?j=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?j=jt[et]:j=jt,y.copy(C.viewport),_.copy(C.scissor),N=C.scissorTest}else y.copy(G).multiplyScalar(F).floor(),_.copy(Y).multiplyScalar(F).floor(),N=lt;if(Et.bindFramebuffer(V.FRAMEBUFFER,j)&&Q&&Et.drawBuffers(C,j),Et.viewport(y),Et.scissor(_),Et.setScissorTest(N),Mt){let Vt=kt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Vt.__webglTexture,et)}else if(Dt){let Vt=kt.get(C.texture),Ut=q||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Vt.__webglTexture,et||0,Ut)}D=-1},this.readRenderTargetPixels=function(C,q,et,Q,j,Mt,Dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Nt=Nt[Dt]),Nt){Et.bindFramebuffer(V.FRAMEBUFFER,Nt);try{let Vt=C.texture,Ut=Vt.format,jt=Vt.type;if(!Ht.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&et>=0&&et<=C.height-j&&V.readPixels(q,et,Q,j,Wt.convert(Ut),Wt.convert(jt),Mt)}finally{let Vt=T!==null?kt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,q,et,Q,j,Mt,Dt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(Nt=Nt[Dt]),Nt){let Vt=C.texture,Ut=Vt.format,jt=Vt.type;if(!Ht.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=C.width-Q&&et>=0&&et<=C.height-j){Et.bindFramebuffer(V.FRAMEBUFFER,Nt);let Gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.bufferData(V.PIXEL_PACK_BUFFER,Mt.byteLength,V.STREAM_READ),V.readPixels(q,et,Q,j,Wt.convert(Ut),Wt.convert(jt),0);let oe=T!==null?kt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,oe);let ce=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Yu(V,ce,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Mt),V.deleteBuffer(Gt),V.deleteSync(ce),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,q=null,et=0){C.isTexture!==!0&&(Lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1]);let Q=Math.pow(2,-et),j=Math.floor(C.image.width*Q),Mt=Math.floor(C.image.height*Q),Dt=q!==null?q.x:0,Nt=q!==null?q.y:0;R.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,et,0,0,Dt,Nt,j,Mt),Et.unbindTexture()},this.copyTextureToTexture=function(C,q,et=null,Q=null,j=0){C.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1],q=arguments[2],j=arguments[3]||0,et=null);let Mt,Dt,Nt,Vt,Ut,jt;et!==null?(Mt=et.max.x-et.min.x,Dt=et.max.y-et.min.y,Nt=et.min.x,Vt=et.min.y):(Mt=C.image.width,Dt=C.image.height,Nt=0,Vt=0),Q!==null?(Ut=Q.x,jt=Q.y):(Ut=0,jt=0);let Gt=Wt.convert(q.format),oe=Wt.convert(q.type);R.setTexture2D(q,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let ce=V.getParameter(V.UNPACK_ROW_LENGTH),fe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),P=V.getParameter(V.UNPACK_SKIP_PIXELS),z=V.getParameter(V.UNPACK_SKIP_ROWS),U=V.getParameter(V.UNPACK_SKIP_IMAGES),tt=C.isCompressedTexture?C.mipmaps[j]:C.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,tt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,tt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Nt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Vt),C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,j,Ut,jt,Mt,Dt,Gt,oe,tt.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,j,Ut,jt,tt.width,tt.height,Gt,tt.data):V.texSubImage2D(V.TEXTURE_2D,j,Ut,jt,Mt,Dt,Gt,oe,tt),V.pixelStorei(V.UNPACK_ROW_LENGTH,ce),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,fe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,P),V.pixelStorei(V.UNPACK_SKIP_ROWS,z),V.pixelStorei(V.UNPACK_SKIP_IMAGES,U),j===0&&q.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Et.unbindTexture()},this.copyTextureToTexture3D=function(C,q,et=null,Q=null,j=0){C.isTexture!==!0&&(Lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),et=arguments[0]||null,Q=arguments[1]||null,C=arguments[2],q=arguments[3],j=arguments[4]||0);let Mt,Dt,Nt,Vt,Ut,jt,Gt,oe,ce,fe=C.isCompressedTexture?C.mipmaps[j]:C.image;et!==null?(Mt=et.max.x-et.min.x,Dt=et.max.y-et.min.y,Nt=et.max.z-et.min.z,Vt=et.min.x,Ut=et.min.y,jt=et.min.z):(Mt=fe.width,Dt=fe.height,Nt=fe.depth,Vt=0,Ut=0,jt=0),Q!==null?(Gt=Q.x,oe=Q.y,ce=Q.z):(Gt=0,oe=0,ce=0);let P=Wt.convert(q.format),z=Wt.convert(q.type),U;if(q.isData3DTexture)R.setTexture3D(q,0),U=V.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)R.setTexture2DArray(q,0),U=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let tt=V.getParameter(V.UNPACK_ROW_LENGTH),ut=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Lt=V.getParameter(V.UNPACK_SKIP_PIXELS),It=V.getParameter(V.UNPACK_SKIP_ROWS),zt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,fe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,fe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Vt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ut),V.pixelStorei(V.UNPACK_SKIP_IMAGES,jt),C.isDataTexture||C.isData3DTexture?V.texSubImage3D(U,j,Gt,oe,ce,Mt,Dt,Nt,P,z,fe.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(U,j,Gt,oe,ce,Mt,Dt,Nt,P,fe.data):V.texSubImage3D(U,j,Gt,oe,ce,Mt,Dt,Nt,P,z,fe),V.pixelStorei(V.UNPACK_ROW_LENGTH,tt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ut),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Lt),V.pixelStorei(V.UNPACK_SKIP_ROWS,It),V.pixelStorei(V.UNPACK_SKIP_IMAGES,zt),j===0&&q.generateMipmaps&&V.generateMipmap(U),Et.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),Et.unbindTexture()},this.resetState=function(){L=0,m=0,T=null,Et.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yl?"display-p3":"srgb",e.unpackColorSpace=le.workingColorSpace===ea?"display-p3":"srgb"}};var fs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ci=class extends Xe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Er(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,a=2*e-i;break;case Jl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:o=t,l=2*i-e;break;case Jl:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,p=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*p,this._offsetNext=o*p}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,x=this._weightNext,f=(i-e)/(s-e),v=f*f,u=v*f,d=-h*u+2*h*v-h*f,A=(1+h)*u+(-1.5-2*h)*v+(-.5+h)*f+1,b=(-1-x)*u+(1.5+x)*v+.5*f,S=x*u-x*v;for(let L=0;L!==a;++L)r[L]=d*o[p+L]+A*o[c+L]+b*o[l+L]+S*o[g+L];return r}},nl=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,p=(i-e)/(s-e),g=1-p;for(let h=0;h!==a;++h)r[h]=o[c+h]*g+o[l+h]*p;return r}},il=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Xg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],p=t[a+1];if(c!==p&&(a!==1||c!==t[0]))if(s)l=!0;else{let g=a*i,h=g-i,x=g+i;for(let f=0;f!==i;++f){let v=e[g+f];if(v!==e[h+f]||v!==e[x+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let g=a*i,h=o*i;for(let x=0;x!==i;++x)e[h+x]=e[g+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=ko;var Ri=class extends un{constructor(t,e,i){super(t,e,i)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Dr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends un{};sl.prototype.ValueTypeName="color";var rl=class extends un{};rl.prototype.ValueTypeName="number";var al=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let p=c+a;c!==p;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zr=class extends un{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends un{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Dr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends un{};ol.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(p){a++,r===!1&&s.onStart!==void 0&&s.onStart(p,o,a),r=!0},this.itemEnd=function(p){o++,s.onProgress!==void 0&&s.onProgress(p,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,g){return c.push(p,g),this},this.removeHandler=function(p){let g=c.indexOf(p);return g!==-1&&c.splice(g,2),this},this.getHandler=function(p){for(let g=0,h=c.length;g<h;g+=2){let x=c[g],f=c[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return f}return null}}},qg=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jr=class extends Gs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$a=new ge,Gc=new K,Wc=new K,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xc=new ge,Ds=new K,Ka=new K,hl=class extends $r{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ds.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ds),Ka.copy(i.position),Ka.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ka),i.updateMatrixWorld(),s.makeTranslation(-Ds.x,-Ds.y,-Ds.z),Xc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}},Kr=class extends Gs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ul=class extends $r{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ml="\\[\\]\\.:\\/",Yg=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Zg="[^"+Ml.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Sl),$g=/(WCOD+)?/.source.replace("WCOD",Zg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Qg=new RegExp("^"+jg+$g+Kg+Jg+"$"),t0=["material","materials","bones","map"],dl=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(t){let e=Qg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=dl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var Ws=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qr=class extends kn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");function _h(n){let t=n.getContext("2d",{alpha:!0}),e=0,i=0,s,r,o=0,a=new WeakMap;function l(p,g){let h=Math.min(1.35,devicePixelRatio||1,1024/Math.max(p,g));e=n.width=Math.max(1,Math.round(h*p)),i=n.height=Math.max(1,Math.round(h*g)),s=t.createImageData(e,i),r=new Float32Array(e*i)}function c(p,g){o||(o=requestAnimationFrame(()=>{if(o=0,!s)return;let h=s.data;h.fill(0),r.fill(1/0),p.updateMatrixWorld(!0),g.updateMatrixWorld(!0);let x=new ge().multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse);p.traverse(f=>{if(!f.isMesh||!f.userData.zone)return;let v=f.geometry,u=f.material,d=v.attributes.position.array,A=v.index.array,b=v.attributes.color?.array,S=v.attributes.uv?.array,L=new ge().multiplyMatrices(x,f.matrixWorld).elements,m=new Float32Array(d.length),T;if(S&&u.map){let y=u.map.image;a.has(y)||a.set(y,y.getContext("2d").getImageData(0,0,y.width,y.height)),T=a.get(y)}let D=u.color.clone().convertLinearToSRGB().multiplyScalar(255).toArray(),H=u.userData.flux;for(let y=0;y<d.length;y+=3){let _=d[y],N=d[y+1],B=d[y+2];m[y]=(L[0]*_+L[4]*N+L[8]*B+L[12]+1)*e*.5,m[y+1]=(1-L[1]*_-L[5]*N-L[9]*B-L[13])*i*.5,m[y+2]=(L[2]*_+L[6]*N+L[10]*B+L[14])*g.far*i*g.zoom/(2*(g.top-g.bottom))}for(let y=0;y<A.length;y+=3){let _=3*A[y],N=3*A[y+1],B=3*A[y+2],I=m[_],E=m[_+1],w=m[_+2],F=m[N]-I,O=m[N+1]-E,k=m[N+2]-w,G=m[B]-I,Y=m[B+1]-E,lt=m[B+2]-w,ot=F*Y-O*G;if(ot>=-1e-8)continue;let X=Math.max(0,Math.ceil(Math.min(I,m[N],m[B])-.5)),ct=Math.min(e-1,Math.floor(Math.max(I,m[N],m[B])-.5)),_t=Math.max(0,Math.ceil(Math.min(E,m[N+1],m[B+1])-.5)),xt=Math.min(i-1,Math.floor(Math.max(E,m[N+1],m[B+1])-.5));if(X>ct||_t>xt)continue;let Ct=O*lt-k*Y,Tt=k*G-F*lt,Ft=Math.sqrt(Ct*Ct+Tt*Tt+ot*ot),At=Math.max(0,(-.42*Ct-.67*Tt-.6*ot)/Ft),Pt=H?H*(.65-.35*ot/Ft):.63+.49*At,V=D[0]*Pt,ie=D[1]*Pt,Ot=D[2]*Pt;for(let Ht=_t;Ht<=xt;Ht++)for(let Et=X;Et<=ct;Et++){let Yt=Et+.5-I,kt=Ht+.5-E,R=(Yt*Y-kt*G)/ot,M=(kt*F-Yt*O)/ot,Z=1-R-M;if(R<-1e-5||M<-1e-5||Z<-1e-5)continue;let st=Ht*e+Et,nt=w+k*R+lt*M;if(nt>=r[st])continue;r[st]=nt;let J=4*st;if(b)for(let gt=0;gt<3;gt++)h[J+gt]=255*Math.sqrt(Math.max(0,Pt*(Z*b[_+gt]+R*b[N+gt]+M*b[B+gt])));else if(T){let gt=2*A[y],rt=2*A[y+1],ht=2*A[y+2],pt=Math.min(T.width-1,Math.max(0,Math.floor(T.width*(S[gt]*Z+S[rt]*R+S[ht]*M)))),ft=4*(Math.min(T.height-1,Math.max(0,Math.floor(T.height*(1-S[gt+1]*Z-S[rt+1]*R-S[ht+1]*M))))*T.width+pt);for(let mt=0;mt<3;mt++)h[J+mt]=Pt*T.data[ft+mt]}else h[J]=V,h[J+1]=ie,h[J+2]=Ot;h[J+3]=255}}}),t.putImageData(s,0,0)}))}return{setSize:l,render:c,setPixelRatio(){}}}function e0(n,t){let s=new Float32Array(2401),r=n.gap+1+(t.tube?n.tape*.44:n.kit?0:Math.max(0,8-t.thick)),o=r*r,a=0;for(let c=0;c<=48;c++)for(let p=0;p<=48;p++){let g=(c/48-.5)*t.h,h=(p/48-.5)*t.w,x=n.kit===2?1/(1+(.25*h*h+(g+t.h/2)**2)/2500):n.kit?1/(1+(t.tube?(g+t.h/2)**2:h*h+g*g)/1600):0;if(t.route.runs)x=globalThis.Wind.flux(t.route,h,g,o);else for(let f=1;f<t.route.points.length;f++){let[v,u,d,A]=t.route.points[f],b=t.route.points[f-1],S=Math.hypot(v-b[0],u-b[1],d-b[2]),L=2*t.rt*Math.sin((Math.PI*2*p/48-1.5*Math.PI-A)*.5),m=9+n.tape*.5+d-c/48*t.h,T=o+L*L+m*m;x+=S/(T*Math.sqrt(T))}a=Math.max(a,x),s[p+49*c]=x}let l=.61/Math.max(1e-5,a);return(c,p,g)=>{let h=t.tube?Math.atan2(c,-p)/(2*Math.PI)+.5:c/t.w+.5,x=t.tube?(g-t.zi)/t.h:p/t.h+.5,f=Math.min(48-1e-5,Math.max(0,h*48)),v=Math.min(48-1e-5,Math.max(0,x*48)),u=f|0,d=v|0,A=49*d+u;return f-=u,v-=d,(.39+l*((1-v)*((1-f)*s[A]+f*s[A+1])+v*((1-f)*s[A+49]+f*s[A+49+1])))*n.exposure}}function xh(n,t,e,i,s){let r=n.v,o=new Float32Array(r.length),a=s?e0(t,e):null;for(let l=0;l<r.length;l+=3){let c=r[l],p=r[l+1],g=r[l+2],h=e.tube?Math.hypot(c,p)-e.ri:g-e.D,x=n.ink?.[l]||0,f=n.ink?.[l+1]||0,v=n.ink?.[l+2]||0;if(s){let u=Math.max(.2,h-.1*(x+f+v)),d=t.colour?2.16:1.55,A=a(c,p,g)*Math.exp(-d*(u-1)-.132*(x+f+v)),b=Math.max(.003,A);o[l]=.005+b*(.35+.82*i.r)*Math.exp(-.3*x-.052*f-.028*v),o[l+1]=.004+b*(.3+.74*i.g)*Math.exp(-.045*x-.55*f-.045*v),o[l+2]=.003+b*(.23+.664*i.b)*Math.exp(-.035*x-.053*f-1.045*v)}else{let u=.74+.18*Math.max(0,Math.min(1,(t.hi-h)/(t.hi-t.lo)));o[l]=u*i.r*Math.exp(-.06*x),o[l+1]=u*i.g*Math.exp(-.06*f),o[l+2]=u*i.b*Math.exp(-.06*v)}}if(s&&t.scatter>0){let l=new Float32Array(o.length),c=new Uint16Array(o.length/3),p=n.t;for(let g=0;g<2;g++){l.fill(0),c.fill(0);for(let h=0;h<p.length;h+=3){let x=p[h],f=p[h+1],v=p[h+2];if(!(!e.tube&&(r[3*x+2]<=e.D+.01||r[3*f+2]<=e.D+.01||r[3*v+2]<=e.D+.01))){c[x]+=2,c[f]+=2,c[v]+=2;for(let u=0;u<3;u++){let d=3*x+u,A=3*f+u,b=3*v+u;l[d]+=o[A]+o[b],l[A]+=o[d]+o[b],l[b]+=o[d]+o[A]}}}for(let h=0;h<o.length;h++)c[h/3|0]&&(o[h]+=t.scatter*(l[h]/c[h/3|0]-o[h]))}}return o}var yh={type:"change"},Tl={type:"start"},bh={type:"end"},ia=new Vs,vh=new on,n0=Math.cos(70*oh.DEG2RAD),we=new K,ze=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wl=1e-6,sa=class extends Qr{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Li.ROTATE,TWO:Li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new hn,this._lastTargetPosition=new K,this._quat=new hn().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ws,this._sphericalDelta=new Ws,this._scale=1,this._panOffset=new K,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new K,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s0.bind(this),this._onPointerDown=i0.bind(this),this._onPointerUp=r0.bind(this),this._onContextMenu=d0.bind(this),this._onMouseWheel=l0.bind(this),this._onKeyDown=c0.bind(this),this._onTouchStart=h0.bind(this),this._onTouchMove=u0.bind(this),this._onMouseDown=a0.bind(this),this._onMouseMove=o0.bind(this),this._interceptControlDown=f0.bind(this),this._interceptControlUp=p0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yh),this.update(),this.state=de.NONE}update(t=null){let e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ze:i>Math.PI&&(i-=ze),s<-Math.PI?s+=ze:s>Math.PI&&(s-=ze),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=we.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new K(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ia.origin.copy(this.object.position),ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ia.direction))<n0?this.object.lookAt(this.target):(vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ia.intersectPlane(vh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wl||this._lastTargetPosition.distanceToSquared(this.target)>wl?(this.dispatchEvent(yh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ze/60*this.autoRotateSpeed*t:ze/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function i0(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function s0(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function r0(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bh),this.state=de.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function a0(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=de.DOLLY;break;case Ii.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}break;case Ii.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Tl)}function o0(n){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function l0(n){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(n.preventDefault(),this.dispatchEvent(Tl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(bh))}function c0(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function h0(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Li.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=de.TOUCH_ROTATE;break;case Li.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=de.TOUCH_DOLLY_PAN;break;case Li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Tl)}function u0(n){switch(this._trackPointer(n),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=de.NONE}}function d0(n){this.enabled!==!1&&n.preventDefault()}function f0(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function p0(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ra=class extends fs{constructor(){super();let t=new Ai;t.deleteAttribute("uv");let e=new ii({side:Ie}),i=new ii,s=new Kr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ue(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ue(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ue(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new ue(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ue(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let p=new ue(t,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);let g=new ue(t,i);g.position.set(-2.193,-.369,-5.547),g.rotation.set(0,.516,0),g.scale.set(3.875,3.487,2.986),this.add(g);let h=new ue(t,_s(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let x=new ue(t,_s(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let f=new ue(t,_s(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let v=new ue(t,_s(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let u=new ue(t,_s(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new ue(t,_s(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function _s(n){let t=new ni;return t.color.setScalar(n),t}var{sin:Ke,cos:El,abs:Mh}=Math,m0=0,qs=new Float32Array(65536),Al=1124;for(let n=0;n<65536;n++)Al=Math.imul(Al,1664525)+1013904223>>>0,qs[n]=Al/2147483648-1;function xe(n,t){let e=Math.floor(n),i=Math.floor(t),s=e+257*i;return n-=e,t-=i,n*=n*(3-2*n),t*=t*(3-2*t),(qs[s&65535]*(1-n)+qs[s+1&65535]*n)*(1-t)+(qs[s+257&65535]*(1-n)+qs[s+258&65535]*n)*t}var Cl=n=>Math.max(0,Math.min(n,1));function Sh(n,t){return xe(n*.065,t*.065)+.47*xe(.16*n,.16*t)+.21*xe(n*.36,t*.36)+.1*xe(n*.86,t*.86)+.05*xe(n*1.65,t*1.65)+.03*xe(n*4.9,t*4.9)}function wh(n,t){let e=t+1.39*xe(n/61,t/13)+.52*xe(n/24,t/8)+.22*xe(n/9.6,t/5),i=e+.09*xe(n/6,e/2)+.55*Ke(n/26+t*.32),s=xe(n*.039,i*.74),r=xe(n*.12,i*4.8),o=xe(n*.31,i*9.5),a=((n+189.8)%104-47)/24,l=(e-6.7+1.4*Ke(n*.025))/2.7,c=a*a+l*l,p=.8*Math.exp(-c)*Ke(l*2),g=i*3.47+p*4.6+.43*s+1.7*xe(n*.015,i*.28),h=Cl(Ke(g)*.5+.5),x=Math.max(0,xe(n*.2,i*6.48)-.32);return .99+.24*xe(n/50,e*.28)+.12*s+.115*r+.065*o+.044*Ke(g*4.74)-.19*h**6+.1*Ke(g)-.44*x-.17*Math.exp(-c*3)+.09*Ke(9*c)*Math.exp(-c)}function Th(n,t,e,i,s){let r=e*.034+i*.021,o=.86+.19*Ke(r*1.92)+.14*Ke(r*4.32+1.3)+.25*Math.pow(Math.max(0,El(r*2.15+.32)),12)-.21*Math.pow(Math.max(0,Ke(r*3.25)),8),a=.85+.26*El(2*s+.2)+.27*Math.pow(Math.max(0,El(4*s-2)),6);return .04+(.076*xe(n*.013,t*9)+.052*xe(n*.19,t*13)+.025*xe(n*.31,t*6))+(m0===1?.37*o+.63*a:o)}function Eh(n,t,e){let i=n+.26*t,s=t-.27*n,r=Sh(i*.38+12,s*.38+5),o=Sh(i,s)*.62+r*.78,a=Mh(Ke((i+.83*s)*.105+o+xe(n*.027,t*.024+5))),l=Mh(Ke((i-.56*s)*.144+o*1.6-.41)),c=Cl(.65+.6*xe(i*.04,s*.053)),p=(.27*Math.exp(-a*9)+.42*Math.exp(-a*37)+.19*Math.exp(-l*25))*c,g=Cl(.58+.47*xe(i*.026,s*.031+62))*Math.exp(-a*4);return e===0?1+.047*r+.055*o-p-.13*g:1+.16*r+.16*o+4.4*p+.7*g}var aa=n=>n.shape!==2&&!n.colour&&n.vertical;var Ys=(...n)=>new K(...n),g0=[[.49,.18,1],[0,0,1],[-.44,.2,-1],[-.49,.37,1],[.22,.21,1],[.26,-.97,-.32],[-1,.32,.54],[.44,.19,1]];function Ah(n){let t=n("scene"),e=n("canvas"),i={alpha:!0,antialias:!0,preserveDrawingBuffer:!0},s=e.getContext("webgl2",i),r=s?new Yr({canvas:e,context:s,...i}):_h(e);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));let o=new fs,a=new us(-1,1,1,-1,.1,9e3),l=new Jn,c=new sa(a,e);if(c.enablePan=!1,c.minZoom=.42,c.maxZoom=9,c.zoomSpeed=.8,o.add(l),s){let _=new ds(r),N=new ra;o.environment=_.fromScene(N,.03).texture,o.environmentIntensity=.46,N.dispose(),_.dispose()}o.add(new jr(16776437,13754592,.91));for(let[_,N,B]of[[[-2,3.8,2],1.45,16775402],[[2.6,.6,1],.43,15397119],[[.4,1,-3],1.29,16774888]]){let I=new Jr(B,N);I.position.set(..._),o.add(I)}function p(){let _=document.createElement("canvas");_.width=_.height=256;let N=_.getContext("2d"),B=N.createRadialGradient(128,128,0,128,128,128);for(let[E,w]of[[0,.5],[.38,.42],[.53,.25],[.8,.046],[1,0]])B.addColorStop(E,"rgba(22,39,42,"+w+")");N.fillStyle=B,N.fillRect(0,0,256,256);let I=new ue(new hs(1,1),new ni({transparent:!0,map:new Ci(_),depthWrite:!1,opacity:.77}));return o.add(I),I.rotation.x=-Math.PI*.5,I}let g=p(),h=0,x,f,v,u,d=null,A="",b=null;function S(){r.render(o,a)}c.addEventListener("change",S);function L(){let _=[x.style,x.marble,f.w,f.h,f.round,He(x)[0]].join();if(A===_)return d;d?.dispose(),A=_;let N=document.createElement("canvas"),B=N.width=640,I=N.height=640,E=N.getContext("2d"),w=E.createImageData(B,I),F=new re(He(x)[0]).convertLinearToSRGB().toArray();for(let O=0;O<I;O++)for(let k=0;k<B;k++){let G=4*(k+O*B),Y=f.A*(k/B*2-1),lt=f.B*(1-O/I*2),ot=Y,X=lt;f.round?(ot=Math.atan2(lt,Y)*f.A,X=f.A-Math.hypot(Y,lt)):f.A-Math.abs(Y)<f.B-Math.abs(lt)?(ot=lt,X=f.A-Math.abs(Y)):X=f.B-Math.abs(lt);let ct=x.style===3?wh(ot,X):x.style===4?Th(ot,X,Y,lt,0):Eh(Y,lt,x.marble);for(let _t=0;_t<3;_t++)w.data[G+_t]=255*F[_t]*ct;w.data[G+3]=255}return E.putImageData(w,0,0),d=new Ci(N),d.colorSpace=je,d.anisotropy=4,d}function m(_,N,B,I={}){let E=new Vn,w=_.v,F=He(x);E.setAttribute("position",new Ee(w,3)),E.setIndex(new Ee(_.t,1)),E.computeVertexNormals();let O;if(N==="picture"){let G=v&&h!==8,Y=xh(_,x,f,new re(x.colour?"#fffdf9":F[3]),G);E.setAttribute("color",new Ee(Y,3)),O=new ii({vertexColors:!0,color:G?3223857:16777215,roughness:.84,metalness:0,envMapIntensity:G?.1:.22}),O.userData.flux=G?.15+.085*x.dimmer:0,O.customProgramCacheKey=()=>String(O.userData.flux),G&&(O.onBeforeCompile=lt=>{lt.fragmentShader=lt.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    float cosine = clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
    totalEmissiveRadiance += vColor.rgb * (0.54 + 0.46 * cosine) * ${(.15+.085*(x.dimmer||10)).toFixed(3)};`)})}else{let G=!f.tea&&x.style>=3&&_.idx===0&&!x.monoView,Y={color:F[_.idx]||8556690,flatShading:N!=="picture",roughness:G&&x.style===4?.36:.57,metalness:G&&x.style===4?.52:.075,...I};if(G){let lt=new Float32Array(w.length/3*2);for(let ot=0,X=0;ot<w.length;ot+=3,X+=2)lt[X]=.5+.5*w[ot]/f.A,lt[X+1]=.5+.5*(N==="foot"&&!f.tube?w[ot+2]-22:w[ot+1])/f.B;E.setAttribute("uv",new Ee(lt,2)),Y.map=L(),Y.color=16777215}O=new ii(Y)}let k=new ue(E,O);return k.userData={zone:N,name:B},l.add(k),k}function T(_){for(let N of[...l.children])(!_||_(N))&&(l.remove(N),N.geometry.dispose(),N.material.dispose())}function D(_,N,B,I,E,w=!0){x=_,f=ve(x),v=I,h=B,u=N,T(),l.rotation.x=f.tube||h===8&&!aa(x)?-Math.PI/2:0,o.environmentIntensity=h===7&&!v||h===8?.19:.46;let F=[null,null,null,["rear","foot","light"],f.tube?["light"]:["rear"],null,null,["picture"],["picture"],["foot"]][h];f.tea&&h===4&&(F=["foot"]);for(let k of N.parts)if(!(k.zone==="locks"||F&&!F.includes(k.zone)))for(let G of k.pieces)m(G,k.zone,k.name);if((!F||F.includes("picture"))&&m(ga(x,E,!0).mono,"picture","Lithophane"),h===8&&aa(x))for(let k of N.ribs||[])m(k,"rib",k.name,{color:14982472,metalness:.1});for(let k of N.refs){let G=k.name==="LED tape";if(k.name.startsWith("Cable ")){[0,2,3,4,5,9].includes(h)&&m(k,"guide",k.name,{color:k.c,emissive:k.c,emissiveIntensity:.31});continue}(h===6||h===3||h===4||k.name==="LED tea light"&&h!==7&&h!==8)&&m(k,G?"strip":"kit",k.name,k.name==="LED tea light"?{color:15985366,...v?{emissive:16756294,emissiveIntensity:.035*x.dimmer}:{}}:{color:k.c,...G&&v?{emissive:16756294,emissiveIntensity:.054*x.dimmer}:{}})}if(h===6)for(let k of l.children){let G=k.userData.zone;f.tube?(k.position.z={foot:-67,rear:-30,kit:-30,light:10,strip:10,picture:10,diffuser:10,rim:63}[G],G==="diffuser"&&(k.position.x=f.A*2.35),G==="picture"&&(k.position.x=f.A*4.64)):(k.position.z={guide:-72,foot:0,rear:-72,kit:-72,light:-15,strip:-72,diffuser:34,picture:81,rim:129}[G],G==="foot"&&(k.position.y=-38))}let O=new zn().setFromObject(l,!0);b={center:O.getCenter(Ys()),size:O.getSize(Ys())},g.visible=h===9||h===8||h===0||h===1||h===2||h===5,g.position.set(b.center.x,O.min.y-.4,b.center.z),g.scale.set(b.size.x*1.72,b.size.z*1.94,1),w?y():S()}function H(){let _=t.clientWidth,N=t.clientHeight;if(!_||!N||(r.setSize(_,N,!1),!b))return;let{size:B}=b,I=a.position.clone().sub(c.target).normalize(),E=Ys().crossVectors(a.up,I).normalize(),w=Ys().crossVectors(I,E);function F(k){return Math.abs(k.x)*B.x+Math.abs(k.y)*B.y+Math.abs(k.z)*B.z}let O=Math.max(F(w)/(.86*N),F(E)/(.86*_))*N/2;a.left=-O*_/N,a.right=O*_/N,a.top=O,a.bottom=-O,a.updateProjectionMatrix(),S()}function y(){if(!b)return;a.zoom=1;let _=h===9?f.tube?[.48,.29,1]:[.42,.39,1]:h===8?aa(x)?[1,.58,.9]:[.6,1,.84]:f.tube?[[.44,.39,1],[0,.02,1],[.34,-.6,-1],[-.28,1,.37],[.29,.43,1],[.45,-.75,-1],[.26,.62,1],[.4,.22,1]][h]:g0[h];c.target.copy(b.center),a.position.copy(b.center).addScaledVector(Ys(..._).normalize(),1200),c.update(),H()}new ResizeObserver(H).observe(t),n("home").onclick=y;for(let[_,N]of[["plus",1.22],["minus",1/1.22]])n(_).onclick=()=>{a.zoom=Math.max(.42,Math.min(9,a.zoom*N)),a.updateProjectionMatrix(),S()};return{show:D,home:y}}function Ch(n,t,e){let i=document.createElement("canvas"),s=1480/Math.max(n,t),r=i.width=Math.round(n*s),o=i.height=Math.round(t*s),a=i.getContext("2d",{willReadFrequently:!0});if(e){let f=Math.max(r/e.width,o/e.height);a.drawImage(e,(r-f*e.width)/2,(o-f*e.height)/2,f*e.width,f*e.height);let v=a.getImageData(0,0,r,o),u=v.data;for(let d=0;d<u.length;d+=4){let A=u[d]*.21+u[d+1]*.72+u[d+2]*.07;u[d]=u[d+1]=u[d+2]=A}a.putImageData(v,0,0)}else{let u=function(I,E,w,F,O,k=1){a.strokeStyle=O,a.lineWidth=k,a.beginPath(),a.moveTo(I,E),a.lineTo(w,F),a.stroke()},d=function(I,E){a.fillStyle=E,a.beginPath();for(let w of I)a.lineTo(...w);a.closePath(),a.fill()},A=function(I,E,w,F){a.fillStyle=F,a.beginPath(),a.arc(I,E,w,0,Math.PI*2),a.fill()},y=function(I,E,w,F){let O=[[I,E-w]];for(let k of[-1,1]){let G=[];for(let Y=0;Y<16;Y++){let lt=(Y+1)/17;G.push([I+w*k*(.015+.108*lt)*(.6+.65*v()),E-w*(1-lt)],[I+w*k*(.009+.046*lt),E-w*(1-lt+.022)])}k>0&&G.reverse(),O.push(...G)}d(O,F),u(I,E-w*.47,I,E+1,F,Math.max(1,w*.019))},_=function(I,E,w,F){let O=I.map(([G,Y])=>[G*r,Y*o]),k=[];for(let G=1;G<O.length;G++){let[Y,lt]=O[G-1],[ot,X]=O[G];for(let ct=Y;ct<ot;ct+=1.75){let _t=(ct-Y)/(ot-Y),xt=lt+(X-lt)*_t+o*(.003*Math.sin(.06*ct)+.0025*Math.cos(.102*ct)+.0035*(v()-.5)+.0045*Math.sin(.031*ct))*Math.sin(Math.PI*_t);k.push([ct,xt])}}if(d([...k,[r+2,S],[-2,S]],b(E)),w)for(let[G,Y]of k){let lt=Math.sin(G*.025)*.018+.019,ot=(lt+v()*.026)*o,X=ot*(.55+.6*Math.sin(G*.033));Y<S-.13*o&&d([[G-1,Y],[G+2,Y],[G+X,Y+ot]],"rgba(255,255,255,"+(.4*v()+.16)+")")}if(F)for(let[G,Y]of k)v()<.7&&y(G,Y+5,F*o*(.17+.83*v()**2),b(E))};var c=u,p=d,g=A,h=y,x=_;let f=18042,v=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296,b=I=>"rgb("+I+","+I+","+I+")",S=.673*o,L=r*.634,m=.3*o,T=.184*Math.min(r,o),D=a.createLinearGradient(0,0,0,S);for(let[I,E]of[[0,131],[.32,213],[.74,251],[1,185]])D.addColorStop(I,b(E));a.fillStyle=D,a.fillRect(0,0,r,o);let H=a.createRadialGradient(L,m,T*.92,L,m,2.1*T);H.addColorStop(0,"#fff7"),H.addColorStop(1,"#fff0"),a.fillStyle=H,a.fillRect(0,0,r,o),A(L,m,T,"white");for(let I=0;I<96;I++){let E=v()*r,w=v()*.22*o;A(E,w,.4+v()*1.6,"#ffffffaa")}for(let I=0;I<16;I++){let E=v()*r-.1*r,w=(.06+.34*v())*o,F=r*(.06+v()*.36);d([[E,w],[E+F*.55,w-o*.0035],[E+F,w+2],[E+F*.38,w+3]],"#ffffff4a")}for(let I=0;I<6;I++){let E=r*(.18+I*.041),w=o*(.205-.028*Math.sin(I*1.25)-I*.008),F=(.007+v()*.006)*r;a.strokeStyle="#414141",a.lineWidth=2.3,a.beginPath(),a.moveTo(E-F,w-.55*F),a.quadraticCurveTo(E-.2*F,w-.4*F,E,w),a.quadraticCurveTo(E+.3*F,w-.55*F,E+F,w-.45*F),a.stroke()}_([[-.1,.38],[.13,.345],[.22,.39],[.335,.29],[.46,.416],[.58,.371],[.67,.43],[.81,.32],[.92,.365],[1.02,.34]],174,!0,0),_([[-.1,.39],[.11,.47],[.245,.32],[.29,.364],[.348,.341],[.52,.507],[.705,.397],[.76,.428],[.93,.268],[1.04,.37]],142,!0,0),_([[-.02,.425],[.09,.446],[.22,.404],[.31,.45],[.42,.485],[.596,.55],[.748,.477],[.77,.494],[.94,.39],[1.1,.41]],105,!0,0),_([[-.1,.39],[.19,.53],[.44,.591],[.6,.55],[.68,.58],[.87,.51],[1.05,.48]],91,!1,.022),_([[-.04,.45],[.15,.565],[.3,.584],[.45,.63],[.645,.647],[.76,.585],[.94,.539],[1.03,.47]],66,!1,.035),_([[-.04,.53],[.15,.592],[.25,.647],[.5,.67],[.74,.65],[.9,.603],[1.03,.59]],46,!1,.047);let N=document.createElement("canvas");N.width=r,N.height=o,N.getContext("2d").drawImage(i,0,0);for(let I=Math.floor(S);I<o;I+=2){let E=I-S,w=E/(o-S);a.drawImage(N,0,S-E*.86,r,2,(v()-.5)*w*28,I,r,2),a.fillStyle="rgba(240,240,240,"+(.41-.09*w)+")",a.fillRect(0,I,r,2);for(let O=0;O<7;O++){let k=v()*r;u(k,I,k+v()*r*.14,I,"#ffffff42",1+v())}let F=(.11+.42*w)*r*v()**2;u(L-F*.5+(v()-.5)*r*.08,I,L+F*.47,I,"#ffffffaa",v()*2)}for(let I of[0,1]){let E=I*r,w=I?-1:1,F=I?.94:.87;d([[E,o*F],[E+w*r*.42,o],[E,o]],"#292929");for(let O=0;O<74;O++){let k=v()**2*.42;y(E+w*k*r,o*(F+(1-F)*k/.42)+.026*o,(.1+.36*v()**3)*o*(1-k/.42),b(26+Math.round(v()*22)))}}let B=a.createLinearGradient(0,o*.8,0,o);B.addColorStop(0,"#12121200"),B.addColorStop(1,"#12121299"),a.fillStyle=B,a.fillRect(0,.8*o,r,o*.2)}let l=new Ci(i);return l.anisotropy=4,l.colorSpace=vn,l}function Rh(n,t){let e=Array(10).fill(!1),i=-1,s=!1,r=(P,z)=>'<button class="secondary" id="'+P+'">'+z+"</button>",o=(P,z)=>'<button class="primary full" id="'+P+'">'+z+"</button>";function a(){let P=_a(m),z=P.optimum.toFixed(2),U=m.pitch===P.optimum,tt=P.mb>=1e3?(P.mb/1e3).toFixed(2)+" GB":P.mb.toFixed(1)+" MB";return'<div id="advice" class="box '+(P.heavy?"warn":"")+'"><div class="between"><b>'+P.level+"</b>"+(U?"<b>Recommended</b>":'<button class="link" id="recommend">Use '+z+" mm</button>")+"</div><p>"+z+" mm is suggested for this nozzle and picture type. "+(P.ratio>1.01?P.ratio.toFixed(1)+"\xD7 as many samples selected. ":"")+(P.heavy?"Large meshes can take minutes to export and slice. A finer grid does not guarantee more printable detail.":"Adjust spacing without changing layer height.")+"</p><details><summary>Size and memory estimate</summary>"+ft("Dense surface STL",tt)+ft("Working memory scale",P.mem>=1e3?(P.mem/1e3).toFixed(2)+" GB":P.mem+" MB")+dt("Planning estimates for the picture only. Assumes two triangles per grid cell and 80\u2013115 bytes per sample plus 48 MB. Compact can reduce triangles. Compression, colour, supports and the browser affect actual size and peak memory.")+"</details></div>"}let l=()=>'<div class="box warn"><b>Before fitting the light</b><p>'+(_.tea?_n:Oi)+"</p></div>";function c(){let P=As(m),z=e.filter(Boolean).length;return mt("Assembly checklist","Exploded \u2197","explode")+dt("Select a step to see the relevant view. Tick each step as you go. Save records your checklist in the design file.")+'<div class="meter"><div style="width:'+z*10+'%"></div></div>'+ft("Completed",z+" / 10")+'<div class="buildlist">'+P.map(([U,tt,ut],Lt)=>'<div class="step '+(i===Lt?"chosen":"")+'"><div class="row"><input type="checkbox" data-check="'+Lt+'" aria-label="Complete '+U+'" '+(e[Lt]?"checked":"")+'><button data-step="'+Lt+'"><span>'+String(Lt+1).padStart(2,"0")+"</span> "+U+"</button></div>"+(i===Lt?"<p>"+ut+"</p>":"")+"</div>").join("")+"</div>"+o("getManual","Illustrated build guide \u2193")+ht(r("getParts","Parts CSV \u2193"),r("notes2","Text notes \u2193"))+"<details><summary>Bill of materials</summary>"+ws(m).map(([,U,tt,ut])=>"<p><b>"+U+" \xD7 "+tt+"</b><br>"+ut+"</p>").join("")+"</details>"+ft("Lighting",globalThis.Wind.label(_.route))+l()}function p(P,z,U=!0){clearTimeout(Y);let tt=f("task");tt.hidden=!1,f("job").textContent=P,f("bar").value=z,f("percentage").textContent=z+"%",f("cancel").hidden=!U,z===100&&(Y=setTimeout(()=>tt.hidden=!0,2500))}function g(P,z){Ct(P,z),p("Download ready \xB7 "+(z.size>999999?(z.size/1e6).toFixed(2)+" MB":Math.ceil(z.size/1e3)+" KB"),100,!1)}let h=()=>new Promise(P=>requestAnimationFrame(()=>setTimeout(P,0)));async function x(P){if(k)return;let z=k={terminate(){}};Yt(),p("Preparing download",10);try{if(await h(),k!==z)return;let U=Ve[m.shape],tt,ut=globalThis.I18n?.lang&&globalThis.I18n.lang!=="en"?globalThis.I18n:null;switch(P){case"getParts":tt=[U+"_Parts.csv",ut?ut.table(sr(m)):sr(m),"text/csv;charset=utf-8"];break;case"getManual":tt=[U+"_Build_Guide.html",ut?ut.page(va(m,Ts(m),e)):va(m,Ts(m),e),"text/html;charset=utf-8"];break;case"notes2":tt=[U+"_Assembly.txt",ut?ut.doc(Ts(m)):Ts(m),"text/plain;charset=utf-8"];break}if(p("Preparing "+tt[0],85),await h(),k!==z)return;R(),g(tt[0],new Blob([tt[1]],{type:tt[2]}))}catch(U){R(),xt(U.message)}}let f=P=>n.getElementById(P),v=f("panel"),u=(P,z,U)=>Math.max(z,Math.min(P,U)),d=P=>P?" selected":"",A=P=>P?' class="active" aria-pressed="true"':' aria-pressed="false"',b=P=>JSON.parse(JSON.stringify(P)),S=()=>b(wn),L=!1,m=S(),T=0,D=0,H=!0,y=null,_,N,B,I="",E={},w="",F=!1,O,k,G,Y,lt=0;try{N=Ah(f)}catch(P){f("alert").textContent="The 3D preview could not start in this browser. File exports still work.",f("alert").hidden=!1,console.warn(P)}let ot={...Object.fromEntries(Object.entries(globalThis.Wind.limits).filter(([,P])=>P.length===3)),...globalThis.Wind.stripLimits,teaD:[30,48,.1],teaGap:[8,44,1],clipStep:[24,90,1],clipLift:[.15,1.2,.01],grip:[.1,.65,.01],baseWidth:[72,100,1],baseDepth:[50,120,1],baseRise:[40,95,1],branch:[30,90,1],stem:[10,23,1],lean:[-24,24,1],bend:[12,100,.5],length:[50,1e4,1],cyan:[.5,1.6,.05],magenta:[.5,1.6,.05],yellow:[.5,1.6,.05],dimmer:[1,10,1],customCut:[.01,350,.01],blend:[0,1,.02],exposure:[.45,1.65,.05],scatter:[0,1,.02],w:[80,350,.1],h:[80,350,.1],d:[80,350,.1],diam:[80,350,.1],tall:[80,350,.1],lo:[.5,1.65,.05],hi:[1.5,4,.05],edge:[1.15,3.8,.05],band:[2,12,.1],ink:[.45,1.8,.05],texture:[.6,1.35,.05],fit:[.22,.4,.01],zoom:[1,5,.05],dx:[-1,1,.01],dy:[-1,1,.01],brightness:[-.5,.5,.01],contrast:[.2,2.4,.02],gamma:[.4,2.6,.02]},X={standInk:[1,2,3],routing:[0,1,2,3,4],axis:[0,1,2],wireHold:[0,1,2],join:[0,1],fastener:[0,1],mounts:[0,1,2,3],kit:[0,1,2],teaCount:[0,1,2,3,4],look:[0,1,2],shape:[0,1,2],stand:[0,1,2,3,4,5,6,7,8,9,10,11],grain:[0,1,2],colour:[0,1],style:[0,1,2,3,4,5],pin:[2,3,4],tide:[2,3,4],wood:[0,1,2],metal:[0,1,2],marble:[0,1,2],rotation:[0,90,180,270],gap:[6,7.5],pitch:[.06,.08,.1,.12,.15,.2,.22,.3,.4,.42],nozzle:[.2,.4],cut:[10,25,50]},ct=["brightness","contrast","gamma","invert","mirror","rotation","dx","dy","zoom"],_t=[["Graphite","#293446","#f7f6f2","#8391a7","#ffffff"],["Porcelain","#f7f6f2","#293446","#8391a7","#ffffff"],["Jade","#14343a","#e8b974","#448c82","#fbf7eb"],["Clay","#583d40","#f5b889","#be6751","#fffaf1"],["Linen","#e1d6c1","#203b45","#b56b38","#ffffff"],["Night","#1c2036","#80dbc7","#465190","#fafaff"],["Plum","#392337","#edbc86","#985173","#fff7f2"],["Ink","#242728","#a9b5b8","#585d5e","#f8f6ec"]];function xt(P,z=!1){f("toast").hidden=!P,f("toast").firstElementChild.textContent=P,f("cancel").hidden=!z,z||setTimeout(()=>f("toast").hidden=!0,4700)}function Ct(P,z){let U=document.createElement("a");U.href=URL.createObjectURL(z),U.download=P,document.body.appendChild(U),U.click(),U.remove(),setTimeout(()=>URL.revokeObjectURL(U.href),9e4)}function Tt(){if(F||!y?.parts?.length)return null;let P=[1/0,1/0,1/0],z=[-1/0,-1/0,-1/0];for(let U of y.parts)for(let{v:tt,t:ut}of U.pieces){let Lt=0;for(let zt of ut)zt>=Lt&&(Lt=zt+1);let It=tt.length/Lt;for(let zt=0;zt<Lt;zt++)for(let $t=0;$t<3;$t++){let te=tt[zt*It+$t];te<P[$t]&&(P[$t]=te),te>z[$t]&&(z[$t]=te)}}return z.map((U,tt)=>U-P[tt])}let Ft=()=>({p:m,d:_,size:Tt(),housing:st(),busy:!!k,problem:!F&&!!(w||y?.issues?.length)}),At=t?()=>t(Ft()):da(Ft,Ct);function Pt(){m=Ul(m),m.manualCut&&(m.cut=Ae(m.customCut)),m.compact||(m.cluster=!1),m.shape===2&&(m.band=Math.max(5,m.band)),m.colour&&m.shape===2&&(m.colour=0,m.vertical=!0,m.brace=!0,m.pitch=m.nozzle===.2?.12:.2,xt("Luna prints upright. The photo is preserved in monochrome.")),m.colour&&(m.vertical=!1,m.brace=!1),m.pitch=Math.max(.06,m.pitch),m.colour&&(m.lo=Math.max(m.lo,m.shape===2?1.5:1),m.edge=Math.max(m.edge,m.lo),m.hi=Math.max(m.lo+.4,m.hi)),m.hi=Math.max(m.hi,m.lo+.25),_=ve(m),D=pa(D,!!_.tea,_.tube)}function V(P){let z=Ot(P),U;do U=z.next();while(!U.done);return U.value}let ie=new Image;ie.onload=()=>{let P=ie.naturalWidth/3,z=ie.naturalHeight/3;for(let[U,tt,ut,Lt]of[[0,2,2,1],[1,0,1,1],[2,0,0,3]]){let It=document.createElement("canvas");It.width=Math.round(Lt*P)-10,It.height=Math.round(z)-10,It.getContext("2d").drawImage(ie,5+tt*P,5+ut*z,It.width,It.height,0,0,It.width,It.height),E[U]=It}!I&&y&&Et()},ie.src="data:image/webp;base64,LUMA_ART_WEBP";function*Ot(P){let{m:z,n:U}=m.colour?En(m,P):xn(m,P),tt=z+1,ut=U+1,Lt=m.colour?new Uint8Array(3*tt*ut):null;if(!I){let qt=String(m.shape);E[qt]||(E[qt]=Ch(...[[109,153],[165,165],[545,156]][m.shape],null).image),B=E[qt]}let It=document.createElement("canvas"),zt=new Uint8Array(tt*ut),$t=P&&T===1&&f("thumb"),te,se=P?tt:Math.min(tt,4096),ke=P?ut:Math.min(ut,1024);for(let qt=0;qt<ut;qt+=ke)for(let pe=0;pe<tt;pe+=se){let Qe=It.width=Math.min(tt-pe,se),pn=It.height=Math.min(ut-qt,ke),Ue=It.getContext("2d",{willReadFrequently:!0});Ue.fillStyle="white",Ue.fillRect(0,0,tt,ut);let li=B.width,ci=B.height,ys=m.rotation%180!==0,vs=ys?ci:li,Rl=ys?li:ci,js=Math.max(tt/vs,ut/Rl)*m.zoom;Ue.translate(tt/2-pe+m.dx*(vs*js-tt)/2,ut/2-qt+m.dy*(Rl*js-ut)/2),m.mirror&&Ue.scale(-1,1),Ue.rotate(m.rotation*Math.PI/180),Ue.scale(js,js),Ue.imageSmoothingQuality="high",Ue.drawImage(B,-li/2,-ci/2),te=Ue.getImageData(0,0,Qe,pn);let Wn=te.data;for(let Sn=0,oa=0;oa<pn;oa++)for(let Pl=0,Ni=(qt+oa)*tt+pe;Pl<Qe;Pl++,Sn+=4,Ni++){let tn=(.2126*Wn[Sn]+.7152*Wn[Sn+1]+.0722*Wn[Sn+2])/255;if(tn=u(.5+(tn-.5)*m.contrast+m.brightness,0,1)**(1/m.gamma),m.invert&&(tn=1-tn),zt[Ni]=Math.round(255*tn),Lt){let Ph=Ni/(tt*ut)<.47,Il=Ph?[.53,.81,1]:[.24,.7,.69],Ih=u(1.7*tn-.45,0,1);for(let mn=0;mn<3;mn++){let hi=I?Wn[Sn+mn]/255:tn*(Il[mn]+(1-Il[mn])*Ih);if(!I&&tn>.69){let Ll=u((tn-.69)/.12,0,1);hi=hi*(1-Ll)+Ll*(tn*[1,.88,.67][mn]+(tn-.69)*[0,.25,.49][mn])}I&&(hi=u(.5+(hi-.5)*m.contrast+m.brightness,0,1)**(1/m.gamma),m.invert&&(hi=1-hi)),Lt[3*Ni+mn]=Math.round(u(hi,0,1)*255),Wn[Sn+mn]=Lt[3*Ni+mn]}}else $t&&(Wn[Sn]=Wn[Sn+1]=Wn[Sn+2]=zt[Ni])}P||(yield(qt*tt+pn*(pe+Qe))/(ut*tt))}if($t){$t.width=tt,$t.height=ut;let qt=$t.getContext("2d");qt.putImageData(te,0,0),_.circle&&(qt.globalCompositeOperation="destination-in",qt.beginPath(),qt.arc(tt/2,ut/2,tt/2,0,2*gn),qt.fill());let pe=m.colour?1:m.band*tt/_.lightWidth;qt.globalCompositeOperation="source-over",qt.strokeStyle="#e6be78",qt.lineWidth=1.6,_.circle?(qt.beginPath(),qt.arc(tt/2,ut/2,tt/2-pe,0,2*gn),qt.stroke()):qt.strokeRect(_.tube?-4:pe,pe,_.tube?tt+8:tt-2*pe,ut-2*pe)}return{w:tt,h:ut,p:zt,rgb:Lt}}let Ht=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));function Et(P=!1){if(!y||F||w){T===1&&V(!0);return}let z=V(!0);try{N?.show(m,y,D,H,z,P)}catch(U){console.error(U),xt("Preview failed. "+U.message)}}function Yt(){At(),f("save").disabled=!!k,f("panel").inert=!!k,f("tabs").inert=!!k;for(let U of["reset","load","printFiles","guide","check"])f(U).disabled=!!k;let P=w||y?.issues?.join(" \xB7 "),z=_.cutError;f("status").className="status "+(F?"wait":P||z?"error":""),f("sceneWait").hidden=!F,f("status").querySelector("span").textContent=F?"Checking part fit\u2026":P?"Check the layout before printing":z?"Review the light fit":y.checks+" fit checks \xB7 No overlaps found";for(let U of n.querySelectorAll("[data-dl]"))U.disabled=!!k||L&&["stl","3mf","picture","photo3mf","proof"].includes(U.dataset.dl)||!!z&&["3mf","frame","stl"].includes(U.dataset.dl)||(F||!!P)&&!["test","picture"].includes(U.dataset.dl);f("checks")&&(f("checks").textContent=F?"Rebuilding geometry\u2026":P||z||y.parts.length+1+" printable parts. "+y.checks+" pair checks passed. "+(_.tea?"Includes the stand, lights and picture envelope. Test the slot and stability on a print.":"Includes housing, light and cable and picture envelope. Test cable bends, adhesive and snap forces on a print."))}function kt(){clearTimeout(lt),O?.terminate(),F=!0,w="",Yt(),lt=setTimeout(()=>{let P=O=new Worker(Ht);function z(U){O===P&&(P.terminate(),O=null,F=!1,w=U.error||"",y=U.data||null,w?xt(w):Et(!0),Yt(),At())}P.onmessage=U=>z(U.data),P.onerror=U=>z({error:U.message||"Geometry worker stopped. Open the saved file in a desktop browser."}),P.postMessage({kind:"show",p:m})},95)}function R(){k?.terminate(),k=null,f("task").hidden=!0,Yt()}async function M(P){if(k)return;let z=k=new Worker(Ht);Yt(),p(P==="save"?"Collecting settings":"Preparing export",2),z.onmessage=({data:U})=>{if(k===z){if(U.status){p(U.status,U.progress);return}R(),U.error?xt(U.error):g(U.name,U.file)}},z.onerror=U=>{k===z&&(R(),xt(U.message||"Export failed. Try a coarser image spacing."))};try{if(await h(),k!==z)return;if(P==="save"){z.postMessage({kind:P,p:m,photo:I,checks:e,waitingForPhoto:L});return}let U=null;if(!["test","frame","standmf","stand"].includes(P)&&!(P==="3mf"&&m.colour)){let tt=Ot(!1);for(;;){let ut=tt.next();if(ut.done){U=ut.value;break}if(p("Sampling image",Math.round(3+9*ut.value)),await h(),k!==z)return}}z.postMessage({p:m,img:U,kind:P,lang:globalThis.I18n?.lang,slicer:globalThis.LumaSettings.slicer},U?[U.p.buffer,...U.rgb?[U.rgb.buffer]:[]]:[])}catch(U){k===z&&(R(),xt(U.message))}}function Z(){f("return").hidden=D===0,f("light").hidden=![0,1,4,6,7].includes(D),f("views").innerHTML=fa(!!_.tea,_.tube).map(([U,tt])=>'<button data-mode="'+U+'"'+A(D===U)+">"+tt+"</button>").join(""),f("tabs").innerHTML=tr.map(([U,tt])=>'<button data-tab="'+U+'" aria-pressed="'+(T===U)+'"'+A(T===U)+">"+globalThis.LumaSettings.icon(globalThis.LumaSettings.sections[tr.findIndex(([ut])=>ut===U)][0])+"<span>"+tt+"</span></button>").join(""),f("eyebrow").textContent="0"+(m.shape+1)+"   /   "+["RECTANGLE","CIRCLE","CYLINDER"][m.shape],f("family").textContent=Ve[m.shape]+"  \xB7  "+Ye[m.style],f("light").setAttribute("aria-pressed",String(H)),f("light").lastElementChild.textContent=H?"Lamp on":"Lamp off";let P=st(),z=[["Assembled lamp",_.tube?"The wraparound picture slides over a separate opal sleeve under the cap.":"Lift the lamp out of its stand and release the snap bezel to change your picture."],["The display side",_.tube?"The picture wraps once around the tower. Its seam faces the back.":"A fixed border locates the picture. Resizing changes the viewing area while preserving the thickness and snap fit."],m.fastener?["Five recessed M3 screws",_.tube?"Lift the lamp from its stand to access the screws underneath. The cable cover separates from the light tower.":"The screws engage heat-set inserts in the lighting housing."]:["Snap-in cover",_.latches.length+" release windows. Unplug the lamp and gently press each tab inwards while lifting the edge."],["Inside \xB7 USB lighting",globalThis.Wind.label(_.route)+" \xB7 "+globalThis.Wind.details(_.route)+" The teal cable leaves through the bottom of the cover and runs back through the stand."],["Light placement",globalThis.Wind.label(_.route)+(m.kit?" \xB7 Check the plug and cable bend before fixing the disc.":_.tube?" \xB7 Start with the USB end at the foot and wrap upwards.":" \xB7 Follow the layout in Light. "+globalThis.Wind.details(_.route))],["Bottom exit","Align the open 7.2 mm bottom notch with the recessed stand groove. Test the actual lead and allow slack. The plug stays outside."],["Assembly order",_.tube?"Remove the cap, lift off the picture and then the diffuser. Both sleeves are shown beside the tower for clarity.":"From left to right, the removable back, light well, opal plate, picture and snap bezel. The stand lifts off independently."],["Picture relief",H?"Simulated backlight through the relief and "+(m.colour?"CMY layers. ":"white filament. ")+"LED placement and scattering affect brightness. Switch off to inspect the surface.":"Drag to see the modeled height changes. Switch on the light to simulate transmission through the same relief."],["Picture on the bed",_.tube?"The sleeve stands on its full circular edge. Check a brim in your slicer.":m.colour?"Print flat. Slot 1 is white, followed by cyan, magenta and yellow. Use the picture 3MF for the colour layers.":m.vertical?m.brace?"Gold marks the removable print aids. They print in the same filament as the picture.":"Upright without braces. Add your own support in the slicer.":"The smooth side rests on the bed. The image relief faces up."],[(_.tube?nn:en)[m.stand]+(_.tube?" base":" stand"),Bt()+" Drag to rotate. Select Lamp to return."]][D];_.tea&&D!==7&&D!==8&&(z=[D===9?"LED tea-light "+(_.tube?"base":"stand"):m.frame?"Open-frame picture":"Frameless picture",(m.frame?"The open frame sits in its matching tea-light stand.":_.tube?"The sleeve sits in a ring seat around the lights.":"The picture stands in a 9 mm slot in front of the lights.")+" "+_.route.name+". "+_n]),f("viewTitle").textContent=z[0],f("caption").textContent=z[1],f("metric").textContent=_.tea?nt()+" mm":D===9?"Fits "+P+" mm":(D>=7?nt():P)+" mm"}function st(){return(_.round?"\xD8 ":"")+[2*_.A,..._.round?[]:[2*_.B],_.tube?_.zt+3.75:_.F].map(Ae).join(" \xD7 ")}function nt(){return(_.round?"\xD8 ":"")+_.w+(_.circle?"":" \xD7 "+_.h)}let J=(P,z,U)=>'<button data-key="'+P+'" data-val="'+z+'"'+A(m[P]===z)+">"+U+"</button>",gt=(P,z,U=tt=>tt)=>'<div class="segment">'+z.map(tt=>J(P,tt,U(tt))).join("")+"</div>";function rt(P,z,U="mm"){let[tt,ut,Lt]=ot[P];return P==="band"&&_.tube&&(tt=5),"<label>"+z+'<div class="num"><input type="number" id="'+P+'" min="'+tt+'" max="'+ut+'" step="'+Lt+'" value="'+m[P]+'"><span>'+U+"</span></div></label>"}let ht=(...P)=>'<div class="two">'+P.join("")+"</div>",pt=(P,z)=>'<label class="field"><span>'+z+'</span><input type="range" id="'+P+'" min="'+ot[P][0]+'" max="'+ot[P][1]+'" step="'+ot[P][2]+'" value="'+m[P]+'"><output id="o'+P+'">'+m[P]+"</output></label>",it=(P,z,U,tt=ut=>ut)=>'<label class="field">'+U+'<select id="'+P+'">'+z.map(ut=>'<option value="'+ut+'"'+d(m[P]===ut)+">"+tt(ut)+"</option>").join("")+"</select></label>",ft=(P,z)=>'<div class="result"><span>'+P+"</span><b>"+z+"</b></div>",mt=(P,z,U)=>'<div class="between"><h3>'+P+"</h3>"+(z?'<button class="link" id="'+U+'">'+z+"</button>":"")+"</div>",dt=P=>'<p class="note">'+P+"</p>",St=(P,z,U=!1)=>'<button class="full '+(U?"primary":"secondary")+'" data-dl="'+P+'">'+z+" \u2193</button>",Xt=(P,z)=>'<label class="checkline"><input type="checkbox" id="'+P+'" '+(m[P]?"checked":"")+">"+z+"</label>";function Wt(){let P=ui(m);return P.large?'<div class="box warn"><b>Large build volume required</b><br>Some parts may exceed 256 mm. Check width, depth and height on your printer. The kit keeps full size and supplies one 3MF per part in a ZIP. No tiling or scaling. Very fine photo grids can use several GB of memory.</div>':P.near?'<div class="box warn">Check the space for brims, supports and the purge tower in your slicer.</div>':""}function Bt(){return m.stand===11?_.tube?"Low rounded ring with a rear cable exit. Test balance with the actual lamp.":"Minimal \xB7 "+Ae(_.circle?1.3*_.A:1.97*_.A)+" mm wide \xD7 "+Ae(Math.max(_.F+10,(_.h+26)*.272))+" mm deep. A recessed seat and bottom cable groove keep the profile low. Test stability with the installed cable.":m.stand>=8?["A slim plinth and recessed foot create a fine shadow line.","The trunk divides into branches beneath the seat. Adjust their spread and lean.","A sculpted stem rises into the cradle. Adjust the height, thickness and lean."][m.stand-8]+" Check balance at the chosen dimensions.":(_.tube?["A low ring seats the cable base.","Three splayed legs under one ring.","Eight open arches run around the base.","A continuous hourglass profile.","Diagonal struts form an open lattice.","Twelve swept vanes link two rings. Check bridges below the upper ring.","A ripple of vertical fins around a flared foot.","Two tilted rings cross over a recessed drum. Use local supports under the rings."]:["A continuous shallow groove runs along the rounded base.","Two separate angled feet. Fit one under each side.","The arch supports the lamp in a saddle across its crown.","A flared pedestal cups the lower edge.","The crossed beams terminate in slotted tips.","The lamp drops directly into the oval. Check support under the upper curve.","The grooved fins support the lamp directly.","Slide the edge into the crescent with its long arm opposite the cable exit."])[m.stand]}function W(){let P=_.tube?["M4 23H56V29H4Z","M4 9H56V14H4ZM12 14L7 29H15L20 14M40 14L45 29H53L48 14","M4 29V8H56V29H51V22A8 8 0 0 0 35 22V29H25V22A8 8 0 0 0 9 22V29Z","M4 4H56V9Q29 19 53 26V29H7V26Q31 19 4 9Z","M4 6H56V10H4ZM4 26H56V30H4ZM4 10L18 26L30 10L42 26L56 10H51L42 20L30 6L18 20L10 10Z"]:["M3 23H57V29H3ZM12 16H19V23H12ZM41 16H48V23H41Z","M14 11H22L15 29H4ZM46 11H38L45 29H56Z","M3 29C6 0 54 0 57 29H50C44 8 16 8 10 29Z","M10 6H50V11Q30 18 51 26V29H9V26Q30 18 10 11Z","M5 6H16L55 29H44ZM55 6H44L5 29H16Z"];return P.push(..._.tube?["M4 5H56V9H4ZM4 26H56V30H4ZM6 26L15 9H21L12 26ZM20 26L29 9H35L26 26ZM34 26L43 9H49L40 26Z","M4 5H56V9H4ZM4 26H56V30H4Z"+Array.from({length:8},(z,U)=>"M"+(7+U*6)+" 9q"+(U<4?5:-5)+" 9 0 17h3q"+(U<4?5:-5)+" -8 0 -17Z").join(""),"M6 5H54V8H6ZM6 26H54V29H6ZM2 9L55 26L57 23L4 6ZM2 23L55 6L57 9L4 26Z"]:["M4 27H56V30H4ZM9 20C6 3 57 -1 51 15C46 28 11 32 9 20ZM16 19C17 26 44 20 44 13C44 6 15 11 16 19Z","M4 27H56V30H4Z"+[9,15,22,17,11,8,12,22,19,12].map((z,U)=>"M"+(5+5*U)+" 27v-"+z+"h3v"+z+"Z").join(""),"M6 2Q0 24 11 30H56V26C23 26 10 20 6 2Z"]),P.push("M3 21H57V27H3ZM7 28H53V30H7ZM9 18H51V20H9Z","M4 28H56V31H4ZM26 29L28 18 11 8H17L29 14 29 6H32L33 13 43 7H50L33 18 34 29ZM14 28L27 22 28 25 21 29ZM41 29L32 24 33 21 49 29Z M8 4H52V7H8Z","M4 28H56V31H4ZM12 5H48V8C32 9 44 21 48 27H12C30 24 36 11 12 8Z"),P.push("M5 19H55Q58 19 58 22V28H2V22Q2 19 5 19Z"),'<div class="stands">'+P.map((z,U)=>J("stand",U,'<svg viewBox="0 0 60 34"><path fill="currentColor" d="'+z+'"/></svg>'+(_.tube?nn:en)[U])).join("")+"</div>"}function wt(){return globalThis.LumaSettings.colourControls(m,{heading:P=>mt(P,"Reset","resetColour"),segments:(P,z)=>gt(P,z.map(([,U])=>U),U=>z.find(([,tt])=>tt===U)[0]),range:(P,z)=>P==="pitch"?it(P,X.pitch,z,U=>U.toFixed(2)+" mm"):pt(P,z),checkbox:Xt,note:dt,proof:'<div class="box"><b>Try all three on one strip</b>'+St("proof","Colour test strip \xB7 3MF")+"</div>"})}function $(){return mt("Choose picture type","Reference settings","preset")+'<div class="segment">'+J("colour",0,"Monochrome")+(_.tube?'<button disabled title="Colour needs a flat print">Full colour</button>':J("colour",1,"Full colour"))+"</div>"+(m.colour?wt():dt(_.tube?"Luna prints upright in monochrome. Choose Halo or Orbit for flat colour printing.":"Print upright with removable braces or choose flat below."))}function at(){return'<div id="photoBar"><button class="secondary" id="seeRelief">See relief</button><button class="secondary" id="litPhoto">Backlit</button></div><details><summary>Backlight simulation</summary>'+pt("exposure","Intensity")+pt("scatter","Scattering")+dt("Preview only. Light passes through the modelled thickness and pigment layers. Actual results vary with filament, LEDs and diffuser.")+"</details>"}function vt(){return mt("Picture setup","Print view \u2197","bed")+(_.tube?dt("Upright on the bottom ring. Check brim and seam placement."):m.colour?dt("Flat \xB7 0.10 mm colour layers. The 0.2 mm profile requests 0.04 mm layers in the upper white region. Confirm the override in the slicer."):gt("vertical",[!0,!1],P=>P?"Vertical":"Flat")+(m.vertical?Xt("brace","Include four removable braces")+dt("0.12 mm layers \xB7 full infill. Remove the braces after printing."):""))}function bt(){return mt("File size")+gt("compact",[!0,!1],P=>P?"Compact":"Original")+dt(m.compact?"Keeps the selected sample spacing. Straight sections use fewer triangles, with up to 0.01 mm height error at skipped samples along each row or column.":"Uses the Studio 6 triangulation. Large files can take longer to open and slice.")+(m.colour&&m.compact?Xt("cluster","Group colour dots for smaller files")+dt(m.cluster?"Nearby patches share a dither threshold. Small dots may merge and grain may change. Check the sliced colour layers for gaps. The white relief stays the same.":"Standard colour keeps every pigment patch. Grouping dots changes the colour pattern and can reduce slicing time."):"")}function Qt(){return globalThis.LumaSettings.slicer==="stl"&&!m.colour?"":St("photo3mf",m.colour?globalThis.LumaSettings.slicer==="stl"?"Colour picture set (ZIP)":"CMY + white picture 3MF":"Monochrome picture 3MF",!0)}function ae(){return'<div class="printSections" role="group" aria-label="Print sections"><button id="printDownloads" aria-pressed="'+!s+'">Print files</button><button id="printAssembly" aria-pressed="'+s+'">Assembly</button></div>'}function Zt(P=!1){let z=P?0:v.scrollTop,U=P?[]:[...v.querySelectorAll("details[open] summary")].map(It=>It.textContent);Z();let tt=xn(m,!1),ut=He(m),Lt="";if(T===0){let It=['<rect x="11" y="3" width="25" height="32" rx="4"/><rect x="15" y="7" width="17" height="24" rx="1"/>','<circle cx="23.5" cy="19" r="16"/><circle cx="23.5" cy="19" r="12"/>','<ellipse cx="23.5" cy="7" rx="13" ry="4"/><path d="M10.5 7v24c0 6 26 6 26 0V7M10.5 26c0 6 26 6 26 0"/>'];Lt=(t?"":mt("Lamp shape")+'<div class="cards">'+Ve.map((zt,$t)=>J("shape",$t,'<svg viewBox="0 0 47 41" fill="none" stroke="currentColor" stroke-width="1.7">'+It[$t]+'<path d="M12 38h23" stroke-width="2" stroke-linecap="round"/></svg>'+zt+"<small>"+["Rectangle","Circle","Cylinder"][$t]+"</small>")).join("")+"</div><hr>")+mt("Lithophane size",_.round?"":m.lock?"Unlock ratio":"Lock ratio","lock")+(_.tube?ht(rt("diam","Edge diameter"),rt("tall","Height")):_.circle?'<div class="two">'+rt("d","Diameter")+"<div>"+dt("The image crops to a circle.")+"</div></div>":ht(rt("w","Width"),rt("h","Height")))+(_.cutError?'<div class="box warn">'+_.cutError+' <button id="cutEdit" class="link">Edit light \u2198</button></div>':"")+dt("80\u2013350 mm per picture dimension."+(_.tea?"":" The bottom cable exit stays the same size."))+'<div class="box">'+(_.tea?ft("Frame",m.frame?"Open \xB7 M3 screws":"None \xB7 frameless"):ft("Housing, no stand",st()+" mm"))+ft("Picture edge",m.edge+" mm")+(_.tube?ft("Wrap length",Ae(_.lightWidth)+" mm"):"")+"</div>"+Wt()+(_.tea?"":Je())+mt("Lighting","Change lighting \u2197","cutEdit")+dt(globalThis.Wind.label(_.route))+mt("Stand","Edit stand \u2197","standSettings")+dt(_.tea?_.tube?"LED tea-light ring base":"LED tea-light stand":(_.tube?nn:en)[m.stand])+"<hr>"+mt("Your lithophane","Edit photo \u2197","edit")+'<button class="upload full" id="pick">'+(I?"Replace photo":"Add your own photo")+"</button>"+(_.tea?"":"<details><summary>Light and cable fit</summary>"+Gn()+"</details>")}else if(T===1)Lt=mt("Picture",I||L?"Use sample":"Reset edits","sample")+'<button class="upload full" id="pick">'+(L?"Choose original photo":I?"Change photo":"Upload a photo")+'</button><canvas id="thumb" aria-label="Cropped image"></canvas>'+$()+at()+dt((_.tube?"Use a panorama. Both sides meet at the back. The sleeve limits outward slopes to reduce overhangs. ":"")+(m.colour?"The crop shows the image inside the border.":"The fine line marks the border. Dark pixels print thicker."))+ye(tt)+"<hr>"+mt("Crop","Reset crop","resetCrop")+pt("zoom","Zoom")+pt("dx","Horizontal")+pt("dy","Vertical")+gt("rotation",X.rotation,It=>It+"\xB0")+'<div class="two">'+["mirror","invert"].map((It,zt)=>'<button data-key="'+It+'" data-val="'+!m[It]+'"'+A(m[It])+">"+["Mirror","Invert tones"][zt]+"</button>").join("")+"</div>"+mt("Image tones")+(m.colour?pt("blend","Colour dither")+dt("Increase to soften colour bands. Reduce for smoother solid areas and smaller files."):"")+pt("brightness","Brightness")+pt("contrast","Contrast")+pt("gamma","Gamma")+"<hr>"+mt("Thickness and border")+ht(rt("lo","Lightest"),rt("hi","Darkest"))+ht(rt("edge","Edge thickness"),rt("band","Flat border"))+dt(_.tea&&m.frame?"The open frame and stand follow the picture size. Reprint matching parts after changing the edge.":_.tea?"The stand seat follows the picture edge thickness. Reprint the stand after changing it.":"The seat follows the edge thickness. Regenerate the light housing and bezel after changing it. Keep the same edge size for interchangeable pictures.")+"<hr>"+vt(),Lt+='<button id="review" class="primary full">Review print files \u2192</button>';else if(T===6)Lt=mt("Stand",D===9?"Show lamp \u2197":"Inspect stand \u2197","isolate")+(_.tea?'<div class="box"><b>'+(_.tube?"LED tea-light ring base":"LED tea-light stand")+"</b><p>"+(m.frame?"The stand seat follows the selected open frame.":_.tube?"The ring seat follows the picture diameter.":"The slot follows the picture width and edge thickness.")+"</p></div>"+dt("The tea-light holder replaces the USB stand. Size it under Shape and place the lights under Lighting.")+'<button class="secondary full" id="cutEdit">Change lighting \u2197</button>':W()+ri()+dt(Bt()))+'<button class="secondary full" id="standFinish">Edit stand finish \u2197</button>';else if(T===2&&_.tea){let It=m.matchBase?0:m.standInk;Lt=mt(m.frame?"Frame and stand colour":"Stand colour")+'<div class="colors">'+[...new Set([...m.frame?[0]:[],It,3])].map(zt=>'<label><input id="col'+zt+'" type="color" value="'+m.cols[zt]+'">'+(zt===3?"Picture":zt===0&&m.frame?It===0?"Frame + stand":"Frame":"Stand")+"</label>").join("")+"</div>"+dt("The tea-light stand uses a plain filament colour. Frame textures and rear-cover settings do not apply.")+dt("Use translucent white for the picture.")}else if(T===2){let It=m.style===1?m.pin:m.style===2?m.tide:1,zt=["","","","wood","metal","marble"][m.style],$t=[m.cols[0],"linear-gradient(0deg,"+m.cols[0]+" 40%,"+m.cols[1]+" 40% 53%,"+m.cols[0]+" 53%)","radial-gradient(130% 85% at 20% 5%,"+m.cols[0]+" 42%,"+m.cols[1]+" 44% 64%,"+(m.tide>2?m.cols[2]:m.cols[0])+" 66% 80%,"+m.cols[0]+" 82%)","repeating-radial-gradient(ellipse at 18% 83%,#af774c 0 2%,#824622 5%,#aa6a39 7%)","linear-gradient(125deg,#526173,#e4e9ec,#798894,#d1d6dc)","linear-gradient(145deg,#e1dfde,#fff 32%,#9fadb9 34%,#fdfcf9 38% 60%,#a7acaf 64%,#dededd 66%)"],te=se=>'<div class="grid">'+se.map(ke=>J("style",ke,'<i style="background:'+$t[ke]+'"></i>'+Ye[ke])).join("")+"</div>";Lt=mt("Colour patterns")+te([0,1,2])+mt("Material finishes")+te([3,4,5])+"<hr>",It>1&&(Lt+=mt("Frame colours")+gt(m.style===1?"pin":"tide",[2,3,4],se=>se+" colours")+dt(It===4?"The fourth accent uses the same filament as the picture and diffuser.":"The picture and diffuser share the light parts swatch below.")),zt&&(Lt+=mt(Ye[m.style]+" texture")+gt("grain",[0,1,2],se=>$s[m.style-3][se])+it("texture",[.65,1,1.35],"Cut depth",se=>["Fine \xB7 up to 0.40 mm","Standard \xB7 up to 0.61 mm","Bold \xB7 up to 0.82 mm"][[.65,1,1.35].indexOf(se)])+Xt("smoothBack","Smooth rear face \xB7 faster slicing")+(_.tube?Xt("smoothCap","Smooth cap face \xB7 faster slicing"):"")+dt(_.tube?"Smooth the cap or rear face independently to speed up slicing. Side texture, fit and photo detail stay the same.":m.smoothBack?"Only the bed-facing side of the cover is smoothed. The rim, sides, stand and picture keep their detail.":"The 3MF uses a 45\xB0 bridge angle on the textured cover and rim or cap. If slicing pauses at 25%, try a smooth rear face.")+"<hr>"+mt(Ye[m.style]+" finish")+gt(zt,[0,1,2],se=>bs[m.style-3][se][0])+Xt("monoView","Use a single custom filament colour")+dt("Custom colour turns off the simulated material and keeps the printed relief.")),zt||(Lt+='<label class="field">Palette<select id="palette"><option value="-1">Choose palette</option>'+_t.map(([se],ke)=>'<option value="'+ke+'">'+se+"</option>").join("")+"</select></label>"),Lt+='<div class="colors">'+[0,1,2,3].filter(se=>se===3||(!zt||m.monoView)&&se<It).map(se=>'<label><input id="col'+se+'" type="color" value="'+m.cols[se]+'">'+["Body","Accent","Outer band",It===4?"Light + stripe":"Light parts"][se]+"</label>").join("")+"</div>"+dt("Use translucent white for the picture and diffuser.")+Xt("matchBase","Match stand to frame")+(m.matchBase?"":it("standInk",[1,2,3],"Stand filament",se=>"Slot "+(se+1)+" \xB7 "+m.cols[se])+(m.standInk>=It&&m.standInk<3?'<label class="field">Stand colour<input type="color" id="col'+m.standInk+'" value="'+m.cols[m.standInk]+'"></label>':"")+dt("Stand uses the selected slot. Shared accents use the same filament."))+'<div class="box">'+ft("Distinct filaments",new Set(ut).size+" of 4")+ft("Frame finish",Ye[m.style])+"</div>"}else T===4?Lt=Gn():T===3&&s?Lt=ae()+c():Lt=ae()+globalThis.LumaSettings.exportCentre("project")+'<button id="printChoice" data-estimate hidden><small>Prefer a finished lamp?</small>Made to order \xB7 <span data-action-text>View estimate</span><span data-price></span> \u2192</button>'+mt("Free DIY print files","Assembly \u2197","showGuide")+'<div id="checks" class="box"></div>'+a()+mt(m.colour?"Full colour \xB7 flat":"Monochrome","Edit photo \u2197","edit")+vt()+bt()+Wt()+Qt()+(globalThis.LumaSettings.slicer==="stl"?"":St("3mf",ui(m).large?"Individual 3MFs \xB7 ZIP":_.tea?m.frame?"Frame + stand"+(m.colour?"":" + picture")+" 3MF":m.colour?"Stand 3MF":"Stand + picture 3MF":m.colour?"Frame, stand and diffuser 3MF":"Lamp + picture 3MF",!0)+(m.colour||_.tea?"":St("frame",ui(m).large?"Frame only \xB7 3MFs in ZIP":"Frame only \xB7 3MF")))+St("stl","Complete STL kit + guide",globalThis.LumaSettings.slicer==="stl")+(_.tea?'<button class="secondary full" data-dl="picture">Picture STL \u2193</button>':ht('<button class="secondary" data-dl="picture">Picture STL \u2193</button>','<button class="secondary" data-dl="test">Fit test \u2193</button>'))+(!_.tea&&m.style>=3?dt(_.tube?"If slicing is slow, use Finish to smooth the cap or rear face.":m.smoothBack?"Smooth rear face enabled.":"Textured cover and rim or cap \xB7 45\xB0 bridge angle in 3MF. For faster slicing, choose Finish \u2192 Smooth rear face."):"")+(ya(m)?dt("The Luna strip tower requests normal supports under the clips in 3MF. Remove them carefully before fitting the strip."):"")+(xa(m)?dt("The Simple stand uses automatic "+(_.tube?"normal":"tree")+" supports in 3MF. Enable supports on the stand when using STL."):"")+mt("Stand only")+(globalThis.LumaSettings.slicer==="stl"?'<button class="secondary full" data-dl="stand">Stand STL \u2193</button>':ht('<button class="secondary" data-dl="standmf">Stand 3MF \u2193</button>','<button class="secondary" data-dl="stand">Stand STL \u2193</button>'))+dt("Check sliced layers for gaps or floating areas. The starting profile uses 256 \xD7 256 mm plates."+(ui(m).large?" Switch to a suitable printer before slicing. Keep the scale at 100%.":"")+" Select your installed printer and filament presets. Check the nozzle, bed, supports and purge tower space in your slicer. No G-code.")+(m.colour?dt("Selected colour profile \xB7 "+Ms[m.look]+". The STL contains only the relief. For colour, open the picture 3MF as a project and keep all parts together. Check that the purge tower and its brim fit on the bed and clear the picture before printing. Slice plate \u2192 Preview \u2192 Filament. Check white at 0.10\u20130.20 mm, then colour where needed at 0.30\u20130.90 mm, then white relief. The frame downloads separately."):"")+dt(_.tea&&m.frame?"Print the frame and stand, fit the inserts and test screw engagement. Check stability before use.":_.tea?"Print the stand and try the picture in its slot. Check stability before use.":"Test the USB lead, stand groove and selected fasteners with the fit samples. Check cable slack, stability and temperature before use.")+ye(tt)+"<hr>"+Gn()+"<hr>"+mt("Assembly notes")+dt(_.tea?(m.frame?"Seat the picture in the open frame, fit the M3 inserts and screws, then lower the frame into the stand. Seat each light in its recess. ":"Lower the picture into the stand and seat each light in its recess. ")+_n:m.fastener?"Five M3 \xD7 10 rear screws and five inserts. Check screw length and head seating. Keep the controller outside the cover.":"Seat the cable first. Press the cover evenly until the side latches engage. Keep the controller outside.")+'<button id="notes2" class="link">Save the build notes \u2193</button>';L&&[0,1,3].includes(T)&&(Lt='<div class="box warn"><b>Design settings loaded</b><p>The preview uses a sample. Choose the original photo to restore the saved crop and tones.</p>'+(T===1?"":'<button id="original" class="link">Choose original photo \u2197</button>')+"</div>"+Lt),T===2&&(Lt=mt("Frame")+gt("frame",[!0,!1],It=>It?"Frame":"Frameless")+dt(m.frame===!1?"Frameless uses LED tea lights. USB lights require a frame.":"The selected frame stays in place when you change lighting.")+"<hr>"+Lt),v.innerHTML=Lt+globalThis.LumaSettings.stepNav(tr,T);for(let It of v.querySelectorAll("details"))U.includes(It.querySelector("summary")?.textContent)&&(It.open=!0);v.scrollTop=z,Kt(),T===1&&V(!0),(y||F||w)&&Yt()}function Kt(){let P=f("sourceNote");if(!P)return;let z=xn(m);if(!I){P.textContent="Sample landscape. Upload your original photo to use all available detail.";return}let U=m.rotation%180!==0?B.height:B.width,tt=m.rotation%180!==0?B.width:B.height,ut=Math.max(z.m/U,z.n/tt)*m.zoom;P.classList.toggle("short",ut>1.003),P.textContent="Photo after crop \xB7 "+Math.round(z.m/ut)+" \xD7 "+Math.round(z.n/ut)+" px. "+(ut>1.003?"The export enlarges the crop. A larger original or less zoom can reveal more detail.":"Your photo covers the export grid.")}function ye(P){let z=X.pitch,U=It=>It.toFixed(2)+" mm"+(It===.06?" \xB7 Finest":It===.08?" \xB7 Very fine":It===.1?" \xB7 Fine":m.colour&&It===.22?" \xB7 Reference":""),tt=P.m*P.n,ut=m.colour?En(m):null,Lt=ut?ir(m,ut)[0]*ut.u/ut.m:0;return mt("Image resolution")+gt("nozzle",[.4,.2],It=>It.toFixed(1)+" mm nozzle")+it("pitch",z,"Sample spacing",U)+'<div class="box hdBox"><div class="result"><span>'+(m.colour?"Colour grid":"Export grid")+'</span><span id="exportGrid" class="gridValue">'+P.m+" \xD7 "+P.n+"</span></div>"+ft("Image samples",(tt/1e6).toFixed(2)+" million")+(ut?ft("Colour patch","\u2248 "+Lt.toFixed(2)+" mm"):"")+ft("Effective spacing","\u2248 "+P.step.toFixed(3)+" mm")+'<p id="sourceNote"></p>'+(m.colour?'<button class="link" id="inspectBtn">Inspect at full resolution \u2197</button>':"")+"</div>"+(T===1?a():"")+dt("0.06 mm is the finest image spacing. Layer height is separate."+(m.colour?" The white relief uses the full grid. Colour samples are grouped so the nozzle can print small patches.":"")+(tt>35e5?" Large files can take several minutes to build and slice.":""))+(m.nozzle===.2?Xt("x1","X1 Carbon \xB7 PLA Basic reference profile"):"")+(m.nozzle!==.2||!m.x1?dt("X1 Carbon \xB7 Generic PLA. Select your printer and filament before slicing."):"")}function Le(){return'<div class="segment">'+[0,1,2].map(P=>m.frame===!1&&P<2?'<button disabled title="USB lights require a frame">'+["USB strip","USB puck"][P]+"</button>":J("kit",P,["USB strip","USB puck","LED tea light"][P])).join("")+"</div>"}function Hn(){return mt("Lighting")+Le()+'<div class="box warn"><b>'+(m.frame?"Open frame \xB7 LED tea light":"Frameless \xB7 LED tea light")+"</b><p>"+_n+"</p></div>"+dt(m.frame?"The open frame holds the picture with M3 screws. No USB cover or cable. The tea-light stand fits the frame.":"No frame, cover or cable. The picture stands directly in "+(_.tube?"a ring seat":"a 9 mm slot")+" in front of the lights. Add a frame under Shape to use USB lighting.")+mt("LED tea lights")+gt("teaCount",[0,1,2,3,4],P=>P||"Auto")+dt(_.cutError||_.tea.count+" LED tea light"+(_.tea.count===1?"":"s")+" \xB7 "+_.tea.max+(_.tea.max===1?" fits":" fit")+" by width."+(_.tea.clipped?" Reduced to fit this width.":"")+" Auto plans one light per 100 mm, up to four.")+(_.tube?rt("teaD","LED diameter"):ht(rt("teaD","LED diameter"),rt("teaGap","Rear spacing")))+dt("Measure the body of your light. Expect a soft glow that is brighter near the base"+(Math.max(_.w,_.h)>160?" and dim at the far edges of a picture this large":"")+". Test that the picture stands firmly.")+pt("dimmer","Preview brightness")}function dn(){let P=new Map;return'<label class="field">Cut interval<select id="cut">'+X.cut.map(z=>'<option value="'+z+'"'+d(!m.manualCut&&m.cut===z)+">"+z+" mm</option>").join("")+'<option value="custom"'+d(m.manualCut)+">Custom</option></select></label>"+(m.manualCut?rt("customCut","Distance between cut marks")+dt("Measure from one cut mark to the next. You can enter decimals, such as 16.67 mm. The path capacity is "+_.route.capacity+" mm."):"")+(_.cutError?'<div class="box warn">'+_.cutError+"</div>":"")}function De(){return _.route.sparse||!m.kit&&!_.tube&&Math.max(_.w,_.h)>2.8*_.route.outer?dt("The edges may look dim. Check illumination before printing the final picture."):""}function ri(){return m.stand<8||m.stand===11?"":'<div class="box">'+(_.tube?pt("baseWidth","Foot spread \xB7 %"):pt("baseWidth","Width \xB7 %")+pt("baseDepth","Foot depth \xB7 mm"))+(m.stand===8?"":pt("baseRise","Stand height \xB7 mm")+pt("stem","Stem thickness \xB7 mm")+pt("lean","Lean \xB7 %")+(m.stand===9?pt("branch","Branch spread \xB7 %"):""))+"</div>"}function Je(){return mt("Back attachment")+dt("M3 screws \xB7 required for LED-lit frames")+dt("Five rear screws and inserts. Reprint both mating parts after changing the attachment.")}function ai(){if(_.tube)return"";let P=globalThis.Wind,z=_.route;return mt("LED layout")+it("routing",X.routing,"Route",U=>P.layouts[U])+dt("Auto tries continuous layouts first. Select Cut & Join only if your strip permits reconnection.")+(m.routing===0||m.routing>=3?it("axis",X.axis,"Direction",U=>["Auto","Vertical","Horizontal"][U])+rt("spacing","Target row spacing"):"")+rt("margin","Edge clearance")+(m.routing===4?mt("Electrical connection")+gt("join",[0,1],U=>U?"Solderless":"Solder wires")+dt("Unplug and check polarity. "+P.alt)+(m.join?ht(rt("plugW","Connector width"),rt("plugL","Connector length"))+rt("plugH","Connector height"):"")+it("wireHold",X.wireHold,"Wire retention",U=>P.wireNames[U])+rt("wireD","One insulated wire \xD8"):"")+(m.routing===4||m.mounts?rt("slack","Print clearance"):"")+(z.error?dt(z.error):'<div class="box"><b>'+P.label(z)+'</b><svg role="img" aria-label="LED layout from inside" viewBox="'+[-_.A,-_.B,2*_.A,2*_.B].join(" ")+'" style="max-height:220px;width:100%;margin-top:10px">'+P.diagram(z,_.tape)+'<path d="M0 '+-z.lead.at(-1)[1]+"V"+_.B+'" stroke="#1ea7a4" stroke-width="3"/></svg>'+P.details(z)+"</div>")}function Di(){return mt("Strip mounting")+it("mounts",_.tube?[1,0]:[1,2,3,0],"Retention",P=>globalThis.Wind.mountNames[P])+(m.mounts?pt("clipStep","Clip spacing \xB7 mm")+pt("clipLift","Height above strip \xB7 mm")+pt("grip","Edge grip \xB7 mm")+dt("Smaller spacing adds more pairs. Clip height follows the strip plus the clearance above it. Grip is how far the lip reaches over each edge. Check the fit sample."):dt("Leaves a smooth surface for the adhesive. Check the bond before closing."))}function Zs(){return!_.tube&&m.routing===4?"":mt("Turn count")+gt("turnCount",[0,m.turnCount||3],P=>P?"Choose count":"Auto count")+(m.turnCount?rt("turnCount","Selected turns",""):"")+dt("Spiral and tower layouts count full wraps. Serpentine counts back-and-forth bends. The selected count must fit the strip and the design.")}function Gn(){return _.tea?Hn():mt("USB lighting","See inside \u2197","inside")+Le()+dt("8.5 mm rear cover \xB7 Place the lead in the bottom notch, then follow the groove to the back of the stand. The teal guide represents a 3 mm cable.")+(m.kit?'<div class="box"><b>USB LED \xB7 \xD860 \xD7 8 mm</b><p>Fixed 60.7 mm locating seat. Check the actual light, cord attachment and temperature. A single puck may give uneven light on a large picture.</p><a class="link" href="https://www.amazon.de/dp/B0FKBWM7K1" target="_blank" rel="noopener noreferrer">LED 001 style on Amazon.de \u2197</a></div>'+pt("dimmer","Preview brightness")+rt("fit","Fit per side")+it("gap",X.gap,"Light gap",P=>P+" mm"):'<div class="box"><b>'+di(_.tube)+"</b>"+globalThis.Wind.supplies(_.tube).map(([P,z,U])=>'<p><a class="link" href="'+P+'" target="_blank" rel="noopener noreferrer">'+z+" \u2197</a><br>"+U+"</p>").join("")+"</div>"+pt("dimmer","Preview level \xB7 1\u201310")+dt("The slider simulates the light. Use the inline dimmer on the actual strip.")+De()+ht(rt(_.tube?"tape":"flatW","Strip width"),rt(_.tube?"ledH":"flatH","Mounted height"))+rt("fit","Fit per side")+dn()+it("gap",X.gap,"Minimum light gap",P=>P+" mm")+ht(rt("length","Available strip"),rt("bend","Min. bend radius"))+ai()+Zs()+Di()+St("test","Print a small fit test")+'<div class="box">'+ft(_.route.joins?.length?"Total cut length":"One continuous piece",_.cutError?"Check fit":_.total+" mm")+ft("Full intervals",Math.round(_.total/m.cut))+ft("Mounts",_.route.clips.length)+ft("Turns",_.route.turns)+ft("Pitch",_.route.pitch+" mm")+ft("Unused",Ae(m.length-_.total)+" mm")+(_.tube?"":ft("Actual clearance to diffuser",Ae(_.dz-2.1-_.thick)+" mm"))+"</div>"+dt(globalThis.Wind.caution+" "+globalThis.Wind.note)+dt(_.tube?"Feed the loose tape end through the base slot first. Wind upwards from the USB end.":globalThis.Wind.fitting(m,_.route)))}function qe(P,z){if(P==="turnCount"&&(z=Math.round(z)),(P==="w"||P==="h")&&m.lock){let U=P==="w"?"h":"w",tt=m[U]/m[P],ut=u(z*tt,ot[U][0],ot[U][1]);m[U]=Math.round(10*ut)/10,z=Math.round(ut/tt*10)/10}if(!(P==="kit"&&z<2&&m.frame===!1)){if(m[P]=z,P==="frame"&&z===!1&&(m.kit=2),P==="nozzle"&&m.pitch!==.06&&(m.pitch=m.colour?z===.2?.1:.2:z===.2?.12:.2),P==="colour"&&(m.nozzle=.2,m.x1=!0,m.hi=z?2.5:3.2,m.lo=1,m.edge=m.hi,m.pitch=Math.min(m.pitch,z?.1:.12),m.vertical=!z,m.brace=!z,D!==7&&(D=0),H=!0),P==="style"&&(m.grain=0),P==="shape"&&z===2&&m.mounts>1&&(m.mounts=1),P==="routing"&&(D=3),P==="shape"&&z!==2&&m.band===5&&(m.band=2),P==="shape"&&m.colour&&(m.lo=1),(P==="wood"||P==="metal"||P==="marble")&&(m.monoView=!1),(P==="shape"||P==="stand"||P==="style")&&(D=D===9?9:0),(P==="shape"||P==="style")&&(H=!0),P==="dimmer"){m.dimmer=Math.round(z),H=!0,Z(),Et();return}[...ct,"pitch","nozzle","lock","x1"].includes(P)||(e.fill(!1),i=-1),Pt(),Zt(),[...ct,"look","strongDots","compact","cluster","nozzle","pitch","wood","metal","marble","monoView","x1","lock"].includes(P)?Et():kt()}}let fn=null,xs=1,Ui=null,oi=null,C=[[255,255,255],[0,134,214],[236,0,140],[244,238,42]];function q(P){if(!Ui)return;let{m:z,n:U,rgba:tt,doses:ut,round:Lt}=Ui,It=+f("layer").value,zt=It-3;for(let qt of["layer","layerNumber","layerLegend"])f(qt).hidden=!P;for(let[qt,pe]of[["whole",!P],["layerMode",P]])f(qt).setAttribute("aria-pressed",String(pe)),f(qt).classList.toggle("active",pe);f("inspectTitle").textContent=(P?"Material map":"Backlit detail")+" \xB7 "+z+" \xD7 "+U,f("layerNumber").textContent="Layer "+It+" \xB7 top Z "+(It*.1).toFixed(2)+" mm",f("inspectNote").textContent=P?"Image area before slicing. The first two layers are white. Layers 3\u20139 may contain colour. Compare with Bambu Studio\u2019s Filament preview. Small details can change when sliced.":"Drag to pan. This view estimates light transmission through the white relief and colour layers. For individual materials, choose Filament layers.";let $t=Q.getContext("2d");if(!P){$t.putImageData(new ImageData(tt,z,U),0,0);return}oi||(oi=$t.createImageData(z,U));let te=oi.data,se=[0,0,0,0];for(let qt=0;qt<U;qt++){let pe=Lt?((Math.abs(qt+.5-U/2)+.5)*2/U)**2:0;for(let Qe=0;Qe<z;Qe++){let pn=3*(qt*z+Qe),Ue=4*((U-qt-1)*z+Qe);if(!tt[Ue+3])continue;let li=0;if(zt>=0&&zt<7&&(!Lt||((Math.abs(Qe+.5-z/2)+.5)*2/z)**2+pe<=1)){let ys=ut[pn],vs=ys+ut[pn+1];li=zt<ys?1:zt<vs?2:zt<vs+ut[pn+2]?3:0}se[li]++;let ci=C[li];te[Ue]=ci[0],te[Ue+1]=ci[1],te[Ue+2]=ci[2],te[Ue+3]=255}}let ke=se.reduce((qt,pe)=>qt+pe,0);f("inspectNote").textContent="Before slicing \xB7 "+se.map((qt,pe)=>["White","Cyan","Magenta","Yellow"][pe]+" "+(100*qt/ke).toFixed(1)+"%").join(" \xB7 ")+". "+(It<=2?"White foundation.":It<10?"Compare this layer with the Filament view in your slicer.":"The upper white relief controls transmitted light."),$t.putImageData(oi,0,0)}f("layer").oninput=()=>q(!0),f("whole").onclick=()=>q(!1),f("layerMode").onclick=()=>q(!0);let et=f("detailArea"),Q=f("detailCanvas"),j=f("inspect");function Mt(P,z=!1){let U=et,tt=Q,ut=z?.5:(U.scrollLeft+U.clientWidth/2)/Math.max(U.clientWidth,tt.offsetWidth),Lt=z?.5:(U.scrollTop+U.clientHeight/2)/Math.max(U.clientHeight,tt.offsetHeight);xs=P;let It=P||Math.min((U.clientWidth-16)/tt.width,(U.clientHeight-16)/tt.height,1);tt.style.width=tt.width*It+"px",tt.style.height=tt.height*It+"px",tt.style.imageRendering=P===2?"pixelated":"auto",U.scrollLeft=ut*tt.offsetWidth-U.clientWidth/2,U.scrollTop=Lt*tt.offsetHeight-U.clientHeight/2,["fitImage","actualSize","twiceSize"].forEach((zt,$t)=>{f(zt).classList.toggle("active",P===$t),f(zt).setAttribute("aria-pressed",String(P===$t))})}function Dt(){if(!m.colour)return;let P=fn=new Worker(Ht);Q.style.display="none",f("detailStatus").hidden=!1,f("detailStatus").textContent="Building full-resolution preview\u2026",f("inspectTitle").textContent="Backlit detail",et.setAttribute("aria-busy","true"),f("layer").value="3",f("whole").disabled=f("layerMode").disabled=!0;for(let U of["layer","layerNumber","layerLegend"])f(U).hidden=!0;j.showModal(),xs=1;function z(U){if(P!==fn)return;if(P.terminate(),fn=null,et.setAttribute("aria-busy","false"),U.error){f("detailStatus").textContent=U.error;return}f("detailStatus").hidden=!0,Q.style.display="block";let{m:tt,n:ut,rgba:Lt}=U;Q.width=tt,Q.height=ut,Ui={...U,round:_.circle},f("whole").disabled=f("layerMode").disabled=!1,q(!1),Mt(xs,!0)}P.onmessage=U=>z(U.data),P.onerror=U=>z({error:U.message||"Preview failed. Try a wider sample spacing."}),requestAnimationFrame(()=>setTimeout(async()=>{if(fn===P)try{let U=Ot(!1);for(;;){let tt=U.next();if(tt.done){let ut=tt.value;f("detailStatus").textContent="Simulating the backlight\u2026",P.postMessage({kind:"inspect",p:m,img:ut},[ut.p.buffer,ut.rgb.buffer]);break}if(f("detailStatus").textContent="Sampling picture \xB7 "+Math.round(100*tt.value)+"%",await h(),fn!==P)return}}catch(U){z({error:U.message})}},0))}j.addEventListener("close",()=>{fn?.terminate(),fn=null,Ui=oi=null,Q.width=Q.height=1});let Nt=null;Q.onpointerdown=P=>{P.pointerType!=="touch"&&(Q.setPointerCapture(P.pointerId),Nt=[P.clientX+et.scrollLeft,P.clientY+et.scrollTop])},Q.onpointermove=P=>{Nt&&(et.scrollLeft=Nt[0]-P.clientX,et.scrollTop=Nt[1]-P.clientY)},Q.onlostpointercapture=()=>Nt=null;let Vt=!0;function Ut(P,z){D===0&&P!==0&&(Vt=H),P===7&&(H=z===!0),P===0&&D!==0&&(H=Vt),D=pa(P,!!_.tea,_.tube),Z(),Et(!0)}n.addEventListener("keydown",P=>{P.key==="Escape"&&!n.querySelector("dialog[open]")&&D!==0&&Ut(0)});function jt(){for(let P of ct)m[P]=wn[P]}function Gt(P){return new Promise((z,U)=>{let tt=new FileReader;tt.onload=()=>z(tt.result),tt.onerror=U,tt.readAsDataURL(P)})}function oe(P){return new Promise((z,U)=>{if(!/^data:image\/(png|jpeg|webp);base64,/i.test(P)){U(Error("Please use PNG, JPG or WebP."));return}let tt=new Image;tt.onload=()=>z(tt),tt.onerror=()=>U(Error("Could not decode the picture.")),tt.src=P})}async function ce(P,z,U){if(P)try{if(z){let tt=await Gt(P);B=await oe(tt),I=tt,e.fill(!1),i=-1,L||jt(),L=!1,T=1,D=0,H=!0,Zt(!0),Et(!0)}else{let tt=JSON.parse(await P.text());if(tt.luma!==1||!tt.settings)throw Error("Choose a Luma design JSON file.");let ut=S();for(let[zt,$t]of Object.entries(tt.settings))Object.hasOwn(ot,zt)&&Number.isFinite($t)&&(ut[zt]=u(zt==="dimmer"||zt==="turnCount"?Math.round($t):$t,ot[zt][0],ot[zt][1])),Object.hasOwn(X,zt)&&X[zt].includes($t)&&(ut[zt]=$t),zt==="pitch"&&typeof $t=="number"&&$t<.06&&(ut[zt]=.06),typeof wn[zt]=="boolean"&&typeof $t=="boolean"&&(ut[zt]=$t),zt==="cols"&&Array.isArray($t)&&$t.length===4&&$t.every(te=>typeof te=="string"&&/^#[a-f0-9]{6}$/i.test(te))&&(ut.cols=$t);if(Object.hasOwn(tt.settings,"routing")||(ut.routing=1),ut.shape===2&&ut.mounts>1&&(ut.mounts=1),Object.hasOwn(tt.settings,"frame")||(ut.frame=ut.kit!==2),Object.hasOwn(tt.settings,"fastener")||(ut.fastener=1),tt.maker)throw Error("This older design has an embedded print file. Upload the original photo to make a new picture.");let Lt=tt.purpose==="quote";if(U&&!Lt)throw Error("Choose a Luma settings JSON and the original photo, or open a saved project on its own.");let It=Lt?U?await Gt(U):"":tt.photo||"";It&&(B=await oe(It)),L=Lt&&!It,e=Array.from({length:10},(zt,$t)=>!Lt&&tt.version>=13&&tt.checks?.[$t]===!0),i=-1,I=It,m=ut,T=Lt?1:0,D=0,H=!0,Pt(),Zt(!0),kt()}}catch(tt){xt(tt.message)}}f("photo").onchange=P=>{ce(P.target.files[0],!0),P.target.value=""},f("project").onchange=P=>{let z=Array.from(P.target.files);P.target.value="";let U=z.filter(tt=>/\.json$/i.test(tt.name)||tt.type==="application/json");if(U.length!==1||z.length>2){xt("Select one design JSON and optionally its original photo.");return}ce(U[0],!1,z.find(tt=>tt!==U[0]))};let fe=0;v.addEventListener("input",P=>{let z=P.target,U=z.id;if(z.type==="range")m[U]=+z.value,f("o"+U).textContent=z.value,U==="zoom"&&Kt(),U==="dimmer"&&(H=!0,[0,1,7].includes(D)?Z():Ut(1));else if(z.type==="color")m.cols[+U[3]]=z.value;else return;cancelAnimationFrame(fe),fe=requestAnimationFrame(()=>Et())}),v.addEventListener("change",P=>{let z=P.target,U=z.id;if(z.type==="range"&&["grip","clipStep","clipLift","baseWidth","baseDepth","baseRise","stem","branch","lean"].includes(U)){let tt=z.closest("details")?.open;qe(U,+z.value),tt&&f(U)?.closest("details")&&(f(U).closest("details").open=!0);return}if(z.dataset.check!==void 0){e[+z.dataset.check]=z.checked,Zt();return}if(z.type==="checkbox"){qe(U,z.checked);return}if(z.type==="number"){let[tt,ut]=ot[U],Lt=z.valueAsNumber;if(!Number.isFinite(Lt)){z.value=m[U];return}if(U==="customCut"&&(Lt<tt||Lt>ut)){z.value=m[U],xt("Enter a cut interval from 0.01 to 350 mm.");return}let It=u(Ae(Lt),tt,ut);U==="customCut"&&Lt!==It?xt("Cut interval rounded to "+It+" mm."):It!==Lt&&xt("Allowed range is "+tt+"\u2013"+ut+" mm."),qe(U,It)}else if(z.type==="select-one"){if(U==="cut"){m.manualCut=z.value==="custom",qe("cut",m.manualCut?m.customCut:+z.value),m.manualCut&&(f("customCut").focus(),f("customCut").select());return}U==="palette"?+z.value>=0&&(m.cols=_t[+z.value].slice(1),Zt(),Et()):qe(U,+z.value)}else z.type==="color"&&Zt()}),n.addEventListener("click",P=>{let z=P.target.closest("button");if(!z||z.disabled)return;let U=z.dataset;if(!(U.key==="colour"&&+U.val===m.colour)){if(U.key)return qe(U.key,U.val==="true"?!0:U.val==="false"?!1:+U.val);if(U.tab!==void 0){T=+U.tab,T===6?Ut(9):T===4?Ut(4):T===3&&s?Ut(i<0?6:As(m)[i][1]):(T===2||T===1&&D!==7)&&Ut(0),Zt(!0);return}if(U.step!==void 0){i=i===+U.step?-1:+U.step,Ut(i<0?6:As(m)[i][1]),Zt();return}if(["getParts","getManual"].includes(z.id))return x(z.id);if(U.mode!==void 0){Ut(+U.mode===D?0:+U.mode),f("isolate")&&(f("isolate").textContent=D===9?"Show lamp \u2197":"Inspect stand \u2197");return}if(U.slicer){globalThis.LumaSettings.setSlicer(U.slicer),Zt(!0);return}if(U.dl)return M(U.dl);switch(z.id){case"printDownloads":s=!1,Zt(!0);break;case"printAssembly":s=!0,Zt(!0);break;case"resetColour":Object.assign(m,{look:0,cyan:1,magenta:1,yellow:1,ink:1,blend:.78,strongDots:!1,cluster:!1}),Zt(),Et();break;case"explode":Ut(6);break;case"recommend":qe("pitch",_a(m).optimum);break;case"isolate":Ut(D===9?0:9),Zt();break;case"cutEdit":T=4,Ut(4),Zt(!0);break;case"standSettings":T=6,Ut(9),Zt(!0);break;case"standFinish":T=2,Ut(9),Zt(!0);break;case"reset":L=!1,e.fill(!1),i=-1,m=S(),I="",D=0,H=!0,T=0,Pt(),Zt(!0),kt();break;case"inspectBtn":Dt();break;case"closeImage":j.close();break;case"fitImage":Mt(0);break;case"actualSize":Mt(1);break;case"twiceSize":Mt(2);break;case"load":f("project").click();break;case"save":M("save");break;case"sample":L=!1,I&&(I=""),jt(),Zt(),Et();break;case"resetCrop":for(let tt of["zoom","rotation","dx","dy","mirror"])m[tt]=wn[tt];Zt(),Et();break;case"edit":T=1,Zt(!0),Ut(0);break;case"review":case"printFiles":case"check":T=3,s=!1,Zt(!0),f("tabs").scrollIntoView({block:"nearest"});break;case"original":case"pick":f("photo").click();break;case"lock":qe("lock",!m.lock);break;case"inside":Ut(3);break;case"strips":Ut(4);break;case"seeRelief":Ut(7);break;case"bed":Ut(8);break;case"return":Ut(0);break;case"litPhoto":Ut(7,!0);break;case"preset":m.shape||(m.w=108,m.h=144),m.band=_.tube?5:2,Object.assign(m,{look:0,cyan:1,magenta:1,yellow:1,strongDots:!1}),m.ink=1,m.blend=.78,m.nozzle=.2,m.x1=!0,m.lo=1,m.hi=m.edge=m.colour?2.5:3.2,m.pitch=m.colour?.22:.12,m.vertical=m.brace=!m.colour,Pt(),Zt(),kt();break;case"light":H=!H,Z(),Et();break;case"guide":case"showGuide":T=3,s=!0,i=-1,Ut(6),Zt(!0);break;case"close":f("manual").close();break;case"notes":case"notes2":x("notes2");break;case"cancel":R(),xt("Cancelled");break}}});for(let P of n.querySelectorAll("header .action"))P.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>');return Pt(),Zt(),kt(),{load:ce,action:P=>f(P).click(),family:P=>qe("shape",P),state:Ft,photo:()=>I}}document.getElementById("diy-source")?globalThis.lumaTools={mount:Rh,orderUI:da,designFile:Ss,colourSample:Xl}:Rh(document);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
