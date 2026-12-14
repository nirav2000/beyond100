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
 ['Arrange '+n+' distinct cards in a row, using each once.',factorial(n),'Multiply the choices for each position, starting with '+n+'.'],
 ['Use '+p+' distinct non-zero digits once each; a specified digit is fixed in the tens column.',factorial(p-1),'Reserve the fixed digit. The '+(p-1)+' free digits can be arranged in '+(p-1)+'! ways.'],
 ['How many orders of W, X, Y, Z if X must be second?',6,'The labels do not matter. Three free objects give 3! ways.'],
 ['Choose a captain and vice-captain from '+n+' children; nobody can hold both roles.',permutations(n,2),'There are '+n+' captain choices and '+(n-1)+' vice-captain choices. Order matters.'],
 ['Choose two members of a team from '+n+' children.',combinations(n,2),'Count ordered pairs, then divide by 2! to remove double counting.'],
 ['At a party with '+p+' people, each pair shakes hands once.',combinations(p,2),'Each person has '+(p-1)+' partners, but each handshake is counted twice. Divide by 2.'],
 ['Four distinct cards are all fixed in their own positions.',1,'There is one possible arrangement: leave everything in place. 0! = 1.']
 ];}
