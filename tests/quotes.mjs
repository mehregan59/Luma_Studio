import assert from 'node:assert/strict';
import {defaults,layout} from '../app/spec.mjs';
import {readSettings,priceParts,estimate,euros,describe,summary,draftLink,designFile} from '../app/quotes.mjs';
import live from '../docs/settings.json' with {type:'json'};

assert.ok(live?.mode==='off'||readSettings(live),'Invalid docs/settings.json configuration');
const settings={mode:'quote',contactEmail:'test+quote@example.org',stripAtCost:12,puckAtCost:8,wireLinkAtCost:.3,connectorAtCost:.5,joinLabour:.5,extraPhoto:1.5,photoDisc:4,extraFinish:1,
  tiers:[{upToMm:120,printAndAssembly:19.90,colourExtra:5},{upToMm:150,printAndAssembly:24.90,colourExtra:5},
  {upToMm:250,printAndAssembly:44.90,colourExtra:10}]};
const config=readSettings(settings);
function price(changes,failed=false){
  const p={...defaults,w:120,h:120,...changes};
  return estimate(config,p,layout(p),failed)
}
for(const [w,h,total] of [[80,80,2790],[120,120,2790],[120.1,100,3290],[100,120.1,3290],[150,80,3290],[250,250,5290]]){
 for(const stand of [0,1,2,3,4,5,6,7]){
   assert.equal(price({w,h,stand,kit:1}).total,total);
   assert.equal(price({w,h,stand,kit:1,colour:1}).total,total+(Math.max(w,h)>150?1000:500))
 }
}
const basic={w:120,h:120,stand:'Minimal',frame:'Solid',power:0,total:1800};
const total=opts=>priceParts(config,{...basic,...opts}).total;
assert.equal(total({}),3190);
assert.equal(total({photoCount:3,finishes:2}),3590);
assert.equal(total({route:{joins:[{},{}],join:1}}),3550);
assert.equal(total({route:{joins:[{},{}],join:0}}),3350);
const missing=priceParts({...config,connectorAtCost:null},{...basic,route:{joins:[{}],join:1}});
assert.ok(missing.incomplete);assert.match(summary({lines:[]},missing),/Known subtotal/);
const luna={kit:1,shape:2};
assert.equal(price({...luna,lunaTop:1,photoEdits:[{},{}]}).total-price(luna).total,550);
assert.equal(price({...luna,lunaTop:1,kit:2}).items.some(i=>i.label.includes('disc')),false);
assert.equal(priceParts(config,{...basic,size:[240,110,30]}).total,null);
assert.equal(euros(total({})), '€31.90');
assert.ok(price({},true).reason);
assert.equal(readSettings({...settings,mode:'off'}),null);
for(const contactEmail of ['test@a.com?bcc=x@y.com','bad\n@example.org','test@a.b%0d','a@b.c,a@b.c','person',false]){
  assert.equal(readSettings({...settings,contactEmail}),null)
}
for(const option of [{extraPhoto:-1},{connectorAtCost:-1},{extraFinish:-1},{joinLabour:-1},{photoDisc:-1},{tiers:[]},{tiers:[...settings.tiers].reverse()},
  {mode:'shop',shopUrl:'javascript:alert(1)'},{mode:'shop',shopUrl:'http://example.org'},
  {mode:'shop',shopUrl:'https://test:password@example.org/'}])assert.equal(readSettings({...settings,...option}),null);
const description=describe(defaults,layout(defaults),'134 × 170 × 42.88');
const body=summary(description,price({h:144,kit:1})),url=new URL(draftLink(config,description,body));
assert.equal(url.protocol,'mailto:');assert.equal(url.pathname,config.contactEmail);
assert.ok(url.searchParams.get('body').includes('€32.90'));
assert.ok(body.includes('original photo')&&body.includes('design JSON'));
assert.equal(draftLink({...config,contactEmail:''},description,body),'');
assert.equal(draftLink(readSettings({...settings,mode:'shop',shopUrl:'https://example.org'}),description,body),'');
const json=designFile({...defaults,photo:'data:image/jpeg;base64,abc',filename:'private.jpg',email:'private@example.org'});
assert.deepEqual(JSON.parse(json),{luma:1,version:14,purpose:'quote',settings:defaults});
const params=JSON.parse(designFile({...defaults,photoEdits:[{dx:.1,src:'hidden'},{zoom:2}]}));
assert.deepEqual(params.settings.photoEdits,[{dx:.1},{zoom:2}]);
console.log('PASS price boundaries, eight stands, individual quotes, safe contact links and settings-only design files.');
