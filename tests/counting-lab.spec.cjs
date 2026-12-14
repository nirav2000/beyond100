const {test,expect}=require('@playwright/test');const base='http://127.0.0.1:4173/';
test('Counting Choices mobile discovery and saved first answers',async({page})=>{
 await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());await page.setViewportSize({width:390,height:844});
 await page.goto(base);await page.locator('#launchMathsThinkingLab').click();await page.locator('#thinkingLabRoot a[href="counting-lab/"]').click();
 await expect(page.locator('h1')).toHaveText('How many different orders?');await page.locator('#card').selectOption({value:'2'});await page.locator('#position').selectOption({value:'2'});await page.locator('#lock').click();
 await page.locator('#prediction').fill('6');await page.locator('#reveal').click();await expect(page.locator('.feedback .factor')).toContainText('3 × 2 × 1 × 1 = 3! = 6');await page.locator('#list').click();await expect(page.locator('.arrangements span')).toHaveCount(6);
 await page.locator('#kind').selectOption('letters');await expect(page.locator('.slot .fixed')).toHaveText('C');
 await page.locator('[data-stage="choose"]').click();await page.locator('#swap').click();await expect(page.locator('#compare')).toContainText('Same team');
 await expect(page.locator('[aria-label="All twelve role assignments"] .branch span')).toHaveCount(12);
 await expect(page.locator('.math-meaning').filter({hasText:'FOR EACH captain'})).toContainText('FOR EACH captain');
 await page.locator('[data-stage="practice"]').click();await page.locator('#answer').fill('120');await page.locator('#check').click();await expect(page.locator('#feedback')).toContainText('Correct!');await page.reload();await page.locator('[data-stage="parent"]').click();await expect(page.locator('.history')).toContainText('First answer: 120');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
