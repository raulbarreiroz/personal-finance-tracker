import {test,expect} from '@playwright/test';
test('keyboard-only module navigation and transaction entry',async({page})=>{
 await page.goto('/');
 const reach=async(name:string)=>{const target=page.getByRole('button',{name,exact:true});for(let i=0;i<150;i++){if(await target.evaluate(e=>e===document.activeElement)){await page.keyboard.press('Enter');return}await page.keyboard.press('Tab')}throw Error('Keyboard target unreachable: '+name)};
 for(const name of ['Expense Tracker','Budget Planner','Debt Manager','Financial Simulator','Financial Cockpit']){await reach(name);await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()}
 await reach('Expense Tracker');
 const name=page.getByRole('textbox',{name:'Name',exact:true});
 for(let i=0;i<150;i++){if(await name.evaluate(e=>e===document.activeElement))break;await page.keyboard.press('Tab')}
 await expect(name).toBeFocused();await page.keyboard.type('Keyboard fixture');await reach('Add category');
 const amount=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})}).getByLabel('Amount');
 for(let i=0;i<150;i++){if(await amount.evaluate(e=>e===document.activeElement))break;await page.keyboard.press('Tab')}
 await expect(amount).toBeFocused();await page.keyboard.type('42.50');await reach('Save transaction');
 await expect(page.getByRole('row').filter({hasText:'Keyboard fixture'})).toContainText('42.50');
});
