import {DATA} from './data.mjs';
export const tangBase='https://nirav2000.github.io/TangMath/';
export const lessonURL=code=>tangBase+'Lessons.html#'+encodeURIComponent(code);
export const mapURL=code=>tangBase+'Topics.html?view=map&lesson='+encodeURIComponent(code);
export const practiceURL=code=>tangBase+'Dynamic-Problems-v311.html?lesson='+encodeURIComponent(code)+'&mode=practice';
export const assessmentURL=code=>tangBase+'Topics.html?view=assessment&lesson='+encodeURIComponent(code);
export const lessonsById=Object.fromEntries(DATA.lessons.map(l=>[l.code,l]));
export const branchesById=Object.fromEntries(DATA.branches.map(b=>[b.id,b]));
export function linkedSkills(catalogue,id){return catalogue.skills.filter(s=>DATA.skillMap[s.id]===id);}
export function skillResources(id){const labs=DATA.labLinks.filter(l=>l.skills.includes(id));const selected=(DATA.curated[id]||[]).map(c=>lessonsById[c]);const candidates=(DATA.skillMatches[id]||[]).filter(c=>!(DATA.curated[id]||[]).includes(c)).map(c=>lessonsById[c]);return {labs,selected,candidates};}
export function branchResources(id){return {labs:DATA.labLinks.filter(l=>l.branches.includes(id)),tang:DATA.lessons.filter(l=>l.branches.includes(id))};}
export function coverage(catalogue){
 return catalogue.skills.map(s=>{const r=skillResources(s.id);return {...s,branch:DATA.skillMap[s.id],labs:r.labs.length,selected:r.selected.length,candidates:r.candidates.length,status:r.labs.length||r.selected.length?'linked':r.candidates.length?'candidate':'unmapped'};});
}
export function branchStatus(catalogue,id){const skills=coverage(catalogue).filter(s=>s.branch===id);const r=branchResources(id);return {skills:skills.length,linked:skills.filter(s=>s.status==='linked').length,candidate:skills.filter(s=>s.status==='candidate').length,unmapped:skills.filter(s=>s.status==='unmapped').length,labs:r.labs.length,tang:r.tang.length,external:r.labs.length+r.tang.length>0};}
// Read only existing device ledgers; never write to, reinterpret or duplicate mastery evidence.
export function readEvidence(storage){
 const read=(k,d)=>{try{return JSON.parse(storage.getItem(k)||'null')??d;}catch{return d;}};
 const bySkill={};const add=(id,correct,independent,source,at)=>{if(!DATA.skillMap[id])return;const v=bySkill[id]??={total:0,correct:0,independentCorrect:0,sources:[],latest:0};v.total++;if(correct===true)v.correct++;if(correct===true&&independent===true)v.independentCorrect++;if(!v.sources.includes(source))v.sources.push(source);v.latest=Math.max(v.latest,Number(at)||0);};
 const thinking=read('beyond100.thinking-lab.v1.history.learner',[]);
 const seen=new Set();
 for(const r of thinking){if(!r?.skill||r.correct===undefined)continue;add(r.skill,r.correct,!r.assisted&&r.wrong===0,'Thinking Lab',Date.parse(r.at));if(r.exerciseId)seen.add(r.exerciseId);}
 // Focus ledger can contain the same Thinking Lab attempt. Keep the primary local history only for that source.
 for(const r of read('beyond100.learning-evidence.v1',{}).events||[]){if(r.subject!=='Maths'||r.kind!=='focus-response'||r.source==='maths-thinking-lab'||!['fast','hesitant','prompted','noConcept'].includes(r.outcome))continue;add(r.skill,['fast','hesitant','prompted'].includes(r.outcome),r.promptLevel==='independent'&&r.outcome!=='prompted','Beyond100 evidence',Date.parse(r.updatedAt||r.createdAt));}
 const mm={perimeter:'perimeter.calculate',area:'area.calculate',edge:'perimeter.calculate',surface:'surface-area.calculate',volume:'volume.calculate'};
 for(const r of read('beyond100.measurement.v1',{}).rows||[]){if(r.role==='learner'&&r.kind==='answer'&&r.dimension==='calculation'&&r.concept!=='edge')add(mm[r.concept],r.correct,r.independent,'Measurement Lab',r.at);}
 for(const r of read('beyond100.counting-choices.v1',{}).rows||[]){if(r.role==='learner'&&r.mode==='practice')add('combinatorics.systematic-counting',r.correct,!r.assisted,'Counting Choices',Date.parse(r.at));}
 return bySkill;
}
export function searchLessons(list,query='',grade='all'){const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return list.filter(l=>(grade==='all'||String(l.grade)===grade)&&words.every(w=>[l.title,l.code,l.unitTitle,'grade '+(l.grade===0?'K':l.grade)].join(' ').toLowerCase().includes(w)));}
