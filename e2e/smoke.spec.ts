import {test,expect} from '@playwright/test';
test('five workflows, local transaction, language and theme, no external requests',async({page})=>{
 const external:string[]=[];const faults:string[]=[];
 page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173'))external.push(r.url())});
 page.on('pageerror',e=>faults.push(e.message));
 await page.goto('/');
 await expect(page.getByRole('heading',{name:'Financial Cockpit'})).toBeVisible();
 await page.getByRole('button',{name:'Expense Tracker'}).click();
 await page.getByLabel('Name',{exact:true}).fill('Synthetic');
 await page.getByRole('button',{name:'Add category'}).click();
 const form=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});
 await form.getByLabel('Amount').fill('125.50');
 await form.getByRole('button',{name:'Save transaction'}).click();
 await expect(page.getByText('+$125.50')).toBeVisible();
 await page.getByRole('button',{name:'Financial Cockpit'}).click();
 await expect(page.getByText('$125.50',{exact:true}).first()).toBeVisible();
 for(const name of ['Budget Planner','Debt Manager','Financial Simulator']){await page.getByRole('button',{name}).click();await expect(page.getByRole('heading',{name})).toBeVisible()}
 await page.getByRole('button',{name:'Español'}).click();
 await expect(page.getByRole('heading',{name:'Simulador financiero'})).toBeVisible();
 await page.getByRole('button',{name:'Oscuro'}).click();
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 expect(external).toEqual([]);expect(faults).toEqual([]);
});
