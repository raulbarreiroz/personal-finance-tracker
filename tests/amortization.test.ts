import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,amortization,type Debt,type Plan} from '../src/domain.ts';
const d:Debt={id:'d',name:'Debt',date:'2026-01-01',principal:500000,rate:1200,payment:30000};
const p:Plan={id:'extra',date:'2026-01-01',direction:'expense',category:'Debt',amount:100000,monthly:false,end:'',cancelled:[],debt:'d',extraPrincipal:true};
test('amortization reconciles principal and extra and reduces interest',()=>{const b=fresh();const base=amortization(b,d,'2026-01',60),alt=amortization(b,d,'2026-01',60,[p]);assert.equal(base.rows[0].interest,5000);assert.equal(alt.rows[0].closing,375000);assert.ok(alt.totalInterest<base.totalInterest);assert.ok(alt.rows.length<base.rows.length);for(const r of alt.rows)assert.equal(r.opening-r.principal-r.extra,r.closing);assert.equal(alt.rows.at(-1)?.closing,0)});
test('unpaid interest does not silently capitalize',()=>{const r=amortization(fresh(),{...d,payment:100},'2026-01',12);assert.equal(r.status,'insufficient');assert.equal(r.date,null)});
test('extra principal is capped at remaining balance',()=>{const r=amortization(fresh(),d,'2026-01',12,[{...p,amount:900000}]);assert.equal(r.rows[0].extra,475000);assert.equal(r.rows[0].closing,0)});
