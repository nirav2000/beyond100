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
  await expect(page.locator('[data-b100-release]')).toHaveText('v0.22.7');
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

test('strategy first, continuous arithmetic, dynamic explanations and persisted progress',async({page})=>{
 test.setTimeout(60000)
 await page.setViewportSize({width:390,height:850})
 await page.goto(base+'arithmetic/')
 await expect(page.locator('#answer')).toBeVisible()
 await expect(page.locator('#check')).toBeDisabled()
 await expect(page.getByRole('radio',{name:'Memorised',exact:true})).toBeVisible()
 await expect(page.locator('.hero')).not.toContainText('Work it out')
 for(let i=0;i<6;i++){
  const prompt=await page.locator('.hero strong').innerText()
  const [a,b]=prompt.split(' ÷ ').map(Number)
  expect(a%b).toBe(0)
  await page.fill('#answer',String(a/b))
  await expect(page.locator('#check')).toBeDisabled()
  await page.getByRole('radio',{name:'Memorised',exact:true}).check()
  await expect(page.locator('#check')).toBeEnabled()
  await page.click('#check')
  await expect(page.locator('.result')).toContainText('Correct!')
  await expect(page.locator('.chosen-approach')).toContainText('Memorised')
  await expect(page.locator('.best-approach .method-card')).toBeVisible()
  await expect(page.locator('.best-reason')).toContainText('Why?')
  await page.locator('#lesson').click()
  await expect(page.locator('#explore')).toContainText('make '+a)
  await expect(page.locator('#explore .model-count')).toContainText('× '+b)
  await page.locator('[data-close="study-dialog"]').click()
  await page.locator('#next').click()
 }
 await expect(page.locator('.stats')).toContainText('Question 7')
 await expect(page.locator('.stats')).toContainText('Level 2')
 await page.reload()
 await expect(page.locator('#answer')).toBeVisible()
 await expect(page.locator('.stats')).toContainText('Question 7')
 await page.click('#progress')
 await expect(page.locator('main')).toContainText('Memorised')
 await expect(page.locator('main')).toContainText('Median correct time')
 await expect(page.locator('.trend-bar')).toHaveCount(6)
 await page.click('#progress')
 for(let i=0;i<19;i++){
  await page.selectOption('#skill',String(i))
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy()
  const prompt=await page.locator('.hero strong').innerText()
  await page.fill('#answer','0')
  await page.getByRole('radio',{name:'Not sure',exact:true}).check()
  await page.click('#check')
  await expect(page.locator('.result')).toContainText(prompt)
  await expect(page.locator('.chosen-approach')).toContainText('Not sure')
  await expect(page.locator('.best-approach .method-card')).toBeVisible()
  await expect(page.locator('.best-reason')).toContainText('Why?')
  await page.locator('#compare').click()
  await expect(page.locator('#study-content .best-approach')).toContainText('Best approach')
  await page.locator('[data-close="study-dialog"]').click()
  await page.locator('#lesson').click()
  await expect(page.locator('#explore')).not.toBeEmpty()
  await page.locator('[data-close="study-dialog"]').click()
  await page.click('#next')
 }
 await page.selectOption('#skill','0')
 await page.locator('#help-model').click()
 await page.click('#reveal-help')
 await expect(page.locator('#help-warning .model-count')).toBeVisible()
 await page.locator('[data-close="study-dialog"]').click()
 await page.fill('#answer','0')
 await page.getByRole('radio',{name:'Not sure',exact:true}).check()
 await page.click('#check')
 await expect(page.locator('.result')).toContainText('With help')
 await page.click('#progress')
 await expect(page.locator('.history').first()).toContainText('With help')
})

test('arithmetic skills fit one practice screen on iPhone, iPad and desktop',async({page})=>{
 test.setTimeout(120000)
 await page.goto(base+'arithmetic/')
 await expect(page.locator('#answer')).toBeVisible()
 for(const viewport of [{width:320,height:568},{width:375,height:550},{width:390,height:650},{width:430,height:740},{width:844,height:390},{width:667,height:375},{width:768,height:1024},{width:1280,height:720}]){
  await page.setViewportSize(viewport)
  for(let i=0;i<19;i++){
   await page.selectOption('#skill',String(i))
   const bounds=await page.evaluate(()=>{
    const nodes=[...document.querySelectorAll('#work, #answer, #check, .strategy, .panel-tools, .practice-nav')]
    return {viewport:innerHeight,height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,screenWidth:innerWidth,visible:nodes.every(n=>{const r=n.getBoundingClientRect();return r.top>=-1&&r.left>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}),tap:[...document.querySelectorAll('.strategy')].every(n=>n.getBoundingClientRect().height>=43.9)}
   })
   expect(bounds,JSON.stringify({viewport,skill:i,bounds})).toMatchObject({visible:true,tap:true})
   expect(bounds.height,JSON.stringify({viewport,skill:i,bounds})).toBeLessThanOrEqual(bounds.viewport+1)
   expect(bounds.width).toBeLessThanOrEqual(bounds.screenWidth+1)
  }
 }
 await page.setViewportSize({width:320,height:568})
 await page.locator('#method-guide').click()
 await expect(page.locator('#study-dialog')).toBeVisible()
 await page.locator('[data-close="study-dialog"]').click()
 await page.locator('#sync-open').click()
 await expect(page.locator('#sync-dialog')).toBeVisible()
 await expect(page.locator('#sync-status')).toBeVisible()
 await page.locator('[data-close="sync-dialog"]').click()
 await expect(page.locator('#answer')).toBeVisible()
})

