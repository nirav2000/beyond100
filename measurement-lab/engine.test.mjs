import assert from 'node:assert/strict';
import {engine as E} from './engine.mjs';
assert.deepEqual(E.rect(4,3),{w:4,h:3,perimeter:14,area:12});
assert.equal(E.cuboid(5,2,3).surface,62);assert.equal(E.cuboid(5,2,3).edge,40);assert.equal(E.cuboid(5,2,3).volume,30);
for(let n=0;n<144;n++)for(const k of E.keys){const q=E.question(k,n);assert.equal(E.mark(q,q.answer,q.unit).correct,true,k);assert.equal(E.mark(q,'',q.unit).correct,false);if(q.type==='number')assert.equal(E.mark(q,q.answer,'wrong').correct,false);}
const key=E.keys[0],a={id:'a',role:'learner',kind:'answer',key,mode:'practice',correct:true,independent:true,at:100};
let rows=[a];for(const day of E.days){const due=E.schedule(rows,Infinity)[key];assert.equal(due.day,day);rows.push({...a,id:'r'+day,mode:'review',reviewDay:day,at:due.due});}assert.equal(E.schedule(rows)[key].complete,true);
const due=E.schedule([a],Infinity)[key];assert.equal(E.schedule([a,{...a,id:'bad',mode:'review',reviewDay:1,at:due.due,independent:false}],Infinity)[key].day,1);
assert.equal(Object.keys(E.schedule([{...a,role:'parent'}])).length,0);assert.equal(Object.keys(E.schedule([{...a,mode:'baseline'}])).length,0);assert.equal(E.merge([a],[a]).length,1);assert.equal(E.stats([{...a,dimension:'recognition'},{...a,role:'parent',dimension:'recognition'}]).recognition.total,1);
console.log('Measurement engine tests passed');
