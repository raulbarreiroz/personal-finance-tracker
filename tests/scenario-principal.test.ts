import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,payoff,forecast,validate,type Debt,type Plan} from '../src/domain.ts';
const d:Debt={id:'d',name:'Debt',date:'2026-01-01',principal:600,rate:0,payment:100};
const p:Plan={id:'extra',date:'2026-02-01',direction:'expense',category:'Debt',amount:200,monthly:false,end:'',cancelled:[],debt:'d',extraPrincipal:true};
test('extra principal accelerates conditional payoff and reduces scenario cash without mutating baseline',()=>{const b=fresh();b.categories.push('Debt');b.debts.push(d);b.opening={date:'2026-01-01',amount:1000};const before=JSON.stringify(b);assert.equal(payoff(b,d,'2026-01',12).date,'2026-06');assert.equal(payoff(b,d,'2026-01',12,[p]).date,'2026-04');assert.equal(forecast(b,'2026-01',2,[p])[1].cash,600);assert.equal(JSON.stringify(b),before)});
test('extra principal cannot be posted as a baseline plan',()=>{const b=fresh();b.categories.push('Debt');b.debts.push(d);b.plans.push(p);assert.throws(()=>validate(b),/scenario-only/)});
