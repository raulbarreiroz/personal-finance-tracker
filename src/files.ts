import {guardWorkbook} from './import-guard.ts';
import {type Dataset,validate,isDate} from './domain.ts';
export async function workbook(b:Dataset){validate(b);const {default:ExcelJS}=await import('exceljs');const w=new ExcelJS.Workbook();const meta=w.addWorksheet('Dataset');meta.addRow(['schema','id','currency','opening']);meta.addRow([b.version,b.id,b.currency,JSON.stringify(b.opening)]);for(const key of ['entries','plans','debts','budgets','categories','scenarios'] as const){const s=w.addWorksheet(key);s.addRow(['record']);for(const row of b[key]){const json=JSON.stringify(row);const chunks=json.match(/[\s\S]{1,30000}/g)??[];s.addRow(chunks)}}return w.xlsx.writeBuffer()}
export async function fromWorkbook(bytes:ArrayBuffer){guardWorkbook(bytes);const {default:ExcelJS}=await import('exceljs');const w=new ExcelJS.Workbook();await w.xlsx.load(bytes);const m=w.getWorksheet('Dataset');if(!m)throw Error('Missing dataset');const row=m.getRow(2);if(m.rowCount!==2||typeof row.getCell(4).value!=='string')throw Error('Invalid metadata');const b:Record<string,unknown>={version:row.getCell(1).value,id:row.getCell(2).value,currency:row.getCell(3).value,opening:JSON.parse(String(row.getCell(4).value))};for(const key of ['entries','plans','debts','budgets','categories','scenarios']){const s=w.getWorksheet(key);if(!s)throw Error('Missing table');const result:unknown[]=[];s.eachRow((r,i)=>{if(i>1){let json='';r.eachCell(c=>{if(typeof c.value!=='string')throw Error('Invalid cell');json+=c.value});result.push(JSON.parse(json))}});b[key]=result}validateImport(b);return b}
export function csv(b:Dataset){validate(b);return 'table,record\r\n'+Object.entries(b).flatMap(([k,v])=>(Array.isArray(v)?v:[v]).map(row=>k+',"'+JSON.stringify(row).replaceAll('"','""')+'"')).join('\r\n')}
export function fromCsv(text:string){if(text.length>20*1024*1024)throw Error('CSV size limit');const b:Record<string,unknown>={entries:[],plans:[],debts:[],budgets:[],categories:[],scenarios:[]};const arrays=new Set(Object.keys(b));const lines=text.replace(/^\uFEFF/,'').split(/\r?\n/);if(lines.shift()!=='table,record')throw Error('Invalid CSV header');for(const line of lines){if(!line)continue;const m=/^([a-z]+),"((?:[^"]|"")*)"$/.exec(line);if(!m)throw Error('Invalid CSV line');const [,key,value]=m;const row=JSON.parse(value.replaceAll('""','"'));if(arrays.has(key))(b[key] as unknown[]).push(row);else if(['version','id','currency','opening'].includes(key)&&!(key in b))b[key]=row;else throw Error('Invalid CSV table')}validateImport(b);return b}

export function validateImport(b:unknown):asserts b is Dataset {
 const errors:string[]=[];
 const inspect=(value:unknown,path:string)=>{
  if(!value||typeof value!=='object')return;
  const obj=value as Record<string,unknown>;
  const ids=new Set<string>();
  for(const key of ['entries','plans','debts','budgets','scenarios','changes']){
   const rows=obj[key];if(!Array.isArray(rows))continue;
   rows.forEach((row,i)=>{if(!row||typeof row!=='object')return;const loc=`${path}.${key}[${i+1}]`;
    if(typeof row.id==='string'){if(ids.has(row.id))errors.push(`${loc}: Duplicate ID`);ids.add(row.id)}
    for(const field of ['date','end','month','start'])if(field in row&&!(field==='end'&&row[field]==='')&&(typeof row[field]!=='string'||!isDate(row[field]+(['month','start'].includes(field)?'-01':''))))errors.push(`${loc}.${field}: Invalid date`);
    if(row.base)inspect(row.base,loc+'.base');if(row.changes)inspect({changes:row.changes},loc);
   });
  }
  if(obj.opening&&typeof obj.opening==='object'&&!isDate(String((obj.opening as {date?:unknown}).date)))errors.push(`${path}.opening.date: Invalid date`);
 };
 inspect(b,'dataset');
 if(errors.length)throw Error(errors.join('; '));
 validate(b);
}
