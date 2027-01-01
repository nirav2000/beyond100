import assert from 'node:assert/strict'
import {KEYS,keyAllowed,applyKey} from './keypad.mjs'
import {generate,mark,topics} from './engine.mjs'
assert.equal(KEYS.length,16)
assert.equal(new Set(KEYS.map(k=>k[0])).size,16)
assert(keyAllowed(0,'number','7'))
assert(!keyAllowed(0,'number','.'))
assert(keyAllowed(11,'number','.'))
assert(keyAllowed(4,'fraction','/'))
assert(!keyAllowed(4,'fraction',' '))
assert(keyAllowed(9,'mixed',' '))
assert(keyAllowed(13,'percentage','%'))
for(let i=0;i<topics.length;i++)for(let l=1;l<=5;l++)for(let j=0;j<100;j++){
 const q=generate(i,l)
 const raw=[...q.answer].reduce((s,c)=>applyKey(s,c,i,q.type),'')
 assert.equal(raw,q.answer,JSON.stringify({i,l,q}))
 assert.equal(mark(q,raw),true)
}
assert.equal(applyKey('12','backspace',0,'number'),'1')
assert.equal(applyKey('12','clear',0,'number'),'')
assert.equal(applyKey('1.2','.',11,'number'),'1.2')
assert.equal(applyKey('2 1/3','/',9,'mixed'),'2 1/3')
assert.equal(applyKey('25%','4',13,'percentage'),'25%')
assert.equal(applyKey('25%','backspace',13,'percentage'),'25')
console.log('9,500 generated answers can be entered with the keypad; special keys and editing passed.')
