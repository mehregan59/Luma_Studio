// Longer reels must not silently become a two-metre strip.
const assert=require('node:assert/strict');
require('../gallery/route.js');
for(const routing of [1,2,3,4]){
 const p={w:350,h:350,radius:165,kind:'rect',tape:4,thick:1.5,length:5000,cut:25,bend:12,mounts:0,clipStep:40,spacing:24,routing,clearHeight:20};
 const q=Wind.flat(p);
 assert.equal(q.error,'');assert.ok(q.total>2000);assert.ok(q.total<=p.length&&q.total<=q.capacity+.01);
 assert.equal(q.total%p.cut,0);
 const short=Wind.flat({...p,length:2000});assert.ok(short.total<=2000);
}
const p={core:35,height:326,tape:8,thick:1.5,length:5000,cut:25,bend:20,mounts:1};
const q=Wind.plan(p);assert.equal(q.error,'');assert.equal(q.total,5000);assert.ok(q.pitch>=13-.01);
const small=Wind.plan({...p,height:50});assert.ok(small.total<5000);assert.ok(small.total<=small.capacity);
console.log('PASS longer reels for spiral, oval, serpentine, Cut & Join and tower; capacity and cut marks respected');
for(const turnCount of [2,3,5])for(const routing of [1,2,3])for(const mounts of [0,1,2,3])for(const axis of [1,2]){
 const p={w:350,h:350,radius:165,kind:'rect',tape:4,thick:1.5,length:5000,cut:16.67,bend:12,mounts,clipStep:40,spacing:24,routing,axis,clearHeight:20,turnCount};
 const q=Wind.flat(p);assert.equal(q.error,'');assert.equal(q.turns,turnCount);
 assert.ok(q.total<=p.length);assert.ok(Math.abs(q.total/p.cut-Math.round(q.total/p.cut))<.001);
 assert.ok(Math.abs(q.runs[0].points.slice(1).reduce((v,b,i)=>v+Math.hypot(b[0]-q.points[i][0],b[1]-q.points[i][1]),0)-q.total)<.05);
 if(routing===3){assert.equal(q.rows,turnCount+1);assert.ok(q.pitch>=2*p.bend)}
 else {const a=q.points[0],b=q.points.at(-1);assert.ok(Math.abs(Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]))<.0001)}
}
for(const turnCount of [2,3,5]){
 const q=Wind.plan({...p,turnCount});assert.equal(q.error,'');assert.equal(q.turns,turnCount);
 assert.ok(q.rise<=p.height-p.tape);assert.ok(q.pitch>=13);
 const a=q.points[0],b=q.points.at(-1);assert.ok(Math.hypot(a[0]-b[0],a[1]-b[1])<.0001);
}
for(const routing of [0,1,2,3])for(const change of [{length:50,turnCount:3},{w:80,h:80,radius:30,turnCount:30}]){
 const q=Wind.flat({w:350,h:350,radius:165,kind:'rect',tape:8,thick:1.5,length:5000,cut:25,bend:20,mounts:1,clipStep:40,spacing:42,routing,clearHeight:20,...change});
 assert.ok(q.error);assert.equal(q.total,0);assert.equal(q.points.length,0);
}
assert.ok(Wind.plan({...p,height:50,turnCount:30}).error);
console.log('PASS 144 selected spiral/oval/serpentine counts, tower wraps and impossible-count warnings');

assert.deepEqual(Wind.stripLimits,{tape:[4,20,.1],tapeH:[.5,16,.1],flatW:[4,20,.1],flatH:[.5,16,.1],ledH:[.5,16,.1]});
for(const [tape,thick] of [[5,12],[12,12],[20,16]]){
 const q=Wind.plan({...p,tape,thick});assert.equal(q.error,'');assert.ok(q.total>0&&q.total<=p.length);
 assert.ok(q.rise<=p.height-tape);assert.ok(q.pitch>=tape+5-.01);
}
console.log('PASS 5 × 12 mm and wider/taller strip dimensions use the same route limits');