test.describe('in-app maths keypad on touch devices',()=>{
 test.use({hasTouch:true,isMobile:true,viewport:{width:390,height:650}})
 test('keypad opens after strategy selection, accepts answers and preserves the layout',async({page})=>{
  await page.goto(base+'arithmetic/')
  await expect(page.locator('#practice-form')).toHaveAttribute('data-entry','keypad')
  await expect(page.locator('#answer')).toHaveAttribute('inputmode','none')
  await expect(page.locator('#answer')).toHaveAttribute('readonly','')
  const [a,b]=(await page.locator('.hero strong').innerText()).split(' ÷ ').map(Number)
  const before=await page.locator('#answer').boundingBox()
  await page.getByRole('radio',{name:'Memorised',exact:true}).click()
  await expect(page.locator('#practice-form')).toHaveAttribute('data-stage','keys')
  await expect(page.locator('#keypad-panel')).toBeVisible()
  const after=await page.locator('#answer').boundingBox()
  expect(Math.abs(before.y-after.y)).toBeLessThan(2)
  for(const digit of String(a/b))await page.locator('[data-key="'+digit+'"]').click()
  await expect(page.locator('#answer')).toHaveValue(String(a/b))
  await page.locator('[data-key="backspace"]').click()
  await page.locator('[data-key="clear"]').click()
  await expect(page.locator('#answer')).toHaveValue('')
  for(const digit of String(a/b))await page.locator('[data-key="'+digit+'"]').click()
  await page.locator('#method-guide').click()
  await expect(page.locator('#practice-form')).toHaveAttribute('data-stage','strategy')
  await page.getByRole('radio',{name:'Compensation',exact:true}).click()
  await expect(page.locator('#answer')).toHaveValue(String(a/b))
  await page.locator('#check').click()
  await expect(page.locator('.result')).toContainText('Correct!')
  await page.locator('#next').click()
  await expect(page.locator('#practice-form')).toHaveAttribute('data-stage','strategy')
  await expect(page.locator('#answer')).toHaveValue('')
  await page.locator('#entry-switch').click()
  await expect(page.locator('#answer')).not.toHaveAttribute('readonly','')
  await page.reload()
  await expect(page.locator('#practice-form')).toHaveAttribute('data-entry','keyboard')
 })
 test('all 19 skills fit in both keypad and strategy stages at short phone sizes',async({page})=>{
  test.setTimeout(120000)
  await page.goto(base+'arithmetic/')
  await expect(page.locator('#practice-form')).toHaveAttribute('data-entry','keypad')
  for(const viewport of [{width:320,height:568},{width:375,height:550},{width:390,height:650},{width:667,height:375},{width:844,height:390}]){
   await page.setViewportSize(viewport)
   for(let i=0;i<19;i++){
    await page.selectOption('#skill',String(i))
    const before=await page.locator('#answer').boundingBox()
    const strategyBounds=await page.evaluate(()=>({height:document.documentElement.scrollHeight,viewport:innerHeight,workBottom:document.querySelector('#work').getBoundingClientRect().bottom,hero:document.querySelector('.hero').getBoundingClientRect().height,header:document.querySelector('header').getBoundingClientRect().height,strategies:document.querySelector('.strategies').getBoundingClientRect().height}))
    expect(strategyBounds.height,JSON.stringify({viewport,skill:i,strategyBounds})).toBeLessThanOrEqual(strategyBounds.viewport+1)
    await page.getByRole('radio',{name:'Memorised',exact:true}).click()
    await expect(page.locator('#practice-form')).toHaveAttribute('data-stage','keys')
    const after=await page.locator('#answer').boundingBox()
    expect(Math.abs(before.y-after.y)).toBeLessThan(2)
    expect(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth+1),JSON.stringify({viewport,skill:i,stage:'keys'})).toBeTruthy()
    expect(await page.locator('.math-key').evaluateAll(es=>es.every(e=>e.getBoundingClientRect().height>=43.9))).toBeTruthy()
    const slash=page.locator('[data-key="/"]')
    if([4,5,6,7,8,9,10,12,14].includes(i))await expect(slash).toBeEnabled()
    else await expect(slash).toBeDisabled()
   }
  }
 })
})
