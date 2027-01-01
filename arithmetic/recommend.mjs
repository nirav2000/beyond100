// Recommendations estimate mental effort, not an individual learner's speed.
// A known fact may be fastest; otherwise prefer easy operations and small adjustments.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
const fmt=n=>String(Number(n.toFixed(12)))
const read=s=>{const p=s.split(' '),[n,d]=p.at(-1).split('/').map(Number);return d?[n+(p.length===2?Number(p[0])*d:0),d]:[n,1]}
const mulCost=(a,b)=>{
 if(a===0||b===0||a===1||b===1)return .3
 if(a%10===0)return .35+mulCost(a/10,b)
 if(b%10===0)return .35+mulCost(a,b/10)
 if(a<=12&&b<=12)return 1
 if([a,b].includes(2)||[a,b].includes(5))return 1.25
 if([a,b].includes(4))return 1.8
 return 2.5+(a>12&&b>12?1.5:0)
}
const divCost=(a,b)=>{
 if(b===1)return .2
 if(a/b<=12&&b<=12)return 1
 if(b%10===0)return .4+divCost(a/10,b/10)
 if([2,5].includes(b))return 1.2
 if([3,4].includes(b))return 1.7
 return 3.4
}
const roundTargets=n=>[...new Set([10,100,1000,10000].flatMap(k=>[Math.floor(n/k)*k,Math.ceil(n/k)*k]).filter(k=>k>0))]
const countExchanges=(a,b,subtract)=>{let carry=0,count=0;while(a||b){const x=a%10,y=b%10;carry=Number(subtract?x-y-carry<0:x+y+carry>=10);count+=carry;a=Math.floor(a/10);b=Math.floor(b/10)}return count}
export function recommend(skill,q,solution){
 const [x,y]=q.prompt.split(/ [×÷+−] /),a=Number(x),b=Number(y),ans=q.answer, candidates=[]
 const add=(name,text,why,score)=>candidates.push({name,text,why,score})
 const row=(name,why,score)=>{const match=solution.rows.find(r=>r.name===name);if(match)add(name,match.text,why,score)}
 if(skill===0){
  const n=Number(ans)
  if(n<=12&&b<=12)add('Multiplication fact',`${b} × ${n} = ${a}, so ${a} ÷ ${b} = ${n}.`,'If you know the multiplication fact, you can reverse it without doing a written calculation.',.5)
  for(const k of new Set([5,...roundTargets(n)])){
   const diff=Math.abs(k-n);if(diff>Math.max(5,k/4))continue
   const sign=k>n?'−':'+',text=diff?`${b} × ${k} = ${b*k}. ${a} is ${diff*b} ${k>n?'less':'more'}, or ${diff} group${diff===1?'':'s'} of ${b}. ${k} ${sign} ${diff} = ${n}.`:`${b} × ${k} = ${a}, so the answer is ${k}.`
   add('Compensation',text,diff?`${k} groups are easy to calculate; adjust by just ${diff} group${diff===1?'':'s'}.`:'The number of groups is already a friendly number.',mulCost(b,k)+(diff?mulCost(b,diff)+.55+(diff>2?.6:0):0))
  }
  for(let g=2;g<b;g++)if(b%g===0){
   const A=a/g,B=b/g
   add('Simplification',`${a}/${b} = ${A}/${B} (divide both by ${g}). ${A} ÷ ${B} = ${n}.`,`Dividing both numbers by ${g} keeps the quotient the same and leaves you with a smaller divisor, ${B}.`,divCost(a,g)+divCost(A,B)+.25)
  }
  if(n>=10){
   const p=Math.floor(n/10)*10,r=n-p
   add('Partitioning',`${b} × ${p} = ${b*p}. ${a} − ${b*p} = ${r*b} = ${b} × ${r}. ${p} + ${r} = ${n}.`,'Use tens of groups first, then work out the smaller number of remaining groups.',mulCost(b,p)+mulCost(b,r)+1.4)
  }
  row('Written division','A written calculation is reliable when the numbers do not offer a useful mental shortcut.',6)
 }else if(skill===1){
  if(a<=12&&b<=12)add('Multiplication fact',`${a} × ${b} = ${ans}.`,'If this times-table fact is secure, direct recall avoids extra steps.',.5)
  for(const [m,n] of [[a,b],[b,a]]){
   for(const k of new Set([5,...roundTargets(n)])){
    const d=Math.abs(k-n);if(d>Math.max(5,k/4))continue
    add('Compensation',d?`${m} × ${k} = ${m*k}. ${k>n?'Subtract':'Add'} ${m} × ${d} = ${m*d}. ${m*k} ${k>n?'−':'+'} ${m*d} = ${ans}.`:`${m} × ${k} = ${ans}.`,d?`${n} is only ${d} away from ${k}, so use the friendly multiple and adjust.`:'One factor is already a friendly number.',mulCost(m,k)+(d?mulCost(m,d)+.6+(d>2?.6:0):0))
   }
   const p=Math.floor(n/10)*10,r=n-p
   if(p&&r)add('Partitioning',`${m} × (${p} + ${r}) = ${m*p} + ${m*r} = ${ans}.`,`Split ${n} into tens and ones and add two easier products.`,mulCost(m,p)+mulCost(m,r)+.9)
   let u=m,v=n,steps=[]
   while(u%2===0&&u>1){
    u/=2;v*=2;steps.push(`${u} × ${v}`)
    add('Doubling and halving',`${m} × ${n} = ${steps.join(' = ')} = ${ans}.`,`Halving one factor and doubling the other keeps the product unchanged. The new factors ${u} and ${v} are easier to multiply.`,mulCost(u,v)+steps.length*.95)
   }
  }
  row('Written multiplication','Use the written place-value method when neither factor gives a particularly easy mental shortcut.',5.7)
 }else if(skill===2||skill===3){
  const plus=skill===2,op=plus?'+':'−'
  if(a<=12&&b<=12)add('Number fact',`${a} ${op} ${b} = ${ans}.`,'If you know this number fact, there is no need to carry out extra steps.',.5)
  for(const [m,n] of plus?[[a,b],[b,a]]:[[a,b]]){
   for(const k of roundTargets(n)){
    const d=k-n;if(Math.abs(d)>Math.min(m,Math.max(9,k/10))||plus&&m-d<0)continue
    const adjusted=plus?m-d:m+d,ex=countExchanges(adjusted,k,!plus)
    add('Compensation',d?`${plus?'Transfer '+Math.abs(d)+' from '+(d>0?m:n)+' to '+(d>0?n:m)+'.':'Shift both numbers by '+(d>0?'+':'−')+Math.abs(d)+'.'} ${adjusted} ${op} ${k} = ${ans}.`:`${m} ${op} ${k} = ${ans}.`,d?`${n} is near ${k}. Make a round number first; the ${plus?'total':'difference'} stays unchanged.`:'One number is already a multiple of ten, so the place-value calculation is straightforward.',.6+ex*.75+(d?1+String(Math.abs(d)).length*.25:0)+(k%100===0?0:.4))
   }
   const pieces=String(n).split('').map((digit,i)=>Number(digit)*10**(String(n).length-i-1)).filter(Boolean)
   let at=m;const steps=pieces.map(v=>{const before=at;at=plus?at+v:at-v;return `${before} ${op} ${v} = ${at}`})
   add('Partitioning',steps.join('; ')+'.',`Break ${n} into its non-zero place values and calculate one part at a time.`,pieces.length*.9+countExchanges(m,n,!plus)*.65)
  }
  if(plus){
   const jump=(10-a%10)%10
   if(jump&&b>=jump)add('Make ten',`${a} + ${jump} = ${a+jump}. Add the remaining ${b-jump}: ${a+jump} + ${b-jump} = ${ans}.`,'Bridge to the next ten first, then add the remaining amount.',1.6+countExchanges(a+jump,b-jump,false)*.8+(b>20?.6:0))
  }else{
   const gap=a-b,mid=Math.min(a,Math.ceil(b/10)*10)
   if(gap<=100)add('Count up',`${b} → ${mid} (+${mid-b}), then ${mid} → ${a} (+${a-mid}). ${mid-b} + ${a-mid} = ${ans}.`,`The numbers are ${gap} apart. Finding the gap avoids borrowing across place values.`,gap<=20?.8:1.8)
  }
  row('Column method','The numbers require several place-value steps; a written method keeps the carries or exchanges organised.',4.8)
 }else if(skill===4||skill===5){
  const [,d]=read(x),[,h]=read(y)
  row('Common denominator',d===h?'The denominators are already equal. Add or subtract the numerators directly.':d%h===0||h%d===0?'One denominator is a multiple of the other, so only one fraction needs renaming.':`Use the least common denominator, ${d*h/gcd(d,h)}, to avoid unnecessarily large numbers.`,1)
 }else if(skill===6||skill===7){
  const [n,d]=read(x),[m,h]=read(y),N=skill===6?m:h,D=skill===6?h:m
  // Cancel all possible common factors before multiplying, including within an operand.
  let A=n,B=d,C=N,E=D
  const cancel=(p,r)=>{const g=gcd(p,r);return [p/g,r/g]}
  ;[A,B]=cancel(A,B);[C,E]=cancel(C,E);[A,E]=cancel(A,E);[C,B]=cancel(C,B)
  if(A!==n||B!==d||C!==N||E!==D)add('Cancel factors',`${skill===7?'Flip the second fraction and multiply. ':''}${n}/${d} × ${N}/${D} = ${A}/${B} × ${C}/${E} = ${ans}.`,'Cancel common factors across the numerators and denominators before multiplying. This keeps the numbers small.',.5)
  row(skill===6?'Multiplying numerator and denominator':'Reciprocal',skill===6?'There are no useful common factors to cancel first; multiply the numerators and denominators directly.':'Flip the divisor, then multiply. There are no useful common factors to cancel first.',1)
 }else if(skill===8)row('Cancel factors','Find the greatest common factor so that the fraction is simplified in one step.',1)
 else if(skill===9)row('Convert to mixed','Divide once to find the whole units and use the remainder as the numerator.',1)
 else if(skill===10)row('Convert to improper','Multiply the whole number by the denominator, then add the remaining parts.',1)
 else if(skill===11||skill===13){
  const [n,d]=read(x),base=skill===13?100:[10,100,1000,10000,100000].find(k=>k%d===0)
  if(base&&base%d===0){
   const v=n*(base/d)
   add('Equivalent fractions',`${x} = ${v}/${base} = ${ans}${skill===13?'%':''}.`,`Scale the denominator to ${base}; ${skill===13?'the numerator tells you the percentage':'the numerator gives the decimal place values'} directly.`,1)
  }
  row('Division',skill===13?'Divide numerator by denominator, then multiply by 100 to express the result per hundred.':'Divide the numerator by the denominator; this avoids looking for a large equivalent denominator.',base&&(base/d<=20||skill===13&&[25,50,100].includes(base/d))?2:.8)
 }else if(skill===12||skill===14)row('Place value',skill===14?'Percent means per hundred. Write the percentage as a fraction, then simplify.':'The decimal place tells you the denominator immediately (tenths, hundredths or thousandths). Then simplify.',1)
 else if(skill===15||skill===16){
  const dp=Math.max(x.split('.')[1]?.length||0,y.split('.')[1]?.length||0),scale=10**dp,A=Math.round(a*scale),B=Math.round(b*scale),op=skill===15?'+':'−'
  row('Place value',`Line up the decimal places; both numbers can be expressed in ${scale===1?'ones':scale===10?'tenths':scale===100?'hundredths':scale===1000?'thousandths':'equal-sized decimal parts'}. This lets you use ordinary addition or subtraction.`,1)
  if(B%10===0||A%10===0)add('Scaling',`${x} ${op} ${y} = (${A} ${op} ${B}) ÷ ${scale} = ${ans}.`,'Convert to whole numbers and then restore the decimal place.',1.5)
 }else if(skill===17||skill===18){
  const da=x.split('.')[1]?.length||0,db=y.split('.')[1]?.length||0,A=Math.round(a*10**da),B=Math.round(b*10**db)
  if(skill===17)add('Place value',`${A} × ${B} = ${A*B}. Divide by ${10**(da+db)} (${da+db} decimal place${da+db===1?'':'s'} altogether) = ${ans}.`,'Multiply the smallest whole-number versions of the factors, then restore the combined decimal places.',1)
  else {const scale=10**db;add('Scaling',`${x} ÷ ${y} = ${fmt(a*scale)} ÷ ${B} = ${ans}.`,'Scale both numbers by the same amount, just enough to make the divisor a whole number. The quotient stays unchanged.',1)}
 }
 return candidates.sort((a,b)=>a.score-b.score)[0]||{...solution.rows[0],why:'This is a reliable way to calculate the answer.'}
}
