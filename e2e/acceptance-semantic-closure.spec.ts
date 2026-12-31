import {test,expect} from '@playwright/test';
test('AC-NFR-15: planned and actual labels survive both themes and locales',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Expense Tracker',exact:true}).click();
 await page.locator('input[type=month]').fill('2026-01');
 await page.getByRole('textbox',{name:'Name',exact:true}).fill('Synthetic');
 await page.getByRole('button',{name:'Add category'}).click();
 const tx=page.locator('form').filter({has:page.getByRole('button',{name:'Save transaction'})});
 await tx.getByLabel('Date',{exact:true}).fill('2026-01-05');
 await tx.getByLabel('Amount').fill('40');
 await tx.getByRole('button',{name:'Save transaction'}).click();
 await expect(page.getByRole('row').filter({hasText:'2026-01-05'})).toContainText('Actual');
 await page.getByRole('button',{name:'Budget Planner',exact:true}).click();
 const plan=page.locator('form').filter({has:page.getByRole('button',{name:'Add plan'})});
 await plan.getByLabel('Type').selectOption('expense');
 await plan.getByLabel('Start date').fill('2026-01-20');
 await plan.getByLabel('Amount').fill('20');
 await plan.getByRole('button',{name:'Add plan'}).click();
 await page.getByRole('button',{name:'Debt Manager',exact:true}).click();
 const debt=page.locator('form').filter({has:page.getByRole('button',{name:'Add debt'})});
 await debt.getByLabel('Name',{exact:true}).fill('Synthetic debt');
 await debt.getByLabel('Reference date').fill('2026-01-01');
 await debt.getByLabel('Principal',{exact:true}).fill('100');
 await debt.getByLabel('Monthly payment assumption').fill('20');
 await debt.getByRole('button',{name:'Add debt'}).click();
 const payment=page.locator('form').filter({has:page.getByRole('button',{name:'Post payment'})});
 await payment.getByLabel('Date',{exact:true}).fill('2026-01-06');
 await payment.getByLabel('Principal',{exact:true}).fill('20');
 await payment.getByRole('button',{name:'Post payment'}).click();
 for(const es of [false,true]){
  if(es)await page.getByRole('button',{name:'Español',exact:true}).click();
  for(const dark of [false,true]){
   const toggle=page.getByRole('button',{name:dark?(es?'Oscuro':'Dark'):(es?'Claro':'Light'),exact:true});
   if(await toggle.isVisible())await toggle.click();
   await page.getByRole('button',{name:es?'Registro de gastos':'Expense Tracker',exact:true}).click();
   await expect(page.getByRole('row').filter({hasText:'2026-01-06'})).toContainText(es?'Pagado':'Paid');
   await expect(page.getByRole('row').filter({hasText:'2026-01-05'})).toContainText(es?'Real':'Actual');
   await page.getByRole('button',{name:es?'Planificador':'Budget Planner',exact:true}).click();
   await expect(page.getByText(es?'Previsto pendiente':'Remaining planned',{exact:false}).first()).toBeVisible();
  }
 }
});
