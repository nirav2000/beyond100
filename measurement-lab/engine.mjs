import {measurementMeaning,meaningText} from '../thinking-lab/meaning.mjs';
export const engine = (function makeEngine(){
 const days=[1,3,7,14,30],dayMs=86400000;
 const concepts=[
 {id:"perimeter",label:"Perimeter",action:"Fence it",definition:"The total length around the boundary of a flat shape.",memory:"How much fencing goes around it?",unit:"cm",skill:"perimeter.calculate",aliases:["perimeter","circumference"],scenarios:["Fit edging around a rectangular flower bed.","Place ribbon along the outside boundary of a flat picture.","Fit skirting boards all the way around an empty rectangular room.","Put a border around a flat noticeboard."],formula:"Add all the outside side lengths. Rectangle: 2 × (length + width).",why:"Each of the two lengths and two widths is counted once."},
 {id:"area",label:"Area",action:"Tile it",definition:"The size of a flat region.",memory:"How many unit squares cover it?",unit:"cm²",skill:"area.calculate",aliases:["area"],scenarios:["Buy carpet to cover a bedroom floor.","Choose tiles to cover the flat top of a table.","Find the size of the space inside a rectangular garden boundary.","Cover a flat noticeboard with coloured paper on one face."],formula:"Rectangle: length × width.",why:"Count the squares in one row, then multiply by the number of rows."},
 {id:"edge",label:"Total edge length",action:"Frame it",definition:"The combined length of every edge of a solid with edges.",memory:"How much wire makes the entire frame?",unit:"cm",skill:"perimeter.calculate",aliases:["total edge length","edge length","sum of edge lengths","total length of edges","total length of all edges"],scenarios:["Build a wire cuboid with all twelve edges.","Put strips of tape along every edge of a cardboard box, including hidden edges.","Make a cube frame out of equal-length rods.","Reinforce all twelve joins of a rectangular crate with metal strips."],formula:"Cuboid: 4 × (length + width + height).",why:"There are four edges in each of the three directions, not just the edges you can see."},
 {id:"surface",label:"Surface area",action:"Wrap it",definition:"The combined area of the outside surfaces of a solid.",memory:"How much paper covers every outside face, with no overlaps?",unit:"cm²",skill:"surface-area.calculate",aliases:["surface area","total surface area"],scenarios:["Paint all six outside faces of a solid wooden block.","Cover a closed cardboard box with paper, with no gaps or overlaps.","Work out how much material covers the outside of a closed cube.","Find how much foil covers all faces of a solid rectangular block."],formula:"Cuboid: 2 × (length × width + length × height + width × height).",why:"Opposite rectangular faces match: two tops/bottoms, two fronts/backs, two ends."},
 {id:"volume",label:"Volume",action:"Fill it",definition:"The amount of three-dimensional space occupied.",memory:"How many unit cubes occupy the same space?",unit:"cm³",skill:"volume.calculate",aliases:["volume"],scenarios:["Find how much space a solid block occupies.","Count the unit cubes that make up a solid rectangular brick.","Work out how much space a solid cube takes up.","Build a solid cuboid from identical little cubes and count them."],formula:"Cuboid: length × width × height.",why:"One layer has length × width unit cubes; multiply by the number of layers."}
 ];
 const dimensions=["recognition","recall","understanding","units","calculation","transfer"];
 const keys=concepts.flatMap(c=>dimensions.map(d=>c.id+":"+d));
 const choices=concepts.map(c=>c.label);
 const unitChoices=["cm","cm²","cm³"];
 const normalize=s=>String(s??"").trim().toLowerCase().replace(/\s+/g," ");
 function rect(w,h){return {w,h,perimeter:2*(w+h),area:w*h}}
 function cuboid(l,w,h){return {l,w,h,edge:4*(l+w+h),surface:2*(l*w+l*h+w*h),volume:l*w*h}}
 function question(key,variant=0){
   const [id,dimension]=key.split(":"),c=concepts.find(x=>x.id===id);if(!c||!dimensions.includes(dimension))throw Error("Unknown question "+key);
   const n=Math.abs(Math.trunc(variant))%1009,l=3+n%6,w=2+Math.floor(n/6)%4,h=2+Math.floor(n/24)%4;
   const q={key,concept:id,dimension,skill:c.skill,variant:n,type:"choice",options:choices,answer:c.label,explanation:c.definition};
   if(dimension==="recognition")return {...q,prompt:"Which measurement is shown by the highlighted part?",diagram:id,variant:n};
   if(dimension==="recall")return {...q,type:"text",prompt:["What is the mathematical name for: "+c.definition,c.memory+" Name the mathematical measurement."][n%2],aliases:c.aliases.filter(a=>a!=="circumference")};
   if(dimension==="understanding")return {...q,prompt:c.scenarios[n%c.scenarios.length]+" Which measurement do you need?",explanation:c.memory+" "+c.definition};
   if(dimension==="units")return {...q,prompt:"Which unit would you use to measure "+c.label.toLowerCase()+" when lengths are in centimetres?",options:unitChoices,answer:c.unit,explanation:c.unit==="cm"?"Count lengths, not squares or cubes.":c.unit==="cm²"?"Count 1 cm by 1 cm squares, even on a 3D solid.":"Count 1 cm by 1 cm by 1 cm cubes."};
   const r=rect(l,w),b=cuboid(l,w,h),numeric={...q,type:"number",options:[],unit:c.unit,explanation:c.formula+" "+c.why+" "+meaningText(measurementMeaning(id,l,w,h))};
   if(dimension==="calculation"){
    if(id==="perimeter")return {...numeric,prompt:`A rectangle is ${l} cm long and ${w} cm wide. Find its perimeter.`,answer:r.perimeter};
    if(id==="area")return {...numeric,prompt:`A rectangle is ${l} cm long and ${w} cm wide. Find its area.`,answer:r.area};
    if(id==="edge")return {...numeric,prompt:`A cuboid measures ${l} cm by ${w} cm by ${h} cm. Find the total length of all 12 edges.`,answer:b.edge};
    if(id==="surface")return {...numeric,prompt:`Find the total outside surface area of a closed cuboid measuring ${l} cm by ${w} cm by ${h} cm.`,answer:b.surface};
    return {...numeric,prompt:`Find the volume of a solid cuboid measuring ${l} cm by ${w} cm by ${h} cm.`,answer:b.volume};
   }
   if(id==="perimeter")return {...numeric,unit:"cm",prompt:`A rectangle has perimeter ${r.perimeter} cm and length ${l} cm. What is its width?`,answer:w,explanation:`${r.perimeter} cm is all four sides. Divide by 2 because there are two matching length-width pairs; subtract the known ${l} cm length. ${w} cm is the missing width: ${r.perimeter} ÷ 2 − ${l} = ${w}.`};
   if(id==="area"){const a=l+2,z=w+2;return {...numeric,prompt:`A ${a} cm by ${z} cm rectangle has a 2 cm by 2 cm square cut out of a corner. Find the remaining area.`,answer:a*z-4,explanation:`${a} and ${z} are original dimensions: multiply to count ${a*z} cm². The cut-out is 2 × 2 = 4 cm². Subtract its area; ${a*z-4} cm² is the remaining area.`};}
   if(id==="edge")return {...numeric,unit:"cm",prompt:`A cuboid's wire frame uses ${b.edge} cm of wire. Its length is ${l} cm and width is ${w} cm. Find its height.`,answer:h,explanation:`${b.edge} cm is the whole wire length. Divide by 4 because there are four copies of each direction. Subtract the known ${l} cm length and ${w} cm width. ${h} cm is missing height: ${b.edge} ÷ 4 − ${l} − ${w} = ${h}.`};
   if(id==="surface")return {...numeric,prompt:`A closed cuboid is ${l} cm long, ${w} cm wide and ${h} cm high. Its bottom rests on a table and is not painted. Find the area of the five painted faces.`,answer:b.surface-l*w,explanation:`${b.surface} cm² covers all six faces. ${l} × ${w} = ${l*w} cm² is the bottom face. Subtract because it is not painted; ${b.surface-l*w} cm² is the five painted faces.`};
   return {...numeric,unit:"cm",prompt:`A solid cuboid has volume ${b.volume} cm³ and base ${l} cm by ${w} cm. Find its height.`,answer:h,explanation:`${b.volume} cm³ is the whole volume; ${l} × ${w} = ${l*w} cubes in each one-centimetre layer. Divide by cubes per layer to find ${h} layers. Each is 1 cm high, so height is ${h} cm.`};
 }
 function mark(q,answer,unit){
   const value=q.type==="number"?String(answer??"").trim()!==""&&Number.isFinite(Number(answer))&&Number(answer)===q.answer:q.type==="text"?q.aliases.includes(normalize(answer)):normalize(answer)===normalize(q.answer);
   const units=q.type==="number"?unit===q.unit:null;
   return {correct:value&&(units===null||units),valueCorrect:value,unitCorrect:units};
 }
 function merge(...sets){const m=new Map();for(const set of sets)for(const row of Array.isArray(set)?set:[]){if(!row?.id||!Number.isFinite(row.at))continue;const old=m.get(row.id);if(!old||(row.updatedAt||row.at)>=(old.updatedAt||old.at))m.set(row.id,row)}return [...m.values()].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))}
 function schedule(rows,now=Date.now()){
   const out={};
   for(const key of keys){
    let anchor=null,step=0,due=null;
    const rs=rows.filter(r=>r.role==="learner"&&r.kind==="answer"&&r.key===key).sort((a,b)=>a.at-b.at);
    for(const r of rs){
      if(r.mode==="baseline")continue;
      if(r.mode==="review"){
       if(anchor===null||due===null||r.at<due||r.reviewDay!==days[step])continue;
       if(r.correct&&r.independent){step++;due=step===days.length?null:Math.max(anchor+days[step]*dayMs,r.at+dayMs);}
       else{anchor=r.at;step=0;due=anchor+dayMs;}
      }else if(anchor===null||!r.correct||!r.independent){anchor=r.at;step=0;due=anchor+dayMs;}
    }
    if(anchor!==null)out[key]={anchor,day:days[step]??null,due,ready:due!==null&&now>=due,complete:step===days.length};
   }
   return out;
 }
 function stats(rows){const answer=rows.filter(r=>r.role==="learner"&&r.kind==="answer");const result={};for(const d of [...dimensions,"independence","retention"]){let rs=d==="retention"?answer.filter(r=>r.mode==="review"):d==="independence"?answer:answer.filter(r=>r.dimension===d);result[d]={total:rs.length,correct:rs.filter(r=>d==="independence"?r.independent&&r.correct:r.correct).length,independent:rs.filter(r=>r.independent).length,independentCorrect:rs.filter(r=>r.independent&&r.correct).length};}return result;}
 return {days,dayMs,concepts,dimensions,keys,choices,unitChoices,rect,cuboid,question,mark,merge,schedule,stats};
})();
