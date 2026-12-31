import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast,type Plan} from '../src/domain.ts';
test('scenario cash caps combined extra payments at amortized principal',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:1000};b.debts.push({id:'d',name:'Debt',date:'2026-01-01',principal:300,rate:0,payment:100});const p:Plan={id:'a',date:'2026-01-01',direction:'expense',category:'Debt',amount:150,monthly:false,end:'',cancelled:[],debt:'d',extraPrincipal:true};const rows=forecast(b,'2026-01',2,[p,{...p,id:'b'},{...p,id:'c',date:'2026-02-01'}]);assert.equal(rows[0].cash,700);assert.equal(rows[1].cash,700);});
