import assert from 'node:assert/strict'
import {summarize,mergeEvents,legacyEvents,cloudPayload,isEvent} from './progress.mjs'
import {topics,generate,mark} from './engine.mjs'
import {strategies,definitions,modelFor} from './explain.mjs'
import {memoryLedger} from './store.mjs'
import {startSync} from './cloud.mjs'
let i=0
const ev=(over={})=>({id:'id'+String(++i).padStart(6,'0'),chunk:'chunk1',kind:'attempt',skill:0,at:i,level:1,prompt:'12 ÷ 3',expected:'4',answer:'4',ok:true,time:2,method:'Memorised',assisted:false,...over})
const first=Array.from({length:5},(_,i)=>ev({ok:i<3}))
assert.equal(summarize(first,0).level,1)
const sixth=ev()
assert.equal(summarize([...first,sixth],0).total,6)
const seventh=ev(),eighth=ev()
assert.equal(summarize([...first,sixth,seventh,eighth],0).level,1)
const ninth=ev()
assert.equal(summarize([...first,sixth,seventh,eighth,ninth],0).level,2)
const slow=Array.from({length:5},()=>ev({time:30}))
assert.equal(summarize(slow,0).level,1)
assert.equal(summarize([...Array.from({length:4},()=>ev()),ev({assisted:true})],0).level,1)
const fast=Array.from({length:5},()=>ev())
assert.equal(summarize(fast,0).level,2)
const lower=Array.from({length:5},()=>ev({ok:false,level:2}))
assert.equal(summarize([...fast,...lower],0).level,1)
const both=mergeEvents(fast,lower,fast)
assert.equal(both.length,10)
assert.equal(summarize(both,0).methods.Memorised.total,10)
assert.equal(summarize(both,0).median,2)
const legacy=legacyEvents({0:{level:3,total:100,right:95,history:[{ok:true,time:4,prompt:'24 ÷ 6',method:'Memorised',level:3}]}},'old')
assert(legacy.every(isEvent))
assert.equal(summarize(legacy,0).total,100)
assert.equal(summarize(legacy,0).right,95)
assert.equal(summarize(legacy,0).level,3)
for(let t=0;t<topics.length;t++)for(let l=1;l<=5;l++)for(let n=0;n<200;n++){
 const q=generate(t,l),s=strategies(t,q),m=modelFor(t,q)
 assert(s.options.length&&s.rows.length&&m.kind)
 assert(s.options.every(x=>definitions[x]),JSON.stringify(s))
 assert(!s.rows.some(x=>/NaN|Infinity|undefined/.test(x.text)),JSON.stringify({q,s}))
 assert(mark(q,q.answer))
}
const pause=()=>new Promise(r=>setTimeout(r,10))
const fakeCloud=new Map(),listeners=new Set()
function snapshots(){
 const docs=[...fakeCloud.entries()].map(([id,d])=>({id,data:()=>d,metadata:{hasPendingWrites:false}}))
 for(const listener of listeners)listener({docs,metadata:{fromCache:false},docChanges:()=>docs.map(doc=>({type:'modified',doc}))})
}
const owner='test-owner'
function sdk(){
 const user={uid:owner};return {owner,db:{},auth:{currentUser:user,authStateReady:async()=>{}},Auth:{onAuthStateChanged:(_,cb)=>cb(user)},F:{
 collection:(_, ...p)=>p,doc:(_, ...p)=>p,query:(...p)=>p,documentId:()=>null,orderBy:()=>null,startAt:()=>null,endAt:()=>null,
 onSnapshot:(_,opts,cb)=>{listeners.add(cb);queueMicrotask(snapshots);return()=>listeners.delete(cb)},
 setDoc:async(path,data)=>{assert.deepEqual(path.slice(0,5),['families',owner,'learners','sai','progress']);const id=path.at(-1),prior=fakeCloud.get(id);fakeCloud.set(id,{...data,events:{...prior?.events,...data.events}});queueMicrotask(snapshots)}
 }}
}
const A=memoryLedger(),B=memoryLedger(),a=ev({chunk:'device-a'}),b=ev({chunk:'device-b'})
await A.add(a);await B.add(b)
let aStatus,bStatus
const attach=(ledger,status)=>startSync({ledger,status,loadSdk:async()=>sdk(),resolveLearner:async()=>({id:'sai',label:'Sai'}),onChange:async()=>{},onAuth:()=>{},online:()=>true,monitor:null})
const sa=attach(A,(s)=>aStatus=s),sb=attach(B,(s)=>bStatus=s)
await Promise.all([sa.init(),sb.init()])
for(let j=0;j<20;j++){await pause();if((await A.all()).length===2&&(await B.all()).length===2)break}
assert.equal((await A.all()).length,2);assert.equal((await B.all()).length,2)
assert.equal((await A.pending()).length,0);assert.equal((await B.pending()).length,0)
assert.equal(summarize(await A.all(),0).total,2)
assert.equal(summarize(await B.all(),0).total,2)
assert.equal(aStatus,'Firebase synced · Sai');assert.equal(bStatus,'Firebase synced · Sai')
console.log('19,000 generated explanations, rolling progression, legacy import and two-device sync passed.')
const C=memoryLedger(),c=ev({chunk:'offline-device'});await C.add(c)
let online=false,outStatus
const sc=startSync({ledger:C,status:s=>outStatus=s,onChange:async()=>{},onAuth:()=>{},loadSdk:async()=>sdk(),resolveLearner:async()=>({id:'sai',label:'Sai'}),online:()=>online,monitor:null})
await sc.init();await pause()
assert.equal((await C.pending()).length,1)
assert.match(outStatus,/Offline/)
online=true;await sc.refresh();await pause();await pause()
assert.equal((await C.pending()).length,0)
assert.equal((await A.all()).length,3)
assert.equal((await B.all()).length,3)
assert.equal((await C.all()).length,3)
const D=memoryLedger();await D.add(ev({chunk:'wrong-profile'}));let bad
const sd=startSync({ledger:D,status:s=>bad=s,onChange:async()=>{},onAuth:()=>{},loadSdk:async()=>sdk(),resolveLearner:async()=>({id:'other',label:'Other'}),online:()=>true,monitor:null})
await sd.init();await pause();assert.equal((await D.pending()).length,1);assert(!fakeCloud.has('beyond100-arithmetic-v2-wrong-profile'));assert.match(bad,/unavailable/)
console.log('Offline queue, retry and wrong-profile protection passed.')
