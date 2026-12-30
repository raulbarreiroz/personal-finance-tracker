// Bound archive expansion before handing untrusted input to ExcelJS.
export function guardWorkbook(bytes:ArrayBuffer|ArrayBufferView){
 const v=ArrayBuffer.isView(bytes)
  ? new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  : new DataView(bytes);
 const n=v.byteLength;
 if(n<22||n>20*1024*1024)throw Error('Invalid workbook size');
 let end=-1;for(let i=n-22;i>=Math.max(0,n-65557);i--)if(v.getUint32(i,true)===0x06054b50&&i+22+v.getUint16(i+20,true)===n){end=i;break;}
 if(end<0||v.getUint16(end+4,true)||v.getUint16(end+6,true))throw Error('Unsupported ZIP');
 const count=v.getUint16(end+10,true), size=v.getUint32(end+12,true), start=v.getUint32(end+16,true);
 if(count>256||count!==v.getUint16(end+8,true)||start+size!==end)throw Error('Invalid ZIP directory');
 let pos=start,total=0;for(let i=0;i<count;i++){
 if(pos+46>end||v.getUint32(pos,true)!==0x02014b50)throw Error('Invalid ZIP entry');
 const flags=v.getUint16(pos+8,true),method=v.getUint16(pos+10,true),compressed=v.getUint32(pos+20,true),expanded=v.getUint32(pos+24,true),offset=v.getUint32(pos+42,true);
 if(flags&1||![0,8].includes(method)||expanded>32*1024*1024||offset+30>start||v.getUint32(offset,true)!==0x04034b50)throw Error('Unsupported ZIP entry');
 const data=offset+30+v.getUint16(offset+26,true)+v.getUint16(offset+28,true);if(data+compressed>start)throw Error('Invalid ZIP data');
 total+=expanded;if(total>64*1024*1024)throw Error('Workbook expansion limit');
 pos+=46+v.getUint16(pos+28,true)+v.getUint16(pos+30,true)+v.getUint16(pos+32,true);
 }if(pos!==end)throw Error('Invalid ZIP directory length');
}
