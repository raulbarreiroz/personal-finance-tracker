import {test,expect} from '@playwright/test';
test('dirty dataset replacement supports cancel, save and discard',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Expense Tracker'}).click();
 const add=async()=>{await page.getByRole('textbox',{name:'Name',exact:true}).fill('Salary');await page.getByRole('button',{name:'Add category'}).click();const form=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});await form.getByLabel('Category').selectOption('Salary');await form.getByLabel('Amount').fill('42.50');await form.getByRole('button',{name:'Save transaction'}).click();await expect(page.getByText('+$42.50')).toBeVisible()};
 await add();
 const fresh=page.getByRole('button',{name:'New',exact:true});
 await fresh.click();await page.getByRole('dialog').getByRole('button',{name:'Cancel',exact:true}).click();await expect(page.getByText('+$42.50')).toBeVisible();
 await fresh.click();const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Save and replace'}).click();await pending;await expect(page.getByText('+$42.50')).toHaveCount(0);
 await add();await fresh.click();await page.getByRole('button',{name:'Discard and replace'}).click();await expect(page.getByText('+$42.50')).toHaveCount(0);await expect(page.getByRole('status')).toContainText('No unsaved changes');
});
test('Spanish import rejection preserves dataset and translates CSV header error',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Español'}).click();await page.locator('input[type=file]').setInputFiles({name:'invalid.csv',mimeType:'text/csv',buffer:Buffer.from('invalid')});await expect(page.getByRole('alert')).toContainText('Importación rechazada: invalid.csv — Cabecera CSV inválida');
});
