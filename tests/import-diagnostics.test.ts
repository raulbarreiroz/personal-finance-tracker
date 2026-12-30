import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh} from '../src/domain.ts';
import {validateImport} from '../src/files.ts';
test('import reports invalid dates and duplicate IDs together',()=>{
 const b=fresh();const e={id:'duplicate',date:'2026-02-30',direction:'income',amount:100,category:'Salary',note:''};
 assert.throws(()=>validateImport({...b,entries:[e,e]}),/Invalid date.*Duplicate ID/);
});
