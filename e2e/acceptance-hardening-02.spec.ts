import {test,expect} from '@playwright/test';
test('AC-NFR-10: core palette contrast in both themes',async({page})=>{
 await page.goto('/');
 for(const theme of ['light','dark']){
 const toggle=page.getByRole('button',{name:theme==='light'?'Light':'Dark',exact:true});if(await toggle.isVisible())await toggle.click();
 const ratios=await page.evaluate(()=>{const s=getComputedStyle(document.documentElement);const v=(k:string)=>s.getPropertyValue(k).trim();const lum=(hex:string)=>{const c=hex.slice(1);const h=c.length===3?c.split('').map(x=>x+x).join(''):c;return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[0.2126,0.7152,0.0722][i],0)};const ratio=(a:string,b:string)=>(Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);return [ratio(v('--text'),v('--panel')),ratio(v('--muted'),v('--panel')),ratio(v('--accent'),v('--panel')),ratio(v('--negative'),v('--panel')),ratio(v('--line'),v('--panel'))]});
 for(const r of ratios.slice(0,4))expect(r).toBeGreaterThanOrEqual(4.5);expect(ratios[4]).toBeGreaterThanOrEqual(3);
 }
});
test('AC-NFR-06 partial: failed download keeps dirty data and reports failure',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Expense Tracker'}).click();await page.getByLabel('Name',{exact:true}).fill('Synthetic');await page.getByRole('button',{name:'Add category'}).click();
 await page.evaluate(()=>{URL.createObjectURL=()=>{throw new Error('Synthetic write failure')}});
 await page.getByRole('button',{name:'Save Excel'}).click();await expect(page.getByRole('alert')).toContainText('Synthetic write failure');await page.getByRole('button',{name:'New',exact:true}).click();await expect(page.getByRole('dialog')).toBeVisible();
});
test('AC-FR-DEB-008/COC-004/005: zero down payment, aggregate debt and unknown payoff',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Debt Manager'}).click();const form=page.locator('form').filter({has:page.getByRole('button',{name:'Add debt'})});
 for(const [name,principal] of [['First debt','100'],['Second debt','200']]){await form.getByLabel('Name',{exact:true}).fill(name);await form.getByLabel('Principal',{exact:true}).fill(principal);await form.getByLabel('Monthly payment assumption').fill('20');await form.getByLabel('Cash down payment (optional zero)').fill('0');await form.getByRole('button',{name:'Add debt'}).click()}
 await page.getByRole('button',{name:'Financial Cockpit'}).click();await expect(page.locator('.metric').filter({hasText:'Outstanding debt'})).toContainText('$300.00');await expect(page.locator('.metric').filter({hasText:'Actual outflow'})).toContainText('$0.00');await expect(page.getByText(/First debt: Unavailable/)).toBeVisible();
});
