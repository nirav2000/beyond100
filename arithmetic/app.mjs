import {topics,generate,mark,record} from './engine.mjs'
const $=id=>document.getElementById(id), work=$('work'),key='b100.arithmetic.1'
let data={},t=0,q,start,hiddenAt,showing=false,previous=''
try{data=JSON.parse(localStorage.getItem(key))||{};t=data.skill??0}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{$('storage').textContent='Storage unavailable. This session will be lost on reload.'}}
const state=()=>data[t]??={level:1,right:0,total:0,batch:[],history:[]}
$('skill').innerHTML=topics.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')
$('skill').value=t
$('skill').onchange=e=>{t=data.skill=Number(e.target.value);save();next()}
function pause(){if(!hiddenAt)hiddenAt=performance.now()}
function resume(){if(hiddenAt){start+=performance.now()-hiddenAt;hiddenAt=0}}
document.onvisibilitychange=()=>document.hidden?pause():resume()
$('lesson').ontoggle=()=>{if($('lesson').open)pause();else resume()}
function next(){
 showing=false
 $('lesson').open=false
 $('progress').textContent='Progress'
 const p=state()
 for(let i=0;i<30;i++){q=generate(t,p.level);if(q.prompt!==previous)break}
 previous=q.prompt
 const hint={fraction:'Simplest fraction or whole number, e.g. 7/4 or 2',mixed:'Mixed number in simplest form, e.g. 1 3/4',percentage:'Percentage, e.g. 25%',number:t>=15||t===11?'Exact decimal or whole number':'Whole number'}[q.type]
 work.innerHTML='<div class="row stats"><b>Level '+p.level+' of 5</b><span>'+p.right+' / '+p.total+' correct · Question '+(p.batch.length+1)+' of 5</span></div><div class="hero">'+(t>=8&&t<=14?topics[t]:'Work it out')+'<strong>'+q.prompt+'</strong></div><form><input id="answer" aria-label="Answer" autocomplete="off" required inputmode="'+(['mixed','fraction'].includes(q.type)?'text':'decimal')+'"><button class="primary">Check answer</button></form><small id="hint" role="status">'+hint+'</small>'
 $('answer').focus({preventScroll:true})
 start=performance.now();hiddenAt=0
 work.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const raw=$('answer').value,ok=mark(q,raw)
  if(ok===null){$('hint').textContent='Check the format. '+hint;return}
  const time=Math.round(((hiddenAt||performance.now())-start)/100)/10
  const item={prompt:q.prompt,ok,time,level:p.level,method:'Unrecorded'}
  p.history.unshift(item);p.history.length=Math.min(p.history.length,60)
  record(p,ok,time,q.target);save()
  work.innerHTML='<div class="stats">'+q.prompt+' · '+time+'s</div><h2>How did you work it out?</h2><div class="row" id="methods"></div><div id="feedback" aria-live="polite"></div>'
  for(const method of q.methods){
   const b=document.createElement('button');b.textContent=method;$('methods').append(b)
   b.onclick=()=>{
    item.method=method;save()
    for(const btn of $('methods').children)btn.setAttribute('aria-pressed',String(btn===b))
    $('feedback').innerHTML='<p class="'+(ok?'good':'notice')+'"><b>'+(ok?'Correct! ':'You entered '+raw.trim().replace(/[^0-9.,% /]/g,'')+'. ')+'</b>'+q.prompt+' = '+q.answer+(q.type==='percentage'?'%':'')+'</p>'+(p.level!==item.level?'<p>Next up · Level '+p.level+'</p>':'')+'<button class="primary" id="next">Next question →</button><h2>Worked example</h2>'+q.why.map(s=>'<article>'+s+'</article>').join('')
    $('next').onclick=next
   }
  }
 }
}
$('progress').onclick=()=>{
 if(showing)return next()
 showing=true;$('progress').textContent='Practise'
 work.innerHTML='<h2>Progress by skill</h2><p>Every five answers, move up with at least four correct and a median correct time within the target. Two or fewer correct moves you down one level. Take your time, there is no countdown.</p>'+topics.map((name,i)=>{
 const p=data[i]
 if(!p?.total)return ''
 const last=p.last
 return '<article><b>'+name+'</b> · Level '+p.level+' · '+p.right+'/'+p.total+' correct<br><small>Target '+generate(i,p.level).target+'s'+(last?' · Last set at level '+last.level+' · '+last.right+'/5'+(last.median===null?'':' · median '+last.median.toFixed(1)+'s'):'')+'</small></article>'
 }).join('')+'<h2>'+topics[t]+' · Recent answers</h2>'+ (state().history.map(h=>'<article>'+h.prompt+' · '+(h.ok?'Correct':'Incorrect')+' · '+h.time+'s<br><small>Level '+h.level+' · '+h.method+'</small></article>').join('')||'No answers yet.')
}
let groups=20
function draw(){
 $('blocks').innerHTML=Array.from({length:20},(_,i)=>'<span class="'+(i>=groups?'off':'')+'">18</span>').join('')
 $('count').textContent=groups+' × 18 = '+groups*18+(groups===19?' ✓ You made 342!':'')
 $('less').disabled=!groups;$('more').disabled=groups===20
}
$('less').onclick=()=>{groups--;draw()}
$('more').onclick=()=>{groups++;draw()}
draw();next()
