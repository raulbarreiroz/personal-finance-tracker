import test from 'node:test';
import assert from 'node:assert/strict';
import {guardWorkbook} from '../src/import-guard.ts';
import {fresh,forecast} from '../src/domain.ts';
test('reject truncated and oversized workbook directories',()=>{assert.throws(()=>guardWorkbook(new ArrayBuffer(21)));const b=new ArrayBuffer(22);const v=new DataView(b);v.setUint32(0,0x06054b50,true);v.setUint16(10,257,true);assert.throws(()=>guardWorkbook(b));});
test('10k records and 60 months deterministic forecast',()=>{const b=fresh();b.opening={date:'2026-01-01',amount:0};for(let i=0;i<10000;i++)b.entries.push({id:String(i),date:'2026-01-01',direction:'income',amount:1,category:b.categories[0],note:''});const start=performance.now();const rows=forecast(b,'2026-01',60);console.log('PERF_10K_60_MS='+Math.round(performance.now()-start));assert.equal(rows.length,60);assert.equal(rows[59].cash,10000);assert.deepEqual(rows,forecast(b,'2026-01',60));});

test("workbook guard respects Buffer and typed-array slice boundaries",()=>{const raw=new Uint8Array(40);const slice=raw.subarray(7,29);new DataView(slice.buffer,slice.byteOffset,slice.byteLength).setUint32(0,0x06054b50,true);assert.doesNotThrow(()=>guardWorkbook(slice));assert.doesNotThrow(()=>guardWorkbook(Buffer.from(raw.buffer,7,22)));assert.throws(()=>guardWorkbook(raw));assert.throws(()=>guardWorkbook(slice.subarray(1)));});
