import {mountPanel} from './panel.mjs?v=0.20.0';
const ready=mountPanel();
if(ready){import('./app.mjs?v=0.20.0').catch(error=>{console.error('Maths Thinking Lab could not start',error);const root=document.getElementById('thinkingLabRoot');if(root)root.textContent='Maths Thinking Lab could not load; please refresh the page.';});}
