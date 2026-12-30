import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,payoff,monthlyActual,type Debt} from '../src/domain.ts';
const debt:Debt={id:'d',name:'Synthetic',date:'2026-02-01',principal:300,rate:0,payment:100};
test('payoff does not precede debt reference',()=>{assert.equal(payoff(fresh(),debt,'2026-01',12).status,'before-reference')});
test('future recorded principal is not deducted from starting balance',()=>{const b=fresh();b.entries.push({id:'p',date:'2026-04-01',direction:'expense',amount:100,category:'test',note:'',debt:'d',principal:100,interest:0,fees:0});assert.equal(payoff(b,debt,'2026-02',12).date,'2026-04')});
test('actual payment replaces monthly assumption',()=>{const b=fresh();b.entries.push({id:'p',date:'2026-02-01',direction:'expense',amount:50,category:'test',note:'',debt:'d',principal:50,interest:0,fees:0});assert.equal(payoff(b,debt,'2026-02',12).date,'2026-05')});
test('monthly totals reject unsafe integer sums',()=>{const b=fresh();for(const amount of [Number.MAX_SAFE_INTEGER,1])b.entries.push({id:String(amount),date:'2026-02-01',direction:'income',amount,category:'test',note:''});assert.throws(()=>monthlyActual(b,'2026-02'),/overflow/)});
