export type Direction='income'|'expense';
export type Entry={id:string,date:string,direction:Direction,amount:number,category:string,note:string,match?:string,debt?:string,principal?:number,interest?:number,fees?:number};
export type Plan={id:string,date:string,direction:Direction,amount:number,category:string,monthly:boolean,end:string,cancelled:string[],debt?:string,extraPrincipal?:boolean};
export type Debt={id:string,name:string,date:string,principal:number,rate:number|null,payment:number};
export type Budget={id:string,month:string,category:string,amount:number};
export type Base={id:string,version:1,currency:string,opening:{date:string,amount:number}|null,entries:Entry[],plans:Plan[],debts:Debt[],budgets:Budget[],categories:string[]};
export type Scenario={id:string,name:string,base:Base,changes:Plan[],horizon:number,start:string};
export type Dataset=Base&{scenarios:Scenario[]};
export const id=()=>crypto.randomUUID();
export const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
export const fresh=():Dataset=>({id:id(),version:1,currency:'USD',opening:null,entries:[],plans:[],debts:[],budgets:[],categories:[],scenarios:[]});
export function scale(currency:string){return new Intl.NumberFormat('en',{style:'currency',currency}).resolvedOptions().maximumFractionDigits??2}
export function money(s:string,currency:string,negative=false){const n=scale(currency);if(!/^-?\d+(\.\d+)?$/.test(s)||(!negative&&s.startsWith('-')))throw Error('Invalid amount');const [whole,fraction='']=s.replace('-','').split('.');if(fraction.length>n)throw Error('Too many decimal places');const amount=Number(whole+fraction.padEnd(n,'0'))*(s.startsWith('-')?-1:1);if(!Number.isSafeInteger(amount)||(!negative&&amount<=0))throw Error('Invalid amount');return amount}
export function monthAt(month:string,offset:number){const [y,m]=month.split('-').map(Number);const d=new Date(Date.UTC(y,m-1+offset,1));return d.toISOString().slice(0,7)}
export function isDate(s:string){return /^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s}
export function roundEven(n:bigint,d:bigint){if(d<=0n)throw Error('Invalid denominator');const sign=n<0n?-1n:1n;const a=n*sign,q=a/d,r=a%d;const result=Number(sign*(q+(r*2n>d||r*2n===d&&q%2n===1n?1n:0n)));if(!Number.isSafeInteger(result))throw Error('Amount overflow');return result}
export function addMoney(a:number,b:number){const n=a+b;if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||!Number.isSafeInteger(n))throw Error('Amount overflow');return n}
export function occurrence(p:Plan,month:string){if(month<p.date.slice(0,7)||(!p.monthly&&month!==p.date.slice(0,7)))return null;const [y,m]=month.split('-').map(Number);const day=Math.min(Number(p.date.slice(8)),new Date(Date.UTC(y,m,0)).getUTCDate());const date=month+'-'+String(day).padStart(2,'0');if(p.end&&date>p.end||p.cancelled.includes(date))return null;return {...p,date,key:p.id+'@'+date}}
export function debtBalance(b:Base,d:Debt,until='9999-12-31'){return d.principal-b.entries.filter(e=>e.debt===d.id&&e.date>=d.date&&e.date<=until).reduce((s,e)=>addMoney(s,e.principal??0),0)}
export function monthlyActual(b:Base,month:string){const list=b.entries.filter(e=>e.date.startsWith(month));const income=list.filter(e=>e.direction==='income').reduce((s,e)=>addMoney(s,e.amount),0),out=list.filter(e=>e.direction==='expense').reduce((s,e)=>addMoney(s,e.amount),0);return {income,out,net:addMoney(income,-out)}}
export function forecast(b:Base,start:string,horizon:number,changes:Plan[]=[]){if(!isDate(start+'-01')||!Number.isInteger(horizon)||horizon<1||horizon>60)throw Error('Invalid horizon');const matched=new Map<string,number>();for(const e of b.entries)if(e.match)matched.set(e.match,addMoney(matched.get(e.match)??0,e.amount));const extraRemaining=new Map<string,number>();const scheduled=new Map<string,number>();const incomplete=new Set<string>();for(const d of b.debts){const offset=Math.max(0,Array.from({length:horizon},(_,i)=>monthAt(start,i)).findIndex(m=>m>=d.date.slice(0,7)));const a=amortization(b,d,monthAt(start,offset),horizon-offset,changes);if(a.status==='unknown'||a.status==='insufficient')incomplete.add(d.id);for(const r of a.rows){extraRemaining.set(d.id+'@'+r.month,r.extra);scheduled.set(d.id+'@'+r.month,addMoney(r.principal,r.interest));}}let cash=b.opening?addMoney(b.opening.amount,b.entries.filter(e=>e.date>=b.opening!.date&&e.date<start+'-01').reduce((s,e)=>addMoney(s,e.direction==='income'?e.amount:-e.amount),0)):null;return Array.from({length:horizon},(_,i)=>{const month=monthAt(start,i);const actual=monthlyActual(b,month);const scoped=b.entries.filter(e=>e.date.startsWith(month)&&(!b.opening||e.date>=b.opening.date));let net=scoped.reduce((s,e)=>addMoney(s,e.direction==='income'?e.amount:-e.amount),0);const upcoming=[...b.plans,...changes].flatMap(p=>{const o=occurrence(p,month);if(!o||b.opening&&o.date<b.opening.date)return [];const paid=matched.get(o.key)??0;let residual=Math.max(0,p.amount-paid);if(p.extraPrincipal&&p.debt){const key=p.debt+'@'+month;residual=Math.min(residual,extraRemaining.get(key)??0);extraRemaining.set(key,(extraRemaining.get(key)??0)-residual);}return residual?[{...o,residual}]:[]});// Infer a monthly installment only when no explicit schedule or actual payment exists.
for(const d of b.debts){
 if(month<d.date.slice(0,7)||b.plans.some(p=>p.debt===d.id&&!p.extraPrincipal)||b.entries.some(e=>e.debt===d.id&&e.date.startsWith(month)))continue;
 const amount=scheduled.get(d.id+'@'+month)??(incomplete.has(d.id)&&debtBalance(b,d,month+'-01')>0?d.payment:0);
 if(amount<=0)continue;
 const date=month+'-'+String(new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5)),0)).getUTCDate()).padStart(2,'0');
 if(b.opening&&date<b.opening.date)continue;
 const key='inferred:'+d.id+'@'+date;
 upcoming.push({id:key,key,date,direction:'expense',amount,residual:amount,category:d.name,monthly:false,end:'',cancelled:[],debt:d.id});
}
// Evaluate dated obligations against available cash, without dropping unpaid commitments.
const funding=new Map<string,'covered'|'shortfall'|'unknown'>();
let available=b.opening&&month>=b.opening.date.slice(0,7)?cash:null;
const events=[...scoped.map(e=>({date:e.date,direction:e.direction,amount:e.amount,key:null as string|null})),...upcoming.map(o=>({date:o.date,direction:o.direction,amount:o.residual,key:o.key as string|null}))].sort((a,z)=>a.date.localeCompare(z.date)||Number(a.key!==null)-Number(z.key!==null)||Number(a.direction==='income')-Number(z.direction==='income'));
for(const e of events){if(e.key&&e.direction==='expense')funding.set(e.key,available===null?'unknown':available<e.amount?'shortfall':'covered');if(available!==null)available=addMoney(available,e.direction==='income'?e.amount:-e.amount);}
for(const o of upcoming)net=addMoney(net,o.direction==='income'?o.residual:-o.residual);if(cash!==null&&b.opening&&month>=b.opening.date.slice(0,7))cash=addMoney(cash,net);const closing=b.opening&&month<b.opening.date.slice(0,7)?null:cash;return {month,...actual,net,cash:closing,upcoming:upcoming.sort((a,z)=>a.date.localeCompare(z.date)||a.key.localeCompare(z.key)).map(o=>({...o,funding:funding.get(o.key)??null})),deficit:closing!==null&&closing<0}})}
export type AmortizationRow={month:string,opening:number,principal:number,interest:number,fees:number,extra:number,closing:number,capitalized:number};
export function amortization(b:Base,d:Debt,start:string,horizon:number,changes:Plan[]=[]){
 if(!isDate(start+'-01')||!Number.isInteger(horizon)||horizon<1||horizon>60)throw Error('Invalid horizon');
 const rows:AmortizationRow[]=[];
 const result=(date:string|null,status:string)=>({date,status,rows,totalInterest:rows.reduce((s,r)=>addMoney(s,r.interest),0)});
 const first=start+'-01';
 if(first<d.date.slice(0,7)+'-01')return result(null,'before-reference');
 let balance=debtBalance(b,d,first);
 for(const e of b.entries)if(e.debt===d.id&&e.date===first&&e.date>=d.date)balance=addMoney(balance,e.principal??0);
 if(balance<=0)return result(first,'clear');
 if(d.rate===null)return result(null,'unknown');
 for(let i=0;i<horizon;i++){
  const month=monthAt(start,i),opening=balance;
  let principal=0,interest=0,fees=0,extra=0,capitalized=0;
  const actual=b.entries.filter(e=>e.debt===d.id&&e.date.startsWith(month)&&e.date>=d.date);
  const explicit=b.plans.filter(p=>p.debt===d.id&&!p.extraPrincipal&&p.direction==='expense');
  const due=explicit.flatMap(p=>{const o=occurrence(p,month);return o&&o.date>=d.date?[o]:[]});
  const residual=due.reduce((sum,o)=>addMoney(sum,Math.max(0,o.amount-b.entries.filter(e=>e.match===o.key).reduce((n,e)=>addMoney(n,e.amount),0))),0);
  if(actual.length){for(const e of actual){principal=addMoney(principal,e.principal??0);interest=addMoney(interest,e.interest??0);fees=addMoney(fees,e.fees??0);}balance=addMoney(balance,-principal);}
  else {
   const payment=explicit.length?residual:d.payment;
   interest=roundEven(BigInt(balance)*BigInt(d.rate),120000n);
   principal=Math.min(balance,Math.max(0,payment-interest));
   // Unpaid interest is not silently capitalized: terms do not authorize it.
   if(payment<interest)return result(null,'insufficient');
   balance=addMoney(balance,-principal);
  }
  if(actual.length&&residual>0){const accrued=roundEven(BigInt(opening)*BigInt(d.rate),120000n);const remainingInterest=Math.max(0,accrued-interest);if(residual<remainingInterest)return result(null,'insufficient');const paidInterest=Math.min(residual,remainingInterest);const paidPrincipal=Math.min(balance,residual-paidInterest);interest=addMoney(interest,paidInterest);principal=addMoney(principal,paidPrincipal);balance=addMoney(balance,-paidPrincipal);}
  for(const p of changes)if(p.extraPrincipal&&p.debt===d.id&&occurrence(p,month)&&occurrence(p,month)!.date>=d.date){const applied=Math.min(balance,p.amount);extra=addMoney(extra,applied);balance=addMoney(balance,-applied);}
  rows.push({month,opening,principal,interest,fees,extra,closing:balance,capitalized});
  if(balance<=0)return result(month,'conditional');
  if(!explicit.length&&!actual.length&&principal===0&&extra===0&&!changes.some(p=>p.extraPrincipal&&p.debt===d.id&&p.date.slice(0,7)>month))return result(null,'insufficient');
 }
 return result(null,'horizon');
}
export function payoff(b:Base,d:Debt,start:string,horizon:number,changes:Plan[]=[]){const {date,status}=amortization(b,d,start,horizon,changes);return {date,status};}
export function validate(x:unknown):asserts x is Dataset{const b=x as Dataset;if(!b||b.version!==1||typeof b.id!=='string'||!Intl.supportedValuesOf('currency').includes(b.currency)||!Array.isArray(b.scenarios))throw Error('Unsupported dataset');const check=(v:Base)=>{if(!v||typeof v.id!=='string'||!v.id||!['entries','plans','budgets','debts'].every(k=>Array.isArray(v[k as keyof Base]))||v.version!==1||v.currency!==b.currency||!Array.isArray(v.categories)||v.categories.some(c=>typeof c!=='string'||!c.trim())||new Set(v.categories).size!==v.categories.length)throw Error('Invalid categories');const ids=new Set<string>();const validAmount=(a:number,zero=false)=>Number.isSafeInteger(a)&&(zero?a>=0:a>0);if(v.opening&&(!isDate(v.opening.date)||!Number.isSafeInteger(v.opening.amount)))throw Error('Invalid opening');for(const a of [...v.entries,...v.plans,...v.budgets,...v.debts]){if(typeof a.id!=='string'||ids.has(a.id)||!a.id)throw Error('Duplicate ID');ids.add(a.id)}for(const p of v.plans){if(p.extraPrincipal!==undefined&&(p.extraPrincipal!==true||!p.debt||p.direction!=='expense'||p.monthly))throw Error('Invalid extra principal');if(!isDate(p.date)||!validAmount(p.amount)||!v.categories.includes(p.category)||!['income','expense'].includes(p.direction)||typeof p.monthly!=='boolean'||!Array.isArray(p.cancelled)||p.cancelled.some(d=>!isDate(d))||p.end&&(!isDate(p.end)||p.end<p.date)||p.debt&&(p.direction!=='expense'||!v.debts.some(d=>d.id===p.debt&&p.date>=d.date)))throw Error('Invalid commitment')}for(const e of v.entries){if(!isDate(e.date)||!validAmount(e.amount)||!v.categories.includes(e.category)||!['income','expense'].includes(e.direction)||typeof e.note!=='string')throw Error('Invalid transaction');if(e.match){if(typeof e.match!=='string'||e.match.split('@').length!==2)throw Error('Invalid match');const [pid,date]=e.match.split('@');const p=v.plans.find(p=>p.id===pid);if(!p||!date||occurrence(p,date.slice(0,7))?.date!==date||p.direction!==e.direction||p.category!==e.category||p.debt!==e.debt)throw Error('Invalid match')}if(!e.debt&&[e.principal,e.interest,e.fees].some(a=>a!==undefined))throw Error('Payment components require debt');if(e.debt&&(!v.debts.some(d=>d.id===e.debt&&e.date>=d.date)||e.direction!=='expense'||![e.principal,e.interest,e.fees].every(a=>validAmount(a??-1,true))||e.amount!==(e.principal??0)+(e.interest??0)+(e.fees??0)))throw Error('Invalid payment')}for(const d of v.debts){if(!isDate(d.date)||!validAmount(d.principal,true)||!validAmount(d.payment,true)||typeof d.name!=='string'||d.rate!==null&&!validAmount(d.rate,true)||debtBalance(v,d)<0)throw Error('Invalid debt')}const budgets=new Set<string>();for(const a of v.budgets){const k=a.month+'|'+a.category;if(!isDate(a.month+'-01')||!validAmount(a.amount,true)||!v.categories.includes(a.category)||budgets.has(k))throw Error('Invalid budget');budgets.add(k)}};check(b);if(b.plans.some(p=>p.extraPrincipal))throw Error('Extra principal is scenario-only');const seen=new Set<string>();for(const s of b.scenarios){if(!s||typeof s.id!=='string'||!s.id||typeof s.name!=='string'||!Array.isArray(s.changes)||seen.has(s.id)||!s.name||!isDate(s.start+'-01')||!Number.isInteger(s.horizon)||s.horizon<1||s.horizon>60)throw Error('Invalid scenario');seen.add(s.id);check(s.base);check({...s.base,plans:[...s.base.plans,...s.changes]})}}
