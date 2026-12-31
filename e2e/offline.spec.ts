import {test,expect} from '@playwright/test';
test('cached application reloads offline',async({page,context},info)=>{
 const diagnostics:string[]=[];
 page.on('console',m=>{if(m.type()==='error')diagnostics.push(m.text())});
 page.on('pageerror',e=>diagnostics.push(e.message));
 page.on('requestfailed',r=>diagnostics.push(`${r.url} ${r.failure()?.errorText}`));
 try {
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Financial Cockpit'})).toBeVisible();
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
  await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
  const cached=await page.evaluate(async()=>{const keys=await caches.keys();return Promise.all(keys.map(async k=>(await (await caches.open(k)).keys()).map(r=>r.url)))});
  diagnostics.push(JSON.stringify(cached));
  await context.setOffline(true);
  const response=await page.reload();
  diagnostics.push(`navigation status=${response?.status()} worker=${response?.fromServiceWorker()} url=${page.url()}`);
  expect(response?.fromServiceWorker()).toBe(true);
  await expect(page.getByRole('heading',{name:'Financial Cockpit'})).toBeVisible();
  await page.getByRole('button',{name:'Expense Tracker'}).click();
  await expect(page.getByRole('heading',{name:'Expense Tracker'})).toBeVisible();
 } finally {
  await info.attach('offline-diagnostics',{body:diagnostics.join('\n'),contentType:'text/plain'});
  console.log('OFFLINE_DIAGNOSTICS',JSON.stringify(diagnostics));
  await context.setOffline(false);
 }
});
