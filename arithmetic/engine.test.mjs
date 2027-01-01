import assert from 'node:assert/strict'
import {topics,generate,mark,record} from './engine.mjs'
function read(x){
 if(x.endsWith('%'))return Number(x.slice(0,-1))/100
 if(x.includes(' '))return x.split(' ').map(read).reduce((a,b)=>a+b)
 if(x.includes('/')){const [a,b]=x.split('/');return a/b}
 return Number(x)
}
for(let t=0;t<topics.length;t++)for(let l=1;l<=5;l++)for(let i=0;i<1000;i++){
 const q=generate(t,l)
 const [a,b]=q.prompt.split(/ [×÷+−] /).map(read)
 const v=q.prompt.includes(' × ')?a*b:q.prompt.includes(' ÷ ')?a/b:q.prompt.includes(' + ')?a+b:q.prompt.includes(' − ')?a-b:a
 assert(Math.abs(read(q.answer+(t===13?'%':''))-v)<1e-9,JSON.stringify(q))
 if(!t)assert.equal(a%b,0)
 assert(mark(q,q.answer))
 assert(!mark(q,'99999999'))
 assert(q.methods.includes('Memorised'))
}
const p={level:1,total:0,right:0,batch:[]}
for(const [n,time,level] of [[5,20,1],[4,4,2],[3,3,2],[2,2,1]]){
 for(let i=0;i<5;i++)record(p,i<n,time,12)
 assert.equal(p.level,level)
}
console.log('95000 questions and progression passed')
