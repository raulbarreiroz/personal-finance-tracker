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
