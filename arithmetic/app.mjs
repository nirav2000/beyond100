import {topics,generate,mark} from './engine.mjs'
import {summarize,speedTarget,median} from './progress.mjs?v=0.22.0'
import {strategies,definitions,modelFor} from './explain.mjs?v=0.22.0'
import {recommend} from './recommend.mjs?v=0.22.6'
import {openLedger,memoryLedger} from './store.mjs?v=0.22.0'
import {startSync,firebaseSdk} from './cloud.mjs?v=0.22.0'
import {KEYS,keyAllowed,applyKey} from './keypad.mjs?v=0.22.5'
const $=id=>document.getElementById(id),work=$('work')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const pct=(n,d)=>d?Math.round(100*n/d)+'%':'—'
const seconds=n=>n==null?'—':n.toFixed(1)+'s'
const title=t=>topics[t]
const names=['Memorised','Another method','Not sure']
let t=0,ledger,events=[],sync,q,solution,level,questionNumber,previous='',showing=false,historyLimit=30,activeElapsed=0,clockStart=null,firstChoiceTime=null,assisted=false,finished=false,attempt=null,checking=false
let chunk=crypto.randomUUID(),chunkCount=0
const entryKey='b100.arithmetic.entry.v1'
let preferredEntry
try{preferredEntry=localStorage.getItem(entryKey)}catch{}
const touchDevice=()=>matchMedia('(pointer: coarse)').matches||/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const keypadByDefault=()=>preferredEntry==='keypad'||preferredEntry!=='keyboard'&&touchDevice()
function saveEntry(mode){preferredEntry=mode===(touchDevice()?'keypad':'keyboard')?null:mode;try{if(preferredEntry)localStorage.setItem(entryKey,preferredEntry);else localStorage.removeItem(entryKey)}catch{}}
function keypadMarkup(skill,type){
 return '<div id="keypad-panel"><div id="keypad-heading" class="keypad-heading" aria-live="polite">Enter your answer</div><div class="keypad-grid" role="group" aria-label="Maths keypad">'+KEYS.map(([key,label,name])=>'<button type="button" class="math-key'+(key==='clear'||key==='backspace'?' key-action':'')+'" data-key="'+esc(key)+'" aria-label="'+esc(name)+'"'+(!keyAllowed(skill,type,key)?' disabled':'')+'>'+esc(label)+'</button>').join('')+'</div></div>'
}
try{t=Number(localStorage.getItem('b100.arithmetic.skill.v2')??JSON.parse(localStorage.getItem('b100.arithmetic.1')||'{}').skill??0)}catch{}
if(!Number.isInteger(t)||t<0||t>=topics.length)t=0
const state=(skill=t)=>summarize(events,skill)
const hint=q=>({fraction:'Simplest fraction or whole number (e.g. 7/4, 2)',mixed:'Mixed number (simplest form, e.g. 1 3/4)',percentage:'Percentage, e.g. 25%',number:t===11||t>=15?'Exact decimal or whole number':'Whole number'}[q.type])
function pause(){if(clockStart!==null){activeElapsed+=performance.now()-clockStart;clockStart=null}}
function resume(){if(clockStart===null&&!document.hidden&&!showing&&!finished&&!$('study-dialog')?.open&&!$('sync-dialog')?.open)clockStart=performance.now()}
const elapsed=()=>Math.max(0,Math.round((activeElapsed+(clockStart===null?0:performance.now()-clockStart))/100)/10)
document.addEventListener('visibilitychange',()=>document.hidden?pause():resume())
function updateStats(){
 const p=state()
 const top=$('live-stat')
 if(top&&!finished&&!checking){top.textContent=pct(p.right,p.total)+' correct · '+p.total+' answered';questionNumber=p.total+1;$('question-stat').textContent='Question '+questionNumber+' · Level '+level+' of 5'+(p.level!==level?' · Next: level '+p.level:'')}
}
async function reloadEvents(){events=await ledger.all();updateStats();if(showing)renderProgress()}
function syncStatus(text,mode){
 $('sync-status').textContent=text;$('sync-status').dataset.state=mode
 $('sync-open').dataset.state=mode;$('sync-open').setAttribute('aria-label','Firebase sync: '+text)
 $('sync-label').textContent=mode==='synced'?'Synced':mode==='pending'?'Sync…':'Sync'
}
function openDialog(id){pause();$(id).showModal()}
function study(title,html){$('study-heading').textContent=title;$('study-content').innerHTML=html;openDialog('study-dialog')}
function definitionsMarkup(options){return '<dl>'+options.filter(s=>!['Another method','Not sure'].includes(s)).map(s=>'<dt>'+esc(s)+'</dt><dd>'+esc(definitions[s])+'</dd>').join('')+'</dl>'}
function openHelp(){
 study('Need help with this question?','<div id="help-warning"><p>You can explore the answer first. This will be recorded as a supported attempt.</p><button id="reveal-help" type="button" class="primary">Show a worked example</button></div>')
 $('reveal-help').onclick=()=>{assisted=true;renderExplore($('help-warning'))}
}
function updateKeyboard(){
 const vv=window.visualViewport
 const active=document.activeElement?.id==='answer'
 const open=active&&!$('answer')?.readOnly&&vv&&vv.height<window.innerHeight*.78
 document.body.classList.toggle('keyboard-entry',!!open)
}
function newChunk(){if(chunkCount>=40){chunk=crypto.randomUUID();chunkCount=0}chunkCount++;return chunk}
function chooseNext(){
 pause();showing=false;finished=false;assisted=false;checking=false;attempt=null;firstChoiceTime=null
 document.body.dataset.view='practice'
 $('progress').textContent='Progress'
 const p=state();level=p.level;questionNumber=p.total+1
 for(let i=0;i<30;i++){q=generate(t,level);if(q.prompt!==previous)break}
 previous=q.prompt;solution=strategies(t,q)
 const options=[...solution.options,...names]
 const custom=keypadByDefault(),inputMode=['mixed','fraction'].includes(q.type)?'text':'decimal'
 work.innerHTML='<div class="row stats"><span id="question-stat">Question '+questionNumber+' · Level '+level+' of 5</span><span id="live-stat">'+pct(p.right,p.total)+' correct · '+p.total+' answered</span></div>'+
 '<div class="hero">'+(t>=8&&t<=14?'<small>'+esc(title(t))+'</small>':'')+'<strong>'+esc(q.prompt)+'</strong></div>'+
 '<form id="practice-form"><div class="entry-slot"><fieldset><legend>Which strategy would you choose?</legend><div class="strategies">'+options.map((s,i)=>'<label class="strategy"><input type="radio" name="strategy" value="'+esc(s)+'" required><span>'+esc(s)+'</span></label>').join('')+'</div></fieldset>'+keypadMarkup(t,q.type)+'</div>'+
 '<button type="button" class="keyboard-strategy" id="keyboard-strategy"></button>'+
 '<div class="answer-row"><label class="sr-only" for="answer">Your answer</label><input id="answer" placeholder="Your answer" aria-describedby="hint" autocomplete="off" required inputmode="'+(custom?'none':inputMode)+'"'+(custom?' readonly':'')+'> '+
 '<button class="primary" type="submit" id="check" aria-label="Check my approach" disabled><span class="check-full">Check my approach</span><span class="check-short" aria-hidden="true">Check</span></button></div><small id="hint" role="status">'+esc(hint(q))+'</small></form>'+
 '<div class="panel-tools"><button type="button" id="method-guide">Strategy guide</button><button type="button" id="entry-switch">Keypad</button><button type="button" id="help-model">Need help?</button></div>'
 const form=$('practice-form'),answer=$('answer'),check=$('check'),field=form.querySelector('fieldset'),keys=$('keypad-panel')
 let keypadMode=custom,keyStage=false
 const method=()=>form.querySelector('input[name="strategy"]:checked')?.value
 function ready(){
  const chosen=method()
  check.disabled=checking||!answer.value.trim()||!chosen
  $('keyboard-strategy').textContent=chosen?'Strategy: '+chosen+' · Change':'Choose a strategy'
  $('keypad-heading').textContent=chosen?'Strategy: '+chosen:'Enter your answer'
  $('keypad-heading').title=chosen?'Strategy: '+chosen:'Enter your answer'
 }
 function layout({focus=false}={}){
  form.dataset.entry=keypadMode?'keypad':'keyboard'
  form.dataset.stage=keypadMode&&keyStage?'keys':'strategy'
  const active=keypadMode&&keyStage
  field.inert=active;keys.inert=!active
  field.setAttribute('aria-hidden',String(active));keys.setAttribute('aria-hidden',String(!active))
  answer.readOnly=keypadMode;answer.inputMode=keypadMode?'none':inputMode
  $('method-guide').textContent=active?(method()?'Change strategy':'Choose strategy'):'Strategy guide'
  $('entry-switch').textContent=keypadMode?'Keyboard':'Keypad'
  $('entry-switch').setAttribute('aria-label',keypadMode?'Use system keyboard':'Use in-app maths keypad')
  ready()
  if(focus){const target=active?keys.querySelector('.math-key:not([disabled])'):field.querySelector('input:checked')||field.querySelector('input');target?.focus({preventScroll:true})}
 }
 function showKeys({focus=false}={}){if(!keypadMode)return;keyStage=true;layout({focus})}
 function pressKey(key){
  if(!keypadMode||!keyStage||checking||finished)return
  const value=applyKey(answer.value,key,t,q.type)
  if(value!==answer.value){answer.value=value;$('hint').textContent=hint(q);ready()}
 }
 layout()
 for(const button of [check,$('keyboard-strategy')])button.addEventListener('pointerdown',e=>{if(document.body.classList.contains('keyboard-entry'))e.preventDefault()})
 $('keyboard-strategy').onclick=()=>{answer.blur();document.body.classList.remove('keyboard-entry');form.querySelector('input[name="strategy"]:checked')?.focus()}
 form.addEventListener('change',e=>{if(e.target.name==='strategy'&&firstChoiceTime===null)firstChoiceTime=elapsed();ready()})
 field.addEventListener('click',e=>{const input=e.target.closest('input[name="strategy"]');if(input?.checked&&keypadMode){if(firstChoiceTime===null)firstChoiceTime=elapsed();showKeys({focus:e.detail===0})}})
 answer.addEventListener('input',ready)
 answer.addEventListener('click',()=>showKeys())
 keys.addEventListener('click',e=>{const button=e.target.closest('[data-key]');if(button&&!button.disabled)pressKey(button.dataset.key)})
 form.addEventListener('keydown',e=>{
  if(!keypadMode||!keyStage||e.metaKey||e.ctrlKey||e.altKey)return
  if(e.key==='Enter'&&e.target===answer){e.preventDefault();if(!check.disabled)form.requestSubmit();return}
  const key=e.key==='Backspace'?'backspace':e.key==='Delete'?'clear':e.key
  if(keyAllowed(t,q.type,key)&&!(key===' '&&e.target.tagName==='BUTTON')){e.preventDefault();pressKey(key)}
 })
 form.addEventListener('submit',submit)
 $('method-guide').onclick=()=>{if(keypadMode&&keyStage){keyStage=false;layout({focus:true})}else study('What do the strategies mean?',definitionsMarkup(options))}
 $('entry-switch').onclick=()=>{
  answer.blur();document.body.classList.remove('keyboard-entry')
  keypadMode=!keypadMode;keyStage=keypadMode
  saveEntry(keypadMode?'keypad':'keyboard');layout()
 }
 $('help-model').onclick=openHelp
 answer.addEventListener('focus',updateKeyboard);answer.addEventListener('blur',()=>document.body.classList.remove('keyboard-entry'))
 activeElapsed=0;clockStart=null;resume()
}
async function submit(e){
 e.preventDefault();if(checking||finished)return
 const raw=$('answer').value.trim(),method=$('practice-form').querySelector('input[name="strategy"]:checked')?.value
 if(!method)return
 const ok=mark(q,raw)
 if(ok===null){$('hint').textContent='Check the format. '+hint(q);if(!$('answer').readOnly)$('answer').focus();return}
 const time=elapsed();pause();$('answer').blur();document.body.classList.remove('keyboard-entry');checking=true;$('check').disabled=true;$('skill').disabled=true;$('progress').disabled=true
 const row={id:crypto.randomUUID(),chunk:newChunk(),kind:'attempt',skill:t,at:Date.now(),prompt:q.prompt,expected:q.answer,answer:raw.slice(0,100),ok,time,choiceTime:firstChoiceTime,level,method,assisted}
 try{await ledger.add(row);await reloadEvents()}
 catch(e){events.push(row);syncStatus('Could not save this answer on the device','error')}
 attempt=row;finished=true;checking=false;$('skill').disabled=false;$('progress').disabled=false
 renderFeedback()
 void sync?.flush()
}
function renderFeedback(){
 document.body.dataset.view='feedback'
 const p=state(),e=attempt
 const chosen=solution.rows.find(m=>m.name===e.method)||{name:e.method,text:e.method==='Memorised'?(e.ok?'You recalled the answer directly.':'You recalled an answer, but it was not correct this time.'):e.method==='Not sure'?'You were not sure which strategy you used.':'You used a method that was not listed.'}
 const best=recommend(t,q,solution),same=chosen.name===best.name&&chosen.text===best.text
 work.innerHTML='<div class="row stats"><span>Question '+questionNumber+' · '+seconds(e.time)+'</span><span>Level '+level+' of 5</span></div>'+
 '<div class="result '+(e.ok?'good':'notice')+'" role="status"><b>'+ (e.ok?'Correct!':'Let’s look at it together.')+'</b><div>'+esc(q.prompt)+' = <strong>'+esc(q.answer)+(q.type==='percentage'?'%':'')+'</strong></div>'+(!e.ok?'<small>Your answer: '+esc(e.answer)+'</small>':'')+'<small>Strategy: '+esc(e.method)+(e.assisted?' · With help':'')+'</small></div>'+
 (p.level!==level?'<p class="level-change">Next question: Level '+p.level+'</p>':'')+
 '<button class="primary next" id="next">Next question</button>'+
 '<div class="feedback-approach'+(same?' same-approach':'')+'">'+
 (same?'':'<section class="chosen-approach"><h2>Your approach</h2>'+methodCard(chosen)+'</section>')+
 '<section class="best-approach"><h2>'+(same?'Your approach · Best approach':'Best approach')+'</h2>'+methodCard(best,true)+'<p class="best-reason"><strong>Why?</strong> '+esc(best.why)+'</p></section></div>'+
 '<div class="panel-tools feedback-tools"><button type="button" id="lesson">Explore this question</button><button type="button" id="compare">Compare methods</button></div>'
 $('next').onclick=chooseNext
 $('lesson').onclick=()=>{study('Explore '+q.prompt,'<div id="explore"></div>');renderExplore($('explore'))}
 $('compare').onclick=()=>study('Compare methods · '+q.prompt,'<section class="best-approach"><h2>Best approach</h2>'+methodCard(best,true)+'<p class="best-reason"><strong>Why?</strong> '+esc(best.why)+'</p></section><h2>Other ways</h2>'+solution.rows.filter(m=>m.name!==best.name||m.text!==best.text).map(m=>methodCard(m)).join(''))
}
function methodCard(m,best=false){return m?'<article class="method-card'+(best?' recommended':'')+'"><strong>'+esc(m.name)+'</strong><p>'+esc(m.text)+'</p></article>':''}
function bar(parts,labels){
 const total=parts.reduce((a,b)=>a+b,0)||1
 return '<div class="split-bar" role="img" aria-label="'+esc(labels.join(', '))+'">'+parts.map((n,i)=>n?'<div class="part p'+i+'" style="flex-basis:'+100*n/total+'%"></div>':'').join('')+'</div><div class="bar-labels">'+labels.map((l,i)=>'<span class="label-'+i+'">'+esc(l)+'</span>').join('')+'</div>'
}
function fractionValue(s){
 const v=s.trim().replace(/%$/,'')
 if(s.endsWith('%'))return Number(v)/100
 if(v.includes('/')){const x=v.split(' '),[n,d]=x.at(-1).split('/').map(Number);return (x.length===2?Number(x[0]):0)+n/d}
 return Number(v)
}
function valueBar(label){
 const v=fractionValue(label);if(!Number.isFinite(v)||v<0)return ''
 const full=Math.floor(v),part=v-full
 return '<div class="value-bar"><b>'+esc(label)+'</b>'+ (full?'<span class="whole-count">'+full+' whole'+(full===1?'':'s')+'</span>':'')+ (part>1e-10?bar([part,1-part],['Part of a whole','Rest of the whole']):!full?bar([0,1],['0','1 whole']):'')+'</div>'
}
function renderExplore(el){
 if(!el)return
 const m=modelFor(t,q)
 if(m.kind==='groups'){
  let groups=m.groups
  el.innerHTML='<p>Each block is one group of '+m.size+'. Adjust the number of groups to make '+m.goal+'.</p><div class="blocks" role="img"></div><p class="model-count" aria-live="polite"></p><div class="row"><button type="button" class="less">Remove '+m.size+'</button><button type="button" class="more">Add '+m.size+'</button></div>'+methodCard(solution.rows.find(s=>s.name==='Compensation'))
  const draw=()=>{
   const grid=el.querySelector('.blocks'),max=Math.max(m.groups,m.answer,groups)
   grid.innerHTML=Array.from({length:max},(_,i)=>'<span class="'+(i>=groups?'off':'')+'">'+m.size+'</span>').join('')
   grid.setAttribute('aria-label',groups+' groups of '+m.size)
   el.querySelector('.model-count').textContent=groups+' × '+m.size+' = '+groups*m.size+(groups===m.answer?' · You made the target!':'')
   el.querySelector('.less').disabled=groups===0;el.querySelector('.more').disabled=groups>=Math.max(m.groups,m.answer)+10
  }
  el.querySelector('.less').onclick=()=>{groups--;draw()};el.querySelector('.more').onclick=()=>{groups++;draw()};draw();return
 }
 if(m.kind==='partition'){el.innerHTML='<p>Break one factor into two parts. The two coloured groups make the same product.</p>'+bar(m.parts,m.labels)+'<p>'+esc(q.prompt)+' = <strong>'+esc(m.result)+'</strong></p>'+methodCard(solution.rows.find(s=>s.name==='Partitioning'));return}
 if(m.kind==='compensate'){
  let moved=false
  const redraw=()=>{
   const a=moved?(m.plus?m.a-m.d:m.a+m.d):m.a,b=moved?m.r:m.b
   el.innerHTML='<p>'+ (m.plus?'Move between the two parts. The total stays the same.':'Shift both numbers equally. The gap stays the same.')+'</p>'+
   (m.plus?bar([a,b],[String(a),String(b)]):bar([b,a-b],['First '+b,'Gap '+(a-b)]))+
   '<p class="model-count">'+a+' '+(m.plus?'+':'−')+' '+b+' = '+esc(q.answer)+'</p><button type="button" class="shift">'+ (moved?'Reset':m.plus?'Move '+m.d+' to the second number':'Add '+m.d+' to both numbers')+'</button>'+methodCard(solution.rows[0])
   el.querySelector('.shift').onclick=()=>{moved=!moved;redraw()}
  };redraw();return
 }
 if(m.kind==='decimal'){el.innerHTML='<p>Scale the numbers to whole numbers and then account for their place values.</p>'+methodCard(solution.rows[0]);return}
 const inputs=q.prompt.split(/ [×÷+−] /)
 el.innerHTML='<p>See the values as whole units and parts of a whole.</p>'+inputs.map(valueBar).join('')+'<div class="result-model"><small>Answer</small>'+valueBar(q.answer+(q.type==='percentage'?'%':''))+'</div>'+methodCard(solution.rows[0])
}
function trend(p){
 const samples=p.history.filter(e=>e.assisted!==true&&Number.isFinite(e.time)).slice(-20)
 if(!samples.length)return ''
 const max=Math.max(1,...samples.map(e=>e.time))
 const current=samples.slice(-10),prior=samples.slice(0,-10)
 const stats=list=>pct(list.filter(e=>e.ok).length,list.length)+' correct · '+seconds(median(list.filter(e=>e.ok).map(e=>e.time)))+' median correct time'
 return '<h2>Answer speed over time</h2><p class="progress-note">Last '+samples.length+' unassisted or earlier recorded answers, from oldest to newest. Heights show response time; level and strategy are in Recent answers.</p>'+
 '<div class="trend" role="img" aria-label="'+esc(samples.map(e=>e.prompt+': '+seconds(e.time)+(e.ok?' correct':' incorrect')).join(', '))+'">'+samples.map(e=>'<span class="trend-column" title="'+esc(e.prompt+' · '+seconds(e.time)+' · '+e.method)+'"><span class="trend-bar '+(e.ok?'pass':'miss')+'" style="height:'+Math.max(3,100*e.time/max)+'%"></span></span>').join('')+'</div>'+
 '<div class="row trend-key"><span>Oldest</span><span>Most recent</span></div><div class="row trend-key"><span><i class="dot pass"></i> Correct</span><span><i class="dot miss"></i> Incorrect</span><span>Scale: 0–'+seconds(max)+'</span></div>'+
 (prior.length?'<p class="progress-note">Previous '+prior.length+': '+stats(prior)+'</p>':'')+'<p class="progress-note">Latest '+current.length+': '+stats(current)+'</p>'
}
function renderProgress(){
 document.body.dataset.view='progress'
 const p=state(),rows=p.history.slice().reverse()
 work.innerHTML='<div class="row progress-heading"><h1>Arithmetic progress</h1><button id="refresh" type="button">Sync now</button></div>'+
 '<details class="skill-overview"><summary>All 19 skills</summary><div class="skill-grid">'+topics.map((name,i)=>{const s=state(i);return '<button class="skill-card" type="button" data-skill="'+i+'" aria-pressed="'+(i===t)+'"><strong>'+esc(name)+'</strong><span>Level '+s.level+' · '+s.total+' answered</span><span>'+pct(s.right,s.total)+' correct'+(s.median!==null?' · '+seconds(s.median):'')+'</span></button>'}).join('')+'</div></details>'+
 '<h2>'+esc(title(t))+'</h2><div class="metrics"><div><small>Accuracy</small><strong>'+pct(p.right,p.total)+'</strong><small>'+p.right+' / '+p.total+'</small></div><div><small>Median correct time</small><strong>'+seconds(p.median)+'</strong><small>Independent and earlier records</small></div><div><small>Level</small><strong>'+p.level+' / 5</strong><small>Target '+speedTarget(t,p.level)+'s</small></div></div>'+
 '<p class="progress-note">Independent attempts: '+p.independentRight+' / '+p.independent+' correct. Difficulty is reviewed continuously once there are five independent answers at the current level. '+(p.last?'Recent window: '+p.last.right+'/5 correct · '+seconds(p.last.median)+' median.':'')+'</p>'+
 trend(p)+
 '<h2>Strategies used</h2>'+ (Object.keys(p.methods).length?'<div class="table-wrap"><table><thead><tr><th>Strategy</th><th>Used</th><th>Correct</th><th>Median time*</th></tr></thead><tbody>'+Object.entries(p.methods).sort((a,b)=>b[1].total-a[1].total).map(([name,m])=>'<tr><td>'+esc(name)+'</td><td>'+m.total+'</td><td>'+pct(m.right,m.total)+'</td><td>'+seconds(median(m.times))+'</td></tr>').join('')+'</tbody></table></div><small>*Correct, unassisted or earlier attempts; strategy is self-reported.</small>':'<p>No strategies recorded yet.</p>')+
 '<h2>Recent answers</h2>'+ (rows.length?rows.slice(0,historyLimit).map(e=>'<article class="history"><div class="row"><strong>'+esc(e.prompt)+'</strong><span class="'+(e.ok?'correct':'incorrect')+'">'+(e.ok?'Correct':'Incorrect')+'</span></div><small>'+esc(e.method)+' · '+seconds(e.time)+' · Level '+e.level+(e.assisted?' · With help':'')+(e.at?' · '+new Date(e.at).toLocaleString('en-GB'):' · Earlier untimestamped answer')+'</small>'+ (e.answer!=null&&!e.ok?'<p>Entered '+esc(e.answer)+' · Expected '+esc(e.expected)+'</p>':'')+'</article>').join(''):'<p>No answers yet.</p>')+
 (p.total>rows.length?'<p class="progress-note">'+(p.total-rows.length)+' earlier answers are included in totals only. The previous version retained just the last 60 detailed answers per skill.</p>':'')+
 (rows.length>historyLimit?'<button type="button" id="more-history">Show more answers</button>':'')
 $('refresh').onclick=()=>void sync?.refresh()
 work.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{t=Number(b.dataset.skill);$('skill').value=t;saveSkill();historyLimit=30;renderProgress()})
 if($('more-history'))$('more-history').onclick=()=>{historyLimit+=30;renderProgress()}
}
function saveSkill(){try{localStorage.setItem('b100.arithmetic.skill.v2',String(t))}catch{}}
async function boot(){
 try{ledger=await openLedger()}catch{ledger=memoryLedger();$('storage').textContent='Browser storage is unavailable. Sign in to sync before closing.'}
 events=await ledger.all()
 $('skill').innerHTML=topics.map((s,i)=>'<option value="'+i+'">'+esc(s)+'</option>').join('')
 $('skill').value=t
 $('skill').onchange=e=>{t=Number(e.target.value);saveSkill();historyLimit=30;if(showing)renderProgress();else chooseNext()}
 $('progress').onclick=()=>{if(showing){chooseNext();return}pause();showing=true;historyLimit=30;$('progress').textContent='Practise';renderProgress()}
 ledger.onChange(()=>void reloadEvents())
 sync=startSync({ledger,status:syncStatus,onChange:reloadEvents,onAuth:active=>{$('auth-details').hidden=active;$('auth-error').textContent=''},loadSdk:firebaseSdk,resolveLearner:async()=>{
  if(typeof window.BEYOND100_RESOLVE_LEARNER!=='function')throw Error('Learner resolver unavailable')
  return window.BEYOND100_RESOLVE_LEARNER()
 }})
 window.addEventListener('online',()=>{void sync.refresh()})
 window.addEventListener('offline',()=>void sync.offline())
 $('sync-open').onclick=()=>openDialog('sync-dialog')
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close())
 for(const id of ['study-dialog','sync-dialog'])$(id).addEventListener('close',()=>resume())
 window.visualViewport?.addEventListener('resize',updateKeyboard)
 window.addEventListener('resize',updateKeyboard)
 $('sign-in').onsubmit=async e=>{
  e.preventDefault();$('auth-error').textContent='Signing in…';$('sign-in-button').disabled=true
  try{await sync.signIn($('email').value.trim(),$('password').value);$('password').value='';$('auth-details').open=false}
  catch(e){$('auth-error').textContent='Sign-in could not be completed. Check your existing parent Firebase account and try again.'}
  finally{$('sign-in-button').disabled=false}
 }
 $('retry-sync').onclick=()=>void sync.refresh()
 chooseNext();void sync.init()
}
void boot()
