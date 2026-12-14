// Maths Thinking Lab occupies its own full-screen modal while remaining in the Beyond 100 app.
export function mountPanel(){
 const nav=document.querySelector('.section-nav'),main=document.querySelector('#main');
 if(!nav||!main||document.getElementById('thinkingLabRoot'))return false;
 const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('./styles.css',import.meta.url).href;document.head.appendChild(link);
 const button=document.createElement('button');
 button.type='button';button.textContent='Maths Thinking Lab';button.dataset.section='thinking-lab';
 button.id='openThinkingLab';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','thinkingLabDialog');
 const dialog=document.createElement('dialog');
 dialog.id='thinkingLabDialog';dialog.className='tl-fullscreen-dialog';
 dialog.setAttribute('aria-labelledby','thinkingLabDialogTitle');
 dialog.dataset.noteIgnore='true';
 const windowShell=document.createElement('div');windowShell.className='tl-window';
 const windowHeader=document.createElement('header');windowHeader.className='tl-window-header';
 windowHeader.innerHTML='<div class="tl-window-heading"><span>BEYOND 100 · MATHS</span><h2 id="thinkingLabDialogTitle">Maths Thinking Lab</h2></div><button type="button" id="closeThinkingLab" class="tl-window-close" aria-label="Close Maths Thinking Lab">Close <span aria-hidden="true">×</span></button>';
 const windowScroll=document.createElement('div');windowScroll.className='tl-window-scroll';windowScroll.id='thinkingLabScroll';
 const section=document.createElement('section');section.id='thinking-lab';section.className='tl-lesson';section.setAttribute('aria-label','Maths Thinking Lab activities');
 const root=document.createElement('div');root.id='thinkingLabRoot';root.className='tl';
 root.innerHTML="<div class=\"tl-head\"><div><p class=\"eyebrow\">SEE THE STRUCTURE</p><h2>Maths Thinking Lab</h2><p>Make a prediction, try moving things around, then explain what you discovered.</p></div><div class=\"tl-modes\" role=\"group\" aria-label=\"Training profile\"><button type=\"button\" id=\"tlRolelearner\" aria-pressed=\"true\">Sai · Practice</button><button type=\"button\" id=\"tlRoleparent\" aria-pressed=\"false\">Parent Academy</button></div></div>\n<div class=\"tl-controls\"><label>Topic<select id=\"tlTopic\" aria-label=\"Maths topic\"></select></label><label>Technique<select id=\"tlTechnique\" aria-label=\"Thinking technique\"></select></label><label>Difficulty<select id=\"tlLevel\" aria-label=\"Difficulty\"><option value=\"1\">Foundations</option><option value=\"2\">Year 5</option><option value=\"3\">Challenge</option></select></label></div>\n<div class=\"tl-main\"><div class=\"tl-question\"><span class=\"tl-tag\" id=\"tlTag\"></span><p id=\"tlMethod\" class=\"tl-instruction\"></p><h3 id=\"tlPrompt\">Loading a challenge...</h3><p class=\"tl-instruction\">Try to see the relationship before performing a calculation.</p></div><div class=\"tl-content\"><p class=\"tl-curriculum\">Beyond 100 skill: <code id=\"tlTopicSkill\"></code></p><p class=\"tl-subhead\">1. Which thinking tool could help?</p><div id=\"tlStrategies\" class=\"tl-options\" role=\"group\" aria-label=\"Choose thinking strategy\"></div><p class=\"tl-subhead\">2. Make a prediction</p><div id=\"tlChoices\" class=\"tl-options\" role=\"group\" aria-label=\"Choose answer\"></div>\n<p class=\"tl-subhead\">3. Explore the visual relationship</p><div class=\"tl-actions\"><button id=\"tlShow\" class=\"tl-btn\" type=\"button\">Show diagram</button><button id=\"tlHint\" class=\"tl-btn\" type=\"button\">Hint 1 of 2</button></div><p id=\"tlHintText\" class=\"tl-feedback\" aria-live=\"polite\" hidden></p><div id=\"tlVisual\" hidden><div class=\"tl-diagram\" id=\"tlDiagram\"></div><div class=\"tl-model-actions\"><button type=\"button\" class=\"tl-btn\" id=\"tlViewA\" aria-pressed=\"true\">Diagram A</button><button type=\"button\" class=\"tl-btn\" id=\"tlViewB\" aria-pressed=\"false\">Diagram B</button></div><p class=\"tl-caption\">Switch representations to explore what changes or stays the same. Diagrams and hints are tracked separately.</p></div>\n<p class=\"tl-subhead\"><label for=\"tlWhy\">Explain it in your own words <span class=\"tl-caption\">(not automatically marked)</span></label></p><textarea id=\"tlWhy\" rows=\"2\" placeholder=\"I know this because...\"></textarea><div class=\"tl-actions\"><button id=\"tlCheck\" class=\"tl-btn primary\" type=\"button\" disabled>Check prediction</button><button id=\"tlReveal\" class=\"tl-btn\" type=\"button\">Reveal / need teaching</button><button id=\"tlSame\" class=\"tl-btn\" type=\"button\">New numbers, same technique</button><button id=\"tlNext\" class=\"tl-btn\" type=\"button\">Next technique</button></div><div id=\"tlFeedback\" class=\"tl-feedback\" role=\"status\" aria-live=\"polite\" hidden></div><div id=\"tlSolution\" class=\"tl-solution\" hidden><strong>Why it works</strong><p id=\"tlSolutionText\"></p></div><p class=\"tl-caption\" id=\"tlStatus\" aria-live=\"polite\">Think first, calculate later.</p></div></div>\n<section id=\"tlParent\" class=\"tl-coach\" hidden><h3 id=\"tlCoachTitle\">Parent Academy</h3><p><strong>Ask:</strong> <span id=\"tlCoachPrompt\"></span></p><p><strong>Watch out for:</strong> <span id=\"tlCoachTrap\"></span></p><p><strong>Mathematical explanation:</strong> <span id=\"tlCoachProof\"></span></p><p class=\"tl-curriculum\"><strong>Underlying skill:</strong> <span id=\"tlCoachSkill\"></span></p><p class=\"tl-parent-steps\"><strong>Teaching sequence:</strong> Ask for a prediction; draw a diagram; let Sai explain; change one number; try a counterexample; revisit without hints tomorrow.</p><div class=\"tl-actions\"><button id=\"tlParentExample\" type=\"button\" class=\"tl-btn\">Show worked explanation and diagram</button></div></section>\n<div class=\"tl-actions\"><button type=\"button\" id=\"tlFactorOpen\" class=\"tl-btn\">Explore factor pairs and the square-root rule</button><button type=\"button\" id=\"tlPrintButton\" class=\"tl-btn\">Print six random questions + key</button></div><section id=\"tlFactor\" class=\"tl-factor\" hidden><h3>Factor Explorer · linked to Dol</h3><p id=\"tlFactorIntro\"></p><div class=\"tl-factor-controls\"><label>Try a divisor<select id=\"tlFactorTest\" aria-label=\"Try a divisor\"></select></label></div><p id=\"tlFactorResult\" role=\"status\" aria-live=\"polite\"></p><div id=\"tlFactorPicture\" class=\"tl-diagram\"></div><p id=\"tlFactorList\"></p><p class=\"tl-caption\">Why stop at the square root? If both factors exceeded the square root, their product would exceed the target. So each factor pair contains a factor at or below it.</p></section>\n<div class=\"tl-stats\" aria-label=\"Practice summary\"><div class=\"tl-stat\"><strong id=\"tlCompleted\">0</strong><span>Attempts</span></div><div class=\"tl-stat\"><strong id=\"tlAcc\">-</strong><span>First-try accuracy</span></div><div class=\"tl-stat\"><strong id=\"tlIndependent\">0</strong><span>Independent correct</span></div><div class=\"tl-stat\"><strong id=\"tlReview\">0</strong><span>Techniques for review</span></div></div><p class=\"tl-caption\" id=\"tlRecordNote\"></p><p class=\"tl-caption\">Original structural reasoning exercises, not reproductions of Greg Tang's copyrighted books or puzzles.</p>";
 const measurement=document.createElement('a');measurement.href='measurement-lab/';measurement.className='tl-btn';measurement.textContent='Measurement Discovery Lab · fence, tile, frame, wrap, fill';root.prepend(measurement);
 const counting=document.createElement('a');counting.href='counting-lab/';counting.className='tl-btn';counting.textContent='Counting Choices · permutations, combinations and factorials';root.prepend(counting);
 const discovery=document.createElement('a');discovery.href='discovery-map/';discovery.className='tl-btn';discovery.textContent='Mathematical Discovery Map · find related skills and lessons';root.prepend(discovery);
 section.appendChild(root);
 windowScroll.appendChild(section);
 windowShell.append(windowHeader,windowScroll);
 dialog.appendChild(windowShell);
 document.body.appendChild(dialog);
 nav.appendChild(button);
 let returnFocus=button;
 function openLab(){
  if(dialog.open)return;
  const focused=document.activeElement;
  returnFocus=focused&&focused!==document.body&&typeof focused.focus==='function'?focused:button;
  dialog.showModal();
 }
 button.addEventListener('click',openLab);
  document.getElementById('launchMathsThinkingLab')?.addEventListener('click',openLab);
 windowHeader.querySelector('#closeThinkingLab').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{
  const target=returnFocus?.isConnected?returnFocus:button;
  target.focus({preventScroll:true});
 });
 window.BEYOND100_OPEN_THINKING_LAB=openLab;
 const print=document.createElement('div');print.id='tlPrint';print.setAttribute('aria-label','Printable thinking exercises');document.body.appendChild(print);
 return true;
}
