// Fixed positions support muscle memory; unnecessary symbols are disabled for a skill.
export const KEYS=[
 ['7','7','7'],['8','8','8'],['9','9','9'],['backspace','⌫','Backspace'],
 ['4','4','4'],['5','5','5'],['6','6','6'],['/','/','Fraction slash'],
 ['1','1','1'],['2','2','2'],['3','3','3'],['.','.','Decimal point'],
 ['clear','Clear','Clear answer'],['0','0','0'],[' ','Space','Mixed-number space'],['%','%','Percent sign']
]
export function keyAllowed(skill,type,key){
 if(/^\d$/.test(key)||key==='clear'||key==='backspace')return true
 if(key==='/')return type==='fraction'||type==='mixed'
 if(key===' ')return type==='mixed'
 if(key==='.')return type==='percentage'||type==='number'&&(skill===11||skill>=15)
 if(key==='%')return type==='percentage'
 return false
}
export function applyKey(value,key,skill,type){
 if(!keyAllowed(skill,type,key))return value
 if(key==='clear')return ''
 if(key==='backspace')return value.slice(0,-1)
 // Only one decimal, fraction slash, mixed-number separator or percent sign.
 if(['.','/',' ','%'].includes(key)&&value.includes(key))return value
 if(value.endsWith('%'))return value
 return value.length<100?value+key:value
}
