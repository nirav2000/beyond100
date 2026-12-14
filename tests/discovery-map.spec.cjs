const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:4173/';
test('discovery map, branch connections, skill gaps and lesson links on mobile',async({page})=>{
 await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());await page.setViewportSize({width:390,height:844});
 await page.goto(base);await page.locator('#launchDiscoveryMap').click();await expect(page.locator('h1')).toHaveText('Discover mathematics');
 await page.locator('#search').fill('combinatorics');await page.getByRole('link',{name:'Combinatorics',exact:true}).click();
 await expect(page.locator('h1')).toHaveText('Combinatorics');await expect(page.getByRole('link',{name:'Counting Choices · permutations and combinations'})).toBeVisible();await page.getByText('Predict first, then reveal the relationship').click();await expect(page.locator('main')).toContainText('12 role assignments');
 await page.locator('[data-view="skills"]').click();await page.locator('#search').fill('factor');await expect(page.locator('[data-skill="integers.factors-multiples"]')).toBeVisible();await page.locator('[data-skill="integers.factors-multiples"] summary').first().click();await expect(page.locator('[data-code="g4l062"] a').first()).toHaveAttribute('href','https://nirav2000.github.io/TangMath/Lessons.html#g4l062');
 await page.locator('[data-view="tang"]').click();await page.locator('#search').fill('factor pairs');await page.locator('#grade').selectOption('4');await expect(page.locator('[data-code="g4l062"]')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
