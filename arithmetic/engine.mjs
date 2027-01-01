export const topics=['Division','Multiplication','Addition','Subtraction','Add fractions','Subtract fractions','Multiply fractions','Divide fractions','Simplify fractions','Improper → mixed','Mixed → improper','Fraction → decimal','Decimal → fraction','Fraction → percentage','Percentage → fraction','Decimal addition','Decimal subtraction','Decimal multiplication','Decimal division']
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1))
const pick=a=>a[rand(0,a.length-1)]
const gcd=(a,b)=>b?gcd(b,a%b):a
const frac=(a,b)=>a+'/'+b
const simple=(a,b)=>{const g=gcd(a,b);return a%b?frac(a/g,b/g):String(a/b)}
const mixed=(a,b)=>Math.floor(a/b)+' '+simple(a%b,b)
export function mark(q,raw){
 const s=raw.trim().replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ').replace(/,/g,'.')
 if(q.type==='fraction'||q.type==='mixed'){
   if(!/^([0-9]+ )?[0-9]+(\/[1-9][0-9]*)?$/.test(s))return null
   return s===q.answer
 }
 const n=q.type==='percentage'?s.replace(/%$/,''):s
 if(!/^(?:\d+\.?\d*|\.\d+)$/.test(n))return null
 const clean=v=>v.replace(/^0+(?=\d)/,'').replace(/^\./,'0.').replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'')
 return clean(n)===clean(q.answer)
}
export function record(p,ok,time,target){
 p.total++;p.right+=Number(ok)
 p.batch.push({ok,time})
 if(p.batch.length<5)return
 const good=p.batch.filter(x=>x.ok).map(x=>x.time).sort((a,b)=>a-b)
 const median=good.length? (good[Math.floor(good.length/2)]+good[Math.floor((good.length-1)/2)])/2:null
 p.last={right:good.length,median,level:p.level}
 if(good.length>=4&&median<=target)p.level=Math.min(5,p.level+1)
 if(good.length<=2)p.level=Math.max(1,p.level-1)
 p.batch=[]
}
export function generate(t,level){
 const i=level-1, target=[12,15,22,30,45][i]+(t>=4?12:0)
 const make=(prompt,answer,why,methods,type='number')=>({prompt,answer:String(answer),why,methods:[...methods,'Memorised','Another method'],type,target})
 const max=[5,12,20,50,99][i]
 if(t<4){
  let a=rand(2,max),b=rand(2,max)
  if(i>=2&&Math.random()<.4)b=pick([9,11,19,21,29,39,49,51,99].filter(n=>n<=max))
  const k=b<=5?5:Math.round(b/10)*10,diff=Math.abs(k-b),sign=k>b?'−':'+'
  const parts=a*k+' '+sign+' '+a*diff
  if(t===0){
   const n=a*b,g=gcd(n,a),f=[6,5,4,3,2].find(x=>g%x===0&&a>x)
   const routes=[k+' groups of '+a+' make '+a*k+'. '+(diff?'The gap is '+a*diff+', or '+diff+' groups. '+k+' '+sign+' '+diff+' = '+b+'.':'That is exactly the total.')]
   if(f)routes.push('Divide both numbers by '+f+'. '+n+' ÷ '+a+' = '+n/f+' ÷ '+a/f+' = '+b+'. The groups and the total shrink together.')
   if(b>10)routes.push('Split the total. '+a*10+' + '+(n-a*10)+' gives 10 + '+(b-10)+' groups.')
   if(f)routes.push(a+' = '+f+' × '+a/f+'. Divide in stages. '+n+' ÷ '+f+' = '+n/f+', then '+n/f+' ÷ '+a/f+' = '+b+'.')
   routes.push('Check by multiplication. '+b+' × '+a+' = '+n+'.')
   return make(n+' ÷ '+a,b,routes,['Compensation','Simplification','Factorisation','Partitioning','Written division'])
  }
  if(t===1)return make(a+' × '+b,a*b,[a+' × ('+k+' '+sign+' '+diff+') = '+parts+' = '+a*b,'Split '+b+' into '+Math.floor(b/2)+' and '+Math.ceil(b/2)+'. Add the two products. '+a*Math.floor(b/2)+' + '+a*Math.ceil(b/2)+' = '+a*b],['Compensation','Partitioning','Doubling and halving','Written multiplication'])
  const m=[10,50,200,1000,9999][i]
  a=rand(2,m);b=rand(2,m)
  if(a<b)[a,b]=[b,a]
  const r=Math.ceil(b/10)*10,d=r-b,add=t===2,op=add?' + ':' − ',v=add?a+b:a-b
  return make(a+op+b,v,[add?(a-d)+' + '+r+' = '+v+'. Move '+d+' from '+a+' to '+b+' to keep the same total.':(a+d)+' − '+r+' = '+v+'. Add '+d+' to both numbers to keep the same gap.',a+op+(b-b%10)+op+b%10+' = '+v],['Compensation','Partitioning',add?'Make ten':'Count up','Column method'])
 }
 const scale=10**[1,1,2,2,3][i], methods=['Place value','Scaling','Partitioning','Written method']
 if(t>=15){
  let a=rand(1,max*3),b=rand(1,max)
  if(a<b)[a,b]=[b,a]
  const [x,y,z,den]=[[a,b,a+b,scale],[a,b,a-b,scale],[a,b,a*b,scale**2],[a*b,b,a,scale]][t-15]
  const op=[' + ',' − ',' × ',' ÷ '][t-15]
  return make(x/(t===18?scale**2:scale)+op+y/scale,z/den,[x+op+y+' = '+z+'. '+(t===18?'The dividend had an extra factor of '+scale+' removed. ':'')+'Scale the result back. '+z+' ÷ '+den+' = '+z/den],methods)
 }
 let b=rand(2,[4,6,9,12,20][i]),d=i===0?b:i===1?2*b:rand(2,[4,6,9,12,20][i])
 const num=v=>rand(1,v-1)+(i>=3?rand(0,i-2)*v:0)
 let a=num(b),c=num(d)
 if(t===5&&a*d<b*c){[a,c]=[c,a];[b,d]=[d,b]}
 const fm=['Equivalent fractions','Common denominator','Cancel factors','Convert to improper']
 if(t<=7){
  const [n,h]=[[a*d+b*c,b*d],[a*d-b*c,b*d],[a*c,b*d],[a*d,b*c]][t-4]
  const op=[' + ',' − ',' × ',' ÷ '][t-4]
  const step=t<6?'Use equal-sized parts. '+frac(a*d,h)+op+frac(b*c,h):t===7?'Multiply by the reciprocal. '+frac(a,b)+' × '+frac(d,c):'Multiply the tops and multiply the bottoms.'
  return make(frac(a,b)+op+frac(c,d),simple(n,h),[step,'Result before simplifying is '+frac(n,h)+'. Divide top and bottom by '+gcd(n,h)+'.'],fm,'fraction')
 }
 if(t===8){const m=rand(2,max);return make(frac(a*m,b*m),simple(a,b),['Divide both by '+(m*gcd(a,b))+'.'],fm,'fraction')}
 if(t<=10){
  const w=rand(1,max),r=rand(1,b-1),n=w*b+r
  return make(t===9?simple(n,b):mixed(n,b),t===9?mixed(n,b):simple(n,b),[w+' wholes contain '+w*b+' lots of 1/'+b+'. '+w+' × '+b+' + '+r+' = '+n+'. '+frac(n,b)+' = '+mixed(n,b)],fm,t===9?'mixed':'fraction')
 }
 b=pick([[2,4,5,10],[5,10,20,25],[8,20,25,50],[8,40,80,100],[16,32,125,200]][i])
 a=num(b)
 const value=a/b,pct=a*100/b,base=10**(String(value).split(".")[1]?.length||0)
 const names=['Equivalent fractions','Division','Place value','Scaling']
 return make([simple(a,b),String(value),simple(a,b),pct+'%'][t-11],[value,simple(a,b),pct,simple(a,b)][t-11],['Divide the numerator by the denominator. '+a+' ÷ '+b+' = '+value+'.','Per cent means per hundred. '+value+' × 100 = '+pct+', so '+simple(a,b)+' = '+pct+'%.','As a fraction, '+value+' = '+frac(Math.round(value*base),base)+' = '+simple(a,b)+'.'],names,['number','fraction','percentage','fraction'][t-11])
}
