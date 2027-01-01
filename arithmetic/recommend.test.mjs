import assert from 'node:assert/strict'
import {topics,generate} from './engine.mjs'
import {strategies} from './explain.mjs'
import {recommend} from './recommend.mjs'

const cases=[
 [0,'342 ÷ 18','19','Compensation',/18 × 20 = 360/],
 [0,'798 ÷ 21','38','Compensation',/21 × 40 = 840/],
 [0,'144 ÷ 12','12','Multiplication fact',/12 × 12 = 144/],
 [0,'420 ÷ 60','7','Simplification',/42\/6/],
 [1,'29 × 17','493','Compensation',/17 × 30 = 510/],
 [1,'36 × 25','900','Doubling and halving',/18 × 50/],
 [2,'197 + 38','235','Compensation',/35 \+ 200 = 235/],
 [2,'729 + 21','750','Make ten',/730 \+ 20 = 750/],
 [3,'1001 − 998','3','Count up',/2 \+ 1 = 3/],
 [4,'2/7 + 3/7','5/7','Common denominator',/5\/7/],
 [6,'6/7 × 14/15','4/5','Cancel factors',/2\/1 × 2\/5 = 4\/5/],
 [7,'9/10 ÷ 3/5','3/2','Cancel factors',/Flip the second fraction/],
 [8,'12/36','1/3','Cancel factors',/12 ÷ 12/],
 [9,'19/4','4 3/4','Convert to mixed',/4 whole units/],
 [10,'4 3/4','19/4','Convert to improper',/16 parts/],
 [11,'3/5','0.6','Equivalent fractions',/6\/10/],
 [12,'0.75','3/4','Place value',/75\/100/],
 [13,'3/4','75','Equivalent fractions',/75\/100 = 75%/],
 [14,'35%','7/20','Place value',/35\/100/],
 [15,'1.2 + 0.05','1.25','Place value',/125/],
 [16,'1.2 − 0.05','1.15','Place value',/115/],
 [17,'1.2 × 0.04','0.048','Place value',/12 × 4 = 48/],
 [18,'1.44 ÷ 0.12','12','Scaling',/144 ÷ 12 = 12/]
]
for(const [t,prompt,answer,method,pattern] of cases){
 const q={prompt,answer,methods:[]},best=recommend(t,q,strategies(t,q))
 assert.equal(best.name,method,prompt+': '+JSON.stringify(best))
 assert.match(best.text,pattern,prompt)
}
const methods=new Set()
for(let t=0;t<topics.length;t++)for(let l=1;l<=5;l++)for(let i=0;i<200;i++){
 const q=generate(t,l),solution=strategies(t,q),best=recommend(t,q,solution)
 assert(best&&best.name&&best.text&&best.why,JSON.stringify(q))
 assert(!/NaN|Infinity|undefined/.test(best.text+' '+best.why),JSON.stringify({q,best}))
 assert(best.text.includes(q.answer),JSON.stringify({q,best}))
 assert(solution.options.includes(best.name)||['Multiplication fact','Number fact'].includes(best.name),JSON.stringify({q,best}))
 methods.add(best.name)
}
console.log('19000 generated recommendations and '+cases.length+' specific shortcut examples passed; '+methods.size+' recommended methods')
