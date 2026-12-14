export function factorial(n){
 if(!Number.isInteger(n)||n<0||n>18)throw new RangeError('Invalid factorial');
 let a=1;for(let k=2;k<=n;k++)a*=k;return a;
}
export function permutations(n,r=n){if(!Number.isInteger(r)||r<0||r>n)throw new RangeError('Invalid selection');return factorial(n)/factorial(n-r);}
export function combinations(n,r){return permutations(n,r)/factorial(r);}
export function counts(n,fixed){let free=n-fixed.length;return Array.from({length:n},(_,i)=>fixed.includes(i)?1:free--);}
export function enumerate(n,locks={},limit=120){
 const used=new Set(Object.values(locks)),out=[],row=[];
 function visit(i){if(out.length>=limit)return;if(i===n){out.push(row.slice());return;}if(Object.hasOwn(locks,i)){row[i]=locks[i];visit(i+1);return;}for(let j=0;j<n;j++)if(!used.has(j)){used.add(j);row[i]=j;visit(i+1);used.delete(j);}}
 visit(0);return out;
}
export function questions(offset=0){const n=5+offset%2,p=n+1;return [
 ['Arrange '+n+' distinct cards in a row, using each once.',factorial(n),'The number '+n+' counts available cards, not their values. Choices decrease by one per place. Multiply because each choice can be followed by every remaining choice. '+factorial(n)+' counts complete orders.'],
 ['Use '+p+' distinct non-zero digits once each; a specified digit is fixed in the tens column.',factorial(p-1),p+' counts all digits; one is reserved for tens, leaving '+(p-1)+' free digits. Multiply descending choice counts; the fixed position contributes one. '+factorial(p-1)+' counts complete numbers with that tens digit.'],
 ['How many orders of W, X, Y, Z if X must be second?',6,'The labels do not matter. Three free objects give 3! ways.'],
 ['Choose a captain and vice-captain from '+n+' children; nobody can hold both roles.',permutations(n,2),'There are '+n+' possible captains, with '+(n-1)+' possible vice-captains FOR EACH captain. Multiply '+n+' × '+(n-1)+' to count '+permutations(n,2)+' distinct role assignments. Switching roles changes the outcome.'],
 ['Choose two members of a team from '+n+' children.',combinations(n,2),'For each of '+n+' first choices there are '+(n-1)+' second choices. Multiply to count '+permutations(n,2)+' ordered pairs. Divide by 2! = 2 because each team appears twice. '+combinations(n,2)+' counts unique teams, not children.'],
 ['At a party with '+p+' people, each pair shakes hands once.',combinations(p,2),p+' counts people; '+(p-1)+' counts partners FOR EACH person. Multiply to count '+p*(p-1)+' directed choices, not handshakes. Divide by 2 because each handshake is shared by two people: '+combinations(p,2)+' unique handshakes.'],
 ['Four distinct cards are all fixed in their own positions.',1,'There is one possible arrangement: leave everything in place. 0! = 1.']
 ];}
