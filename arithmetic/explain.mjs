const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
const f=(a,b)=>a+'/'+b
const simple=(a,b)=>{const g=gcd(a,b);return b===g?String(a/b):f(a/g,b/g)}
const split=(x)=>[Math.floor(x/10)*10,x%10]
const near=n=>n<=5?5:Math.round(n/10)*10
const nfmt=n=>String(Number(n.toFixed(10)))
const calc=(name,text)=>({name,text})
export const definitions={
 'Simplification':'Make both numbers smaller by dividing them by the same factor.',
 'Compensation':'Use a nearby friendly number and adjust for the difference.',
 'Factorisation':'Break a number into useful factors and calculate in stages.',
 'Partitioning':'Split a number into easier parts.',
 'Written division':'Use a written division method.',
 'Written multiplication':'Use a written multiplication method.',
 'Doubling and halving':'Double one factor and halve the other.',
 'Make ten':'Make a multiple of ten first.',
 'Count up':'Find the gap between the two numbers.',
 'Column method':'Line up the place values and calculate.',
 'Common denominator':'Rename the fractions using equal-sized parts.',
 'Equivalent fractions':'Change the way a fraction is written while keeping its value.',
 'Cancel factors':'Divide the numerator and denominator by common factors.',
 'Convert to improper':'Write the wholes as fractional parts.',
 'Reciprocal':'Turn the fraction you are dividing by upside down, then multiply.',
 'Convert to mixed':'Separate whole units from the remaining fraction.',
 'Place value':'Use ones, tenths, hundredths or other place values.',
 'Scaling':'Multiply or divide by a power of ten.',
 'Division':'Divide the numerator by the denominator.',
 'Written method':'Use a written calculation.',
 'Multiplying numerator and denominator':'Multiply numerators together and denominators together.',
 'Memorised':'I already knew the answer.',
 'Another method':'I used a different method.',
 'Not sure':'I am not sure which method I used.'
}
export function strategies(skill,q){
 const [x,y]=q.prompt.split(/ [×÷+−] /)
 const a=Number(x),b=Number(y),ans=q.answer,rows=[]
 const add=(name,text)=>rows.push(calc(name,text))
 if(skill===0){
  const k=near(Number(ans)),diff=Math.abs(k-Number(ans)),op=k>Number(ans)?'−':'+'
  add('Compensation',`${b} × ${k} = ${b*k}. ${diff? 'The difference is '+diff*b+', or '+diff+' group'+(diff===1?'':'s')+' of '+b+'. '+k+' '+op+' '+diff+' = '+ans+'.':'That is exactly '+a+', so there are '+ans+' groups.'}`)
  const g=[6,5,4,3,2].find(v=>b%v===0&&v<b)
  if(g){add('Simplification',`Write ${a} ÷ ${b} as ${a}/${b}. Divide top and bottom by ${g}: ${a/g}/${b/g}. ${a/g} ÷ ${b/g} = ${ans}.`)
   add('Factorisation',`${b} = ${g} × ${b/g}. First ${a} ÷ ${g} = ${a/g}, then ${a/g} ÷ ${b/g} = ${ans}.`)}
  else {add('Factorisation',`${b} is prime, so splitting it into smaller whole-number factors would not help. Try compensation or partitioning.`);add('Simplification',`The divisor ${b} has no smaller factor greater than 1. Dividing both numbers by ${b} gives ${ans}/1. Another approach is likely easier here.`)}
  const p=Number(ans)>10?Math.floor(Number(ans)/10)*10:Math.max(1,Math.floor(Number(ans)/2)),r=Number(ans)-p
  add('Partitioning',`${a} = ${p*b} + ${r*b}. These are ${p} and ${r} groups of ${b}. ${p} + ${r} = ${ans}.`)
  let rem=0,steps=[]
  for(const digit of String(a)){const value=rem*10+Number(digit),digitQ=Math.floor(value/b);rem=value%b;if(digitQ||steps.length)steps.push(value+' ÷ '+b+' gives '+digitQ+' with '+rem+' remaining')}
  add('Written division',steps.join('; ')+'. The quotient is '+ans+'.')
  return {rows,options:['Simplification','Compensation','Factorisation','Partitioning','Written division']}
 }
 if(skill===1){
  const k=near(b),diff=Math.abs(k-b),op=k>b?'−':'+',p= b>=10?split(b)[0]:Math.floor(b/2),r=b-p
  add('Compensation',`${a} × ${k} = ${a*k}. Adjust by ${a} × ${diff} = ${a*diff}. ${a*k} ${op} ${a*diff} = ${ans}.`)
  add('Partitioning',`${a} × (${p} + ${r}) = ${a*p} + ${a*r} = ${ans}.`)
  if(a%2===0||b%2===0){const [even,other]=a%2===0?[a,b]:[b,a];add('Doubling and halving',`${even} × ${other} = ${even/2} × ${other*2} = ${ans}. The product remains unchanged.`)}
  else add('Doubling and halving','Both factors are odd, so halving would create a fraction. Partitioning or compensation may be easier.')
  add('Written multiplication',`Multiply by each place value: ${a} × ${p} = ${a*p}, ${a} × ${r} = ${a*r}. Add the partial products to get ${ans}.`)
  return {rows,options:q.methods.filter(m=>m!=='Memorised'&&m!=='Another method')}
 }
 if(skill===2||skill===3){
  const plus=skill===2,op=plus?'+':'−',r=Math.ceil(b/10)*10,d=r-b,[t,u]=split(b)
  add('Compensation',plus?`Move ${d} from ${a} to ${b}: ${a-d} + ${r} = ${ans}. The total stays the same.`:`Add ${d} to both numbers: ${a+d} − ${r} = ${ans}. The difference stays the same.`)
  add('Partitioning',`${b} = ${t} + ${u}. ${a} ${op} ${t} = ${plus?a+t:a-t}, then ${op} ${u} gives ${ans}.`)
  if(plus){const jump=Math.min(b,(10-a%10)%10);add('Make ten',`Add ${jump} to ${a} to reach ${a+jump}, then add the remaining ${b-jump}. That makes ${ans}.`)}
  else {const next=Math.min(a,Math.ceil(b/10)*10);add('Count up',`From ${b} to ${next} is ${next-b}, and from ${next} to ${a} is ${a-next}. The total gap is ${ans}.`)}
  add('Column method',`Align ones, tens and higher place values. ${q.prompt} = ${ans}. Exchange between places if necessary.`)
  return {rows,options:rows.map(r=>r.name)}
 }
 if(skill>=15){
  const op=['+','−','×','÷'][skill-15],digits=v=>v.split('.')[1]?.length||0,scale=10**Math.max(digits(x),digits(y)),A=Math.round(a*scale),B=Math.round(b*scale)
  const res=skill===15?A+B:skill===16?A-B:skill===17?A*B:A/B,div=skill===17?scale*scale:skill===18?1:scale
  add('Scaling',`${x} ${op} ${y}: scale both numbers by ${scale} to get ${A} ${op} ${B} = ${nfmt(res)}. ${div===1?'Both numbers were scaled equally, so the quotient stays the same.':'Divide by '+div+' to undo the scaling.'} Answer: ${ans}.`)
  add('Place value',skill<=16?`Express both quantities in ${scale===1?'ones':'1/'+scale+' units'}: ${A} ${op} ${B} = ${res}. Convert back to ${ans}.`:`Use place value to count the decimal places. ${q.prompt} = ${ans}. The scaling method shows why.`)
  if(skill===15||skill===16){const whole=Math.floor(b),part=b-whole;add('Partitioning',`${a} ${op} ${whole} ${op} ${nfmt(part)} = ${ans}.`)}
  add('Written method',`Use whole-number arithmetic with the correct place values: ${A} ${op} ${B}. Then adjust the scale as shown above to obtain ${ans}.`)
  return {rows,options:rows.map(r=>r.name)}
 }
 const readFrac=value=>{const z=value.split(' ');if(z.length===2){const [n,d]=z[1].split('/').map(Number);return [Number(z[0])*d+n,d]}if(value.includes('/'))return value.split('/').map(Number);return [Number(value),1]}
 if(skill>=4&&skill<=7){
  const [n,d]=readFrac(x),[m,h]=readFrac(y)
  if(skill===4||skill===5){const den=d*h/gcd(d,h),N=n*den/d,M=m*den/h,op=skill===4?'+':'−',sum=skill===4?N+M:N-M
   add('Common denominator',`Use parts of size 1/${den}. ${n}/${d} = ${N}/${den} and ${m}/${h} = ${M}/${den}. ${N} ${op} ${M} = ${sum}; simplify ${sum}/${den} to ${ans}.`)
   add('Equivalent fractions',`Rename each fraction without changing its value: ${N}/${den} ${op} ${M}/${den}. The answer is ${ans}.`)
  }else{
   const N=skill===6?n*m:n*h,D=skill===6?d*h:d*m
   if(skill===7)add('Reciprocal',`Divide by ${m}/${h} by multiplying by its reciprocal, ${h}/${m}. ${n}/${d} × ${h}/${m} = ${N}/${D} = ${ans}.`)
   else add('Multiplying numerator and denominator',`${n} × ${m} = ${N}; ${d} × ${h} = ${D}. The product is ${N}/${D} = ${ans}.`)
   add('Cancel factors',`The unsimplified answer is ${N}/${D}. Divide top and bottom by their greatest common factor, ${gcd(N,D)}, to get ${ans}.`)
  }
 }else if(skill===8){
  const [n,d]=readFrac(x),g=gcd(n,d)
  add('Cancel factors',`Both ${n} and ${d} are divisible by ${g}. ${n} ÷ ${g} = ${n/g}, ${d} ÷ ${g} = ${d/g}. The simplest form is ${ans}.`)
  add('Equivalent fractions',`Divide the numerator and denominator by the same number, ${g}. The value stays the same: ${q.prompt} = ${ans}.`)
 }else if(skill===9||skill===10){
  const [n,d]=readFrac(x),w=Math.floor(n/d),r=n%d
  if(skill===9)add('Convert to mixed',`${n} ÷ ${d} gives ${w} whole units with ${r} parts left. ${w} + ${r}/${d} = ${ans}.`)
  else add('Convert to improper',`${w} wholes contain ${w*d} parts of size 1/${d}. Add ${r} more parts: ${n}/${d} = ${ans}.`)
  add('Equivalent fractions',`Each whole is ${d}/${d}. ${w} wholes and ${r}/${d} represent ${n}/${d}. The value stays the same.`)
 }else{
  const pct=skill===14,fracInput=skill===11||skill===13
  const [n,d]=fracInput?readFrac(x):[0,1]
  const value=fracInput?n/d:pct?Number((Number(x.slice(0,-1))/100).toFixed(8)):Number(x)
  const dp=String(value).split('.')[1]?.length||0,base=10**dp,parts=Math.round(value*base)
  if(fracInput){add('Division',`${n} ÷ ${d} = ${nfmt(value)}.${skill===13?' Multiply by 100 to get '+ans+'%.':''}`);add('Equivalent fractions',`The same value is ${parts}/${base}, or ${nfmt(value)}.${skill===13?' This is '+ans+'%.':''}`)}
  else {add('Place value',`${pct?x+' means '+nfmt(value)+'. ':''}${nfmt(value)} = ${parts}/${base}. Simplify to ${ans}.`);add('Equivalent fractions',`Divide the numerator and denominator of ${parts}/${base} by ${gcd(parts,base)} to get ${ans}.`)}
  if(skill===13||skill===14)add('Scaling',`Percent means per hundred. ${nfmt(value)} × 100 = ${nfmt(value*100)}%; its simplest fraction is ${simple(parts,base)}.`)
 }
 return {rows,options:rows.map(r=>r.name)}
}
export function modelFor(skill,q){
 const [xs,ys]=q.prompt.split(/ [×÷+−] /),a=Number(xs),b=Number(ys)
 if(skill===0)return {kind:'groups',size:b,goal:a,groups:near(Number(q.answer)),answer:Number(q.answer)}
 if(skill===1){const p=b>=10?split(b)[0]:Math.floor(b/2);return {kind:'partition',parts:[p,b-p],labels:[p+' × '+a,(b-p)+' × '+a],result:q.answer}}
 if(skill===2||skill===3){const r=Math.ceil(b/10)*10,d=r-b;return {kind:'compensate',plus:skill===2,a,b,d,r}}
 if(skill>=15)return {kind:'decimal',prompt:q.prompt,answer:q.answer}
 return {kind:'fraction',prompt:q.prompt,answer:q.answer+(q.type==='percentage'?'%':'')}
}
