const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
test.beforeEach(async({page})=>{await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());});
test('lab links are independent responsive boxes, no overlap at phone or tablet widths',async({page})=>{
 await page.goto(base);await page.locator('#launchMathsThinkingLab').click();
 for(const width of [390,834,1280]){
  await page.setViewportSize({width,height:850});
  const links=page.locator('#thinkingLabRoot .b100-lab-links .b100-lab-link');await expect(links).toHaveCount(5);
  const rects=await links.evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};}));
  expect(rects.every(r=>r.w>80&&r.h>=44&&r.x>=0&&r.x+r.w<=width+1)).toBeTruthy();
  for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){let a=rects[i],b=rects[j];expect(Math.min(a.x+a.w,b.x+b.w)>Math.max(a.x,b.x)+1&&Math.min(a.y+a.h,b.y+b.h)>Math.max(a.y,b.y)+1).toBeFalsy();}
 }
});
test('standalone lab headers share breadcrumbs, current version and responsive stage menus',async({page})=>{
 for(const path of ['arithmetic/','counting-lab/','measurement-lab/?stage=1','question-mastery/','discovery-map/']){
  await page.goto(base+path);await expect(page.locator('.b100-lab-header .b100-breadcrumb')).toBeVisible();
  await expect(page.locator('[data-b100-release]')).toHaveText('v0.21.0');
  for(const width of [390,834]){await page.setViewportSize({width,height:850});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();}
  await page.locator('.b100-lab-menu summary').click();await expect(page.locator('.b100-menu-items a').first()).toBeVisible();await page.keyboard.press('Escape');await expect(page.locator('.b100-lab-menu')).not.toHaveAttribute('open','');
 }
});
test('counting card manipulation and visual connections work without revealing independent answers',async({page})=>{
 await page.setViewportSize({width:834,height:1000});await page.goto(base+'counting-lab/');
 await page.locator('[data-card="2"]').click();await page.locator('[data-slot="2"]').click();await expect(page.locator('[data-slot="2"]')).toHaveText('3');
 await expect(page.locator('[data-card="2"]')).toBeDisabled();await page.locator('[data-slot="2"]').click();await expect(page.locator('[data-card="2"]')).toBeEnabled();
 await page.locator('#modeFix').click();await page.locator('[data-card="2"]').click();await page.locator('[data-slot="2"]').click();await expect(page.locator('[data-slot="2"]')).toHaveClass(/fixed/);
 await page.locator('#kind').selectOption('letters');await expect(page.locator('[data-slot="2"]')).toHaveText('C');
 await page.locator('#prediction').fill('6');await page.locator('#reveal').click();await expect(page.locator('.choice-factors .locked-factor b')).toHaveText('1');
 await page.locator('[data-stage="choose"]').click();await page.locator('#merge').click();await expect(page.locator('#teams .team-bubble')).toHaveCount(6);await expect(page.locator('#teamCount')).toContainText('6 unique teams');
 await page.locator('[data-stage="beyond"]').click();await expect(page.locator('.prob-order.favourable')).toHaveCount(6);await page.locator('#probPosition').selectOption('3');await expect(page.locator('.prob-order.favourable')).toHaveCount(6);
 await page.locator('#routeNext').click();await expect(page.locator('#routeCount')).toHaveText('Route 2 of 10');
 await page.locator('#pascalN').selectOption('5');await page.locator('#pascalK').selectOption('2');await expect(page.locator('.pascal-cell.chosen-cell')).toHaveText('10');
 await page.locator('[data-stage="practice"]').click();await expect(page.locator('.math-meaning')).toHaveCount(0);await expect(page.locator('#answer')).toBeVisible();
});

test('adaptive arithmetic saves recall and changes level',async({page})=>{
 await page.setViewportSize({width:390,height:850})
 await page.goto(base+'arithmetic/')
 for(let i=0;i<5;i++){
  const [a,b]=(await page.locator('.hero strong').innerText()).split(' ÷ ').map(Number)
  expect(a%b).toBe(0)
  await page.fill('#answer',String(a/b))
  await page.click('form button')
  await page.getByText('Memorised',{exact:true}).click()
  await page.click('#next')
 }
 await expect(page.locator('.stats')).toContainText('Level 2')
 await page.reload()
 await page.click('#progress')
 await expect(page.locator('main')).toContainText('Memorised')
 for(let i=0;i<19;i++){
  await page.selectOption('#skill',String(i))
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy()
  await page.fill('#answer','0')
  await page.click('form button')
  await page.getByText('Memorised',{exact:true}).click()
  await page.click('#next')
 }
 await page.locator('#lesson > summary').click()
 await page.click('#less')
 await expect(page.locator('#count')).toContainText('342')
})
