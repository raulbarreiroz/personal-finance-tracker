import {test,expect} from '@playwright/test';
test('keyboard skip link, semantic transaction headers and mobile layout',async({page})=>{
 await page.goto('/');
 await page.keyboard.press('Tab');
 await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
 await page.keyboard.press('Enter');
 await expect(page.locator('main')).toBeFocused();
 await page.getByRole('button',{name:'Expense Tracker'}).click();
 await expect(page.getByRole('columnheader',{name:'Actions'})).toBeVisible();
 await page.setViewportSize({width:375,height:812});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});
