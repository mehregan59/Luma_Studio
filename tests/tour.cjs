const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const nodes=new Map();
function node(id){if(!nodes.has(id))nodes.set(id,{id,hidden:false,textContent:'',disabled:false,open:false,offsetWidth:440,offsetHeight:400,dataset:{},style:{setProperty(){}},getBoundingClientRect(){return {left:20,top:90,right:220,bottom:500}},events:{},classes:new Set(),classList:{add(c){nodes.get(id).classes.add(c)},remove(c){nodes.get(id).classes.delete(c)},contains(c){return nodes.get(id).classes.has(c)}},getClientRects(){return [1]},scrollIntoView(){},focus(){document.activeElement=this},addEventListener(k,fn){this.events[k]=fn},showModal(){this.open=true},close(){this.open=false;this.events.close?.()},click(){if(!this.disabled)this.events.click?.()}});return nodes.get(id)}
const document={activeElement:null,body:node('body'),getElementById:node,querySelector:node};document.activeElement=document.body;node('simpleWorkspace').hidden=true;
const source=fs.readFileSync(require('node:path').join(__dirname,'../gallery/tour.js'),'utf8');
vm.runInNewContext(source,{document,innerWidth:1280,innerHeight:1800,window:{addEventListener(){}},requestAnimationFrame(){return 1},ResizeObserver:class{observe(){}}});
assert.equal(node('tour').open,true,'tour opens automatically');assert.equal(node('tourProgress').textContent,'Step 1 of 6');assert.equal(node('tourBack').disabled,true);
node('tourBack').click();assert.equal(node('tourProgress').textContent,'Step 1 of 6');
node('tourNext').click();assert.equal(node('tourProgress').textContent,'Step 2 of 6');assert.equal(node('tour').dataset.side,'right');assert.equal(node('tour').style.left,'234px','callout sits beside the highlighted area');
node('tourBack').click();assert.equal(node('tourProgress').textContent,'Step 1 of 6');
for(let i=0;i<5;i++)node('tourNext').click();assert.equal(node('tourNext').textContent,'Start designing');node('tourNext').click();assert.equal(node('tour').open,false);assert.equal(document.activeElement,node('startTour'));
node('startTour').click();assert.equal(node('tourProgress').textContent,'Step 1 of 6');node('tourNext').click();node('tourSkip').click();assert.equal(node('tour').open,false);assert.ok([...nodes.values()].every(n=>!n.classes.has('tourFocus')),'closing clears highlights');
node('startTour').click();node('tourClose').click();assert.equal(node('tour').open,false);
node('designShelf').hidden=true;node('startTour').click();node('tourNext').click();node('tourNext').click();assert.equal(node('designShelf').hidden,true,'tour never unhides the design list');assert.ok(node('toggleDesigns').classes.has('tourFocus'));node('tourSkip').click();
console.log('Tour: automatic opening, Back boundaries, finish, replay, skip, close and hidden-list preservation pass');
