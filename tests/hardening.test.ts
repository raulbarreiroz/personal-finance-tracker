import test from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast,roundEven,addMoney,validate} from '../src/domain.ts';
test('signed half-even and overflow',()=>{assert.equal(roundEven(-5n,2n),-2);assert.equal(roundEven(-7n,2n),-4);assert.throws(()=>roundEven(1n,0n));assert.throws(()=>addMoney(Number.MAX_SAFE_INTEGER,1))});
test('opening balance is unknown before its reference month',()=>{const b=fresh();b.opening={date:'2026-03-15',amount:100};assert.deepEqual(forecast(b,'2026-01',3).map(r=>r.cash),[null,null,100])});
test('invalid forecast start and malformed collections rejected',()=>{const b=fresh();assert.throws(()=>forecast(b,'2026-13',1));assert.throws(()=>validate({...b,entries:{}}));assert.throws(()=>validate({...b,scenarios:[null]}))});
