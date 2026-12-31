import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast,type Plan} from '../src/domain.ts';
const plan=(id:string,date:string,direction:Plan['direction'],amount:number):Plan=>({id,date,direction,amount,category:'test',monthly:false,end:'',cancelled:[]});
test('later income does not hide an earlier obligation shortfall',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:50};b.plans=[plan('due','2026-01-05','expense',100),plan('income','2026-01-20','income',200)];const r=forecast(b,'2026-01',1)[0];assert.equal(r.cash,150);assert.equal(r.upcoming[0].funding,'shortfall');assert.equal(r.upcoming[0].residual,100);});
test('funding uses earlier income and preserves unknown opening',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:50};b.plans=[plan('income','2026-01-02','income',100),plan('due','2026-01-05','expense',100)];assert.equal(forecast(b,'2026-01',1)[0].upcoming[1].funding,'covered');b.opening=null;assert.equal(forecast(b,'2026-01',1)[0].upcoming[1].funding,'unknown');});
