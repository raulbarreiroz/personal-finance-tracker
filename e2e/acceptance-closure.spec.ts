import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('AC-FR-DAT-005/NFR-11: combined diagnostics preserve current records',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Expense Tracker'}).click();
 await page.getByLabel('Name',{exact:true}).fill('Synthetic');await page.getByRole('button',{name:'Add category'}).click();
 const form=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});
 await form.getByLabel('Category').selectOption('Synthetic');await form.getByLabel('Amount').fill('42.50');await form.getByRole('button',{name:'Save transaction'}).click();
 const rows=[['version',1],['id','synthetic'],['currency','USD'],['opening',null],['categories','Synthetic'],['entries',{id:'duplicate',date:'2026-02-30',direction:'income',amount:100,category:'Synthetic',note:''}],['entries',{id:'duplicate',date:'2026-02-01',direction:'income',amount:100,category:'Synthetic',note:''}]];
 const csv='table,record\r\n'+rows.map(([key,value])=>key+',"'+JSON.stringify(value).replaceAll('"','""')+'"').join('\r\n');
 await page.locator('input[type=file]').setInputFiles({name:'invalid.csv',mimeType:'text/csv',buffer:Buffer.from(csv)});
 await expect(page.getByRole('alert')).toContainText('dataset.entries[1].date: Invalid date');
 await expect(page.getByRole('alert')).toContainText('dataset.entries[2]: Duplicate ID');
 await expect(page.getByText('+$42.50')).toBeVisible();
});
test('AC-NFR-06: prior valid workbook remains independently recoverable after failed save',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Expense Tracker'}).click();
 await page.getByLabel('Name',{exact:true}).fill('Synthetic');await page.getByRole('button',{name:'Add category'}).click();
 const form=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});
 await form.getByLabel('Category').selectOption('Synthetic');await form.getByLabel('Amount').fill('42.50');await form.getByRole('button',{name:'Save transaction'}).click();
 const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Save Excel'}).click();const saved=await pending;const bytes=await readFile((await saved.path())!);
 await page.getByLabel('Name',{exact:true}).fill('New category');await page.getByRole('button',{name:'Add category'}).click();
 await page.evaluate(()=>{URL.createObjectURL=()=>{throw new Error('Synthetic write failure')}});
 await page.getByRole('button',{name:'Save Excel'}).click();await expect(page.getByRole('alert')).toContainText('Synthetic write failure');
 await page.reload();await page.locator('input[type=file]').setInputFiles({name:'prior.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:bytes});
 await page.getByRole('button',{name:'Expense Tracker'}).click();await expect(page.getByText('+$42.50')).toBeVisible();
});

test('AC-FR-SIM-008: snapshot exposes starting cash, dates and unknown rate',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Expense Tracker'}).click();
 const opening=page.locator('form').filter({has:page.getByRole('button',{name:'Save opening'})});
 await opening.getByLabel('As of').fill('2026-01-01');await opening.getByLabel('Amount').fill('200');await opening.getByRole('button',{name:'Save opening'}).click();
 await page.getByRole('button',{name:'Debt Manager'}).click();
 const debt=page.locator('form').filter({has:page.getByRole('button',{name:'Add debt'})});
 await debt.getByLabel('Name',{exact:true}).fill('Synthetic debt');await debt.getByLabel('Reference date').fill('2026-01-01');await debt.getByLabel('Principal',{exact:true}).fill('600');await debt.getByLabel('Monthly payment assumption').fill('200');await debt.getByRole('button',{name:'Add debt'}).click();
 await page.locator('input[type=month]').fill('2026-01');await page.getByRole('button',{name:'Financial Simulator'}).click();
 await page.getByLabel('Name',{exact:true}).fill('Synthetic scenario');await page.getByRole('button',{name:'Create snapshot'}).click();
 const assumptions=page.locator('section.panel').filter({has:page.getByRole('heading',{name:'Scenario assumptions'})});
 await expect(assumptions).toContainText('Starting cash: $200.00');await expect(assumptions).toContainText('2026-01-01');await expect(assumptions).toContainText('$600.00');await expect(assumptions).toContainText('Annual rate: Unknown');await expect(assumptions).toContainText('Monthly payment: $200.00');
 await page.getByRole('button',{name:'Español'}).click();await expect(page.getByRole('heading',{name:'Supuestos del escenario'})).toBeVisible();
});
