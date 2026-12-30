import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast,amortization,type Plan} from '../src/domain.ts';
test('AC-FR-SIM-006: extra 50 reduces principal and cash by 50',()=>{
 const b=fresh();b.categories.push('Synthetic');b.opening={date:'2026-01-01',amount:100000};
 const d={id:'d',name:'Synthetic',date:'2026-01-01',principal:60000,rate:0,payment:10000};b.debts.push(d);
 const p:Plan={id:'extra',date:'2026-01-01',direction:'expense',category:'Synthetic',amount:5000,monthly:false,end:'',cancelled:[],debt:'d',extraPrincipal:true};
 const before=structuredClone(b);
 const baseline=amortization(b,d,'2026-01',1),alternative=amortization(b,d,'2026-01',1,[p]);
 assert.equal(baseline.rows[0].closing-alternative.rows[0].closing,5000);
 assert.equal(forecast(b,'2026-01',1)[0].cash!-forecast(b,'2026-01',1,[p])[0].cash!,5000);
 assert.deepEqual(b,before);
});
