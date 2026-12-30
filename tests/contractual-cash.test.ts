import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast,validate} from '../src/domain.ts';
test('future debt starts installments in reference month',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:300};b.debts.push({id:'d',name:'Debt',date:'2026-02-01',principal:150,rate:0,payment:100});assert.deepEqual(forecast(b,'2026-01',4).map(r=>r.cash),[300,200,150,150]);});
test('unknown or insufficient terms retain contractual cash commitments',()=>{for(const rate of [null,120000]){const b=fresh();b.opening={date:'2026-01-01',amount:300};b.debts.push({id:'d',name:'Debt',date:'2026-01-01',principal:1000,rate,payment:50});assert.deepEqual(forecast(b,'2026-01',3).map(r=>r.cash),[250,200,150]);}});
test('debt linked income rejected',()=>{const b=fresh();b.categories.push('Debt');b.debts.push({id:'d',name:'Debt',date:'2026-01-01',principal:100,rate:0,payment:50});b.plans.push({id:'p',date:'2026-01-01',direction:'income',amount:50,category:'Debt',monthly:false,end:'',cancelled:[],debt:'d'});assert.throws(()=>validate(b),/Invalid commitment/);});
