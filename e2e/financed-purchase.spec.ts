import {test,expect} from '@playwright/test';
test('financed purchase records only cash down payment',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Expense Tracker'}).click();
 await page.getByLabel('Name',{exact:true}).fill('Synthetic');
 await page.getByRole('button',{name:'Add category'}).click();
 await page.getByRole('button',{name:'Debt Manager'}).click();
 const form=page.locator('form').filter({has:page.getByRole('button',{name:'Add debt'})});
 await form.getByLabel('Name',{exact:true}).fill('Synthetic purchase');
 await form.getByLabel('Principal',{exact:true}).fill('600');
 await form.getByLabel('Annual rate % (blank unknown)').fill('0');
 await form.getByLabel('Monthly payment assumption').fill('100');
 await form.getByLabel('Cash down payment (optional zero)').fill('50');
 await form.getByRole('button',{name:'Add debt'}).click();
 await page.getByRole('button',{name:'Financial Cockpit'}).click();
 await expect(page.getByText('$50.00',{exact:true}).first()).toBeVisible();
 await expect(page.getByText('$600.00',{exact:true}).first()).toBeVisible();
});
