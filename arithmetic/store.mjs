import {legacyEvents,isEvent} from './progress.mjs?v=0.22.0'
const req=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})
const done=tx=>new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error||Error('Storage transaction aborted'));tx.onerror=()=>reject(tx.error)})
export async function openLedger(){
 const request=indexedDB.open('beyond100-arithmetic-v2',1)
 request.onupgradeneeded=()=>{
  const db=request.result
  const s=db.createObjectStore('events',{keyPath:'id'})
  s.createIndex('pending','pending')
  db.createObjectStore('meta')
 }
 const db=await req(request)
 const migration=db.transaction(['events','meta'],'readwrite'),migrationDone=done(migration)
 const meta=migration.objectStore('meta')
 if(!await req(meta.get('legacy-imported'))){
  let old=null
  try{old=JSON.parse(localStorage.getItem('b100.arithmetic.1')||'null')}catch{}
  const prefix=crypto.randomUUID()
  // At most 61 rows per skill in the legacy import, each in its own small cloud chunk.
  for(const row of legacyEvents(old,prefix)){
    row.chunk=prefix+'-'+row.skill
    migration.objectStore('events').put({...row,pending:1})
  }
  meta.put(true,'legacy-imported')
 }
 await migrationDone
 async function update(rows,pending){
  if(!rows.length)return
  const tx=db.transaction('events','readwrite'),end=done(tx),s=tx.objectStore('events')
  for(const row of rows)if(isEvent(row))s.put({...row,pending})
  await end
 }
 const channel=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('beyond100-arithmetic-v2'):null
 return {
  durable:true,
  all:()=>req(db.transaction('events').objectStore('events').getAll()),
  pending:()=>req(db.transaction('events').objectStore('events').index('pending').getAll(1)),
  add:async row=>{await update([row],1);channel?.postMessage('changed')},
  receive:async rows=>{await update(rows,0);channel?.postMessage('changed')},
  ack:async rows=>{await update(rows,0);channel?.postMessage('changed')},
  onChange:fn=>{if(channel)channel.onmessage=fn}
 }
}
// Private browsing/storage denial: continue practising and surface the limitation.
export function memoryLedger(){
 const rows=new Map()
 const set=(list,pending)=>{for(const row of list)rows.set(row.id,{...row,pending})}
 return {durable:false,all:async()=>[...rows.values()],pending:async()=>[...rows.values()].filter(e=>e.pending),add:async e=>set([e],1),receive:async e=>set(e,0),ack:async e=>set(e,0),onChange:()=>{}}
}
