export const WINDOW=5
export const MAX_LEVEL=5
export const speedTarget=(skill,level)=>[12,15,22,30,45][level-1]+(skill>=4?12:0)
export const median=values=>{
 const v=[...values].sort((a,b)=>a-b)
 return v.length?(v[Math.floor((v.length-1)/2)]+v[Math.floor(v.length/2)])/2:null
}
export function mergeEvents(...lists){
 const rows=new Map()
 for(const list of lists)for(const e of list)if(e?.id)rows.set(e.id,e)
 return [...rows.values()].sort((a,b)=>(a.at??0)-(b.at??0)||a.id.localeCompare(b.id))
}
export function summarize(events,skill){
 const rows=events.filter(e=>e.skill===skill)
 const legacy=rows.filter(e=>e.kind==='baseline')
 const history=mergeEvents(rows.filter(e=>e.kind==='attempt'))
 const p={level:Math.max(1,...legacy.map(e=>e.level)),total:0,right:0,window:[],last:null,history,methods:{},independent:0,independentRight:0}
 for(const b of legacy){p.total+=b.missingTotal;p.right+=b.missingRight}
 for(const e of history){
  p.total++;p.right+=Number(e.ok)
  if(e.assisted===false){p.independent++;p.independentRight+=Number(e.ok)}
  const name=e.method||'Unrecorded'
  const m=p.methods[name]??={total:0,right:0,times:[],assisted:0}
  m.total++;m.right+=Number(e.ok);if(e.assisted)m.assisted++
  if(e.ok&&e.assisted!==true&&Number.isFinite(e.time))m.times.push(e.time)
  if(e.legacy||e.assisted||e.level!==p.level)continue
  p.window.push(e);if(p.window.length>WINDOW)p.window.shift()
  if(p.window.length<WINDOW)continue
  const good=p.window.filter(x=>x.ok),med=median(good.map(x=>x.time))
  p.last={right:good.length,median:med,level:p.level}
  let next=p.level
  if(good.length>=4&&med<=speedTarget(skill,p.level))next=Math.min(MAX_LEVEL,p.level+1)
  if(good.length<=2)next=Math.max(1,p.level-1)
  if(next!==p.level){p.level=next;p.window=[]}
 }
 p.median=median(history.filter(e=>e.ok&&e.assisted!==true&&Number.isFinite(e.time)).map(e=>e.time))
 return p
}
export function legacyEvents(old,chunk){
 const rows=[]
 for(let skill=0;skill<19;skill++){
  const p=old?.[skill];if(!p?.total)continue
  const history=(p.history||[]).slice().reverse()
  rows.push({id:chunk+'-'+skill+'-baseline',chunk,kind:'baseline',skill,at:0,level:Math.min(5,Math.max(1,p.level||1)),missingTotal:Math.max(0,p.total-history.length),missingRight:Math.max(0,p.right-history.filter(e=>e.ok).length)})
  history.forEach((e,i)=>rows.push({id:chunk+'-'+skill+'-'+String(i).padStart(3,'0'),chunk,kind:'attempt',skill,at:null,prompt:e.prompt,ok:!!e.ok,time:Number.isFinite(e.time)?Math.max(0,e.time):null,level:e.level||1,method:e.method||'Unrecorded',legacy:true,assisted:null}))
 }
 return rows
}
export function cloudPayload(rows){
 return {app:'beyond100',kind:'beyond100-arithmetic-v2',schema:2,updatedAt:new Date().toISOString(),events:Object.fromEntries(rows.map(row=>{const {pending,...event}=row;return [event.id,event]}))}
}
export function isEvent(e){
 return e&&typeof e.id==='string'&&typeof e.chunk==='string'&&Number.isInteger(e.skill)&&e.skill>=0&&e.skill<19&&Number.isInteger(e.level)&&e.level>=1&&e.level<=5&&(e.kind==='attempt'&&typeof e.prompt==='string'&&typeof e.ok==='boolean'&&(e.time===null||Number.isFinite(e.time)&&e.time>=0)||e.kind==='baseline'&&Number.isFinite(e.missingTotal)&&Number.isFinite(e.missingRight))
}
