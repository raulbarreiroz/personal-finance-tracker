import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('AC-NFR-01/08: offline recording, forecast, save and reopen without external requests',async({page,context})=>{
 const external:string[]=[];context.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173')&&!r.url().startsWith('blob:'))external.push(r.url())});
 await page.goto('/');await page.evaluate(async()=>{await navigator.serviceWorker.ready});await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 await context.setOffline(true);
 try{
 await page.getByRole('button',{name:'Expense Tracker'}).click();await page.getByRole('textbox',{name:'Name',exact:true}).fill('Synthetic');await page.getByRole('button',{name:'Add category'}).click();
 const form=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});await form.getByLabel('Category').selectOption('Synthetic');await form.getByLabel('Amount').fill('42.50');await form.getByRole('button',{name:'Save transaction'}).click();await expect(page.getByText('+$42.50')).toBeVisible();
 await page.getByRole('button',{name:'Financial Cockpit'}).click();await expect(page.getByText('$42.50',{exact:true}).first()).toBeVisible();
 const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Save Excel'}).click();const download=await pending;const path=await download.path();expect(path).not.toBeNull();
 await page.getByRole('button',{name:'New',exact:true}).click();await page.locator('input[type=file]').setInputFiles({name:'synthetic.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:await readFile(path!)});await page.getByRole('button',{name:'Expense Tracker'}).click();await expect(page.getByText('+$42.50')).toBeVisible();expect(external).toEqual([]);
 }finally{await context.setOffline(false)}
});
test('AC-FR-UI-005: language and theme survive reload without financial preference storage',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Español'}).click();const dark=page.getByRole('button',{name:'Oscuro',exact:true});if(await dark.isVisible())await dark.click();
 await page.reload();await expect(page.getByRole('button',{name:'English',exact:true})).toBeVisible();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
 const stored=await page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('pft-')).map(k=>[k,localStorage.getItem(k)])));expect(stored).toEqual({'pft-lang':'es','pft-theme':'dark'});
});
test('AC-NFR-09 partial: keyboard navigation reaches all five modules',async({page})=>{
 await page.goto('/');const names=['Financial Cockpit','Expense Tracker','Budget Planner','Debt Manager','Financial Simulator'];for(const name of names){const button=page.getByRole('button',{name,exact:true});await button.focus();await page.keyboard.press('Enter');await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()}
});
