const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/measurement-lab/';
test.beforeEach(async({page})=>{await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4173/')?route.continue():route.abort());});
test('five visuals, rectangle predictions and cuboid net/layers work on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'?stage=1');await expect(page.locator('.concept')).toHaveCount(5);
 await expect(page.locator('.concept svg')).toHaveCount(5);
 await page.locator('nav [data-stage="2"]').click();await expect(page.locator('main')).toContainText('24 cm²');
 await page.locator('nav [data-stage="4"]').click();
 await expect(page.locator('#rectResults')).toContainText('hidden');
 await page.locator('#prediction').fill('Same perimeter, different area');
 await page.locator('#rw').fill('5');await page.locator('#rh').fill('2');
 await page.locator('[data-act="rect-reveal"]').click();await expect(page.locator('#rectResults')).toContainText('14 cm · area 10 cm²');
 await expect(page.locator('#rectFeedback')).toContainText('counterexample');
 await page.locator('#challenge').selectOption('sameA');await page.locator('#prediction').fill('Same area, longer perimeter');await page.locator('#rw').fill('6');await page.locator('#rh').fill('2');await page.locator('[data-act="rect-reveal"]').click();await expect(page.locator('#rectResults')).toContainText('16 cm · area 12 cm²');await expect(page.locator('#rectFeedback')).toContainText('counterexample');
 await page.locator('[data-act="solid-surface"]').click();await expect(page.locator('#solidDetail')).toContainText('Unfold');
 await page.locator('[data-act="solid-reveal"]').click();await expect(page.locator('#solidResults')).toContainText('32 cm²');
 await expect(page.locator('#solidMeaning')).toContainText('outside surface');
 await page.locator('[data-act="solid-volume"]').click();await expect(page.locator('#solidDetail')).toContainText('Layer 2');
 await page.locator('[data-act="solid-reveal"]').click();await expect(page.locator('#solidResults')).toContainText('12 cm³');
 await expect(page.locator('#solidMeaning')).toContainText('cubes per layer');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();expect(errors).toEqual([]);
});
test('independent first answers persist, rehearsal excluded, delayed checks deferred',async({page})=>{
 await page.goto(base+'?stage=3');await page.locator('[data-act="quiz-understanding"]').click();
 await page.locator('input[value="Perimeter"]').check();await page.locator('button[type="submit"]').click();await expect(page.locator('#answerFeedback')).toContainText('Correct!');
 let data=await page.evaluate(()=>JSON.parse(localStorage.getItem('beyond100.measurement.v1')));expect(data.rows[0].correct).toBe(true);expect(data.rows[0].independent).toBe(true);
 await page.reload();await page.locator('#role').selectOption('parent');await page.locator('nav [data-stage="3"]').click();await page.locator('[data-act="quiz-understanding"]').click();await page.locator('input[value="Area"]').check();await page.locator('button[type="submit"]').click();await expect(page.locator('#answerFeedback')).toContainText('Not quite.');
 await page.goto(base+'?stage=parent');await expect(page.locator('.stat').filter({hasText:'Concept understanding'})).toContainText('1 / 1');
 await page.locator('nav [data-act="home"]').click();await page.locator('[data-act="baseline"]').click();await page.locator('input[value="Area"]').check();await page.locator('button[type="submit"]').click();await expect(page.locator('#answerFeedback')).toContainText('Answer recorded.');await expect(page.locator('#answerFeedback')).not.toContainText('Correct!');
});
test('explanation first draft, model reveal and parent rating are separate',async({page})=>{
 await page.goto(base+'?stage=5');await page.locator('[data-act="explain"]').click();await page.locator('#what').fill('Count all outside edges.');await page.locator('#why').fill('There are two lengths and two widths.');await page.locator('[data-act="ex-compare"]').click();await expect(page.locator('#exModels')).toContainText('Mathematical language');await page.locator('#revision').fill('Add twice the sum of length and width.');await page.locator('[data-act="ex-save"]').click();await page.goto(base+'?stage=parent');await expect(page.locator('main')).toContainText('Add twice the sum');await page.locator('select[data-field="reason"]').selectOption('Secure');const d=await page.evaluate(()=>JSON.parse(localStorage.getItem('beyond100.measurement.v1')));expect(d.rows.find(r=>r.kind==='explanation').ratings.reason).toBe('Secure');
});
