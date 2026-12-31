import {test,expect} from '@playwright/test';
test('expense category correction, amount edit, cancel and confirm deletion; monthly budget',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Expense Tracker',exact:true}).click();
 await page.locator('input[type=month]').fill('2026-01');
 for(const category of ['Food','Transport']){await page.getByRole('textbox',{name:'Name',exact:true}).fill(category);await page.getByRole('button',{name:'Add category'}).click()}
 const form=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});
 await form.getByLabel('Type').selectOption('expense');await form.getByLabel('Category').selectOption('Food');await form.getByLabel('Date',{exact:true}).fill('2026-01-06');await form.getByLabel('Amount').fill('40');await form.getByRole('button',{name:'Save transaction'}).click();
 const row=page.getByRole('row').filter({hasText:'2026-01-06'});await expect(row).toContainText('Food');await expect(row).toContainText('$40.00');
 await row.getByRole('button',{name:'Edit'}).click();await form.getByLabel('Category').selectOption('Transport');await form.getByLabel('Amount').fill('70');await form.getByRole('button',{name:'Save transaction'}).click();await expect(row).toContainText('Transport');await expect(row).toContainText('$70.00');await expect(row).toHaveCount(1);
 await page.getByRole('button',{name:'Budget Planner',exact:true}).click();const budget=page.locator('form').filter({has:page.getByRole('button',{name:'Save budget'})});await budget.getByLabel('Category').selectOption('Transport');await budget.getByLabel('Allocation').fill('100');await budget.getByRole('button',{name:'Save budget'}).click();await expect(page.getByText(/Remaining.*\$30\.00/)).toBeVisible();await page.locator('input[type=month]').fill('2026-02');await expect(page.getByText(/Remaining.*\$30\.00/)).toHaveCount(0);
 await page.locator('input[type=month]').fill('2026-01');await page.getByRole('button',{name:'Expense Tracker',exact:true}).click();page.once('dialog',d=>d.dismiss());await row.getByRole('button',{name:'Delete'}).click();await expect(row).toHaveCount(1);page.once('dialog',d=>d.accept());await row.getByRole('button',{name:'Delete'}).click();await expect(row).toHaveCount(0);
});
test('all five module headings in both locales and themes',async({page})=>{
 await page.goto('/');const names=[['Financial Cockpit','Panel financiero'],['Expense Tracker','Registro de gastos'],['Budget Planner','Planificador'],['Debt Manager','Gestor de deudas'],['Financial Simulator','Simulador financiero']];
 for(const locale of [0,1]){if(locale===1)await page.getByRole('button',{name:'Español',exact:true}).click();for(const theme of ['light','dark']){const toggle=page.getByRole('button',{name:theme==='dark'?(locale?'Oscuro':'Dark'):(locale?'Claro':'Light'),exact:true});if(await toggle.isVisible())await toggle.click();for(const pair of names){await page.getByRole('button',{name:pair[locale],exact:true}).click();await expect(page.getByRole('heading',{name:pair[locale],exact:true})).toBeVisible();await expect(page.locator('html')).toHaveAttribute('data-theme',theme)}}}
});
