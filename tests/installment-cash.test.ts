import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast} from '../src/domain.ts';
test('inferred installment is included once and stops after payoff',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:150};b.debts.push({id:'d',name:'Debt',date:'2026-01-01',principal:150,rate:0,payment:100});const r=forecast(b,'2026-01',3);assert.deepEqual(r.map(x=>x.cash),[50,0,0]);assert.equal(r[0].upcoming[0].funding,'covered');});
test('explicit schedule suppresses inferred installment',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:50};b.debts.push({id:'d',name:'Debt',date:'2026-01-01',principal:200,rate:0,payment:100});b.plans.push({id:'p',date:'2026-01-05',direction:'expense',amount:100,category:'Debt',monthly:true,end:'',cancelled:[],debt:'d'});const r=forecast(b,'2026-01',1)[0];assert.equal(r.cash,-50);assert.equal(r.upcoming.length,1);assert.equal(r.upcoming[0].funding,'shortfall');});
