import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,forecast,validate} from '../src/domain.ts';
test('recurring hypothetical income is bounded and isolated',()=>{
 const b=fresh(); b.categories=['Synthetic']; b.opening={date:'2026-01-01',amount:0};
 const changes=[{id:'change',date:'2026-01-01',direction:'income' as const,category:'Synthetic',amount:10000,monthly:true,end:'2026-02-28',cancelled:[]}];
 const before=JSON.stringify(b); const scenario={id:'scenario',name:'Synthetic',base:structuredClone(b),changes,horizon:3,start:'2026-01'};
 validate({...b,scenarios:[scenario]});
 const baseline=forecast(b,'2026-01',3), alternative=forecast(b,'2026-01',3,changes);
 assert.equal(JSON.stringify(b),before); assert.notDeepEqual(alternative,baseline);
 assert.equal(alternative[2].cash,20000); assert.equal(baseline[2].cash,0);
});
