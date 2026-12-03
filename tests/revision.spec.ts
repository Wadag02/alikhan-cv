import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('three languages, final-only CV, fixed XP and translated details',async({page})=>{
 await page.goto('/');
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await expect(page.locator('.language-switch button')).toHaveText(['KZ','EN','RU']);
 await expect(page.locator('#home button')).toHaveCount(0);
 await expect(page.locator('form[action="/api/resume"]')).toHaveCount(1);
 const width=await page.locator('.xp > div').evaluate(el=>el.getBoundingClientRect().width);
 for(const lang of ['KZ','RU','EN']){
  await page.getByRole('button',{name:lang,exact:true}).click();
  for(const size of [320,768,1440]){
   await page.setViewportSize({width:size,height:900});
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
  }
  const violations=(await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze()).violations;
  expect(violations).toEqual([]);
 }
 await page.setViewportSize({width:1280,height:900});
 const before=await page.locator('.xp > div').evaluate(el=>el.getBoundingClientRect().width);
 await page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
 await expect(page.locator('.xp')).toHaveAttribute('aria-valuenow','100');
 expect(await page.locator('.xp > div').evaluate(el=>el.getBoundingClientRect().width)).toBe(before);
 expect(width).toBeGreaterThan(0);
 await page.getByRole('button',{name:'RU',exact:true}).click();
 await page.goto('/projects/household-classification');
 await expect(page.getByRole('heading',{name:'Результаты',exact:true})).toBeVisible();
 await expect(page.locator('main')).toContainText('83.3%');
 await page.goto('/');await expect(page.locator('html')).toHaveAttribute('lang','ru');
});
