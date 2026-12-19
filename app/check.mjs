import M from 'manifold-3d';import {construct} from './geometry.mjs';import {defaults,layout} from './spec.mjs';
let tests=JSON.parse(process.argv[2]||'[{},{"shape":1},{"shape":2}]');
for(let opt of tests){const p={...defaults,...opt},m=await M();m.setup();console.time('build');try{let data=construct(m,p);
console.log(opt,data.issues,data.parts.map(q=>q.name+' '+q.mono.t.length/3).join(', '))}catch(e){console.error(opt,e)} console.timeEnd('build')}
