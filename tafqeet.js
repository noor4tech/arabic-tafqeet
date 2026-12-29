const ones=['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة'];
const teens=['عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر'];
const tens=['','عشرة','عشرون','ثلاثون','أربعون','خمسون','ستون','سبعون','ثمانون','تسعون'];
const hundreds=['','مئة','مئتان','ثلاثمئة','أربعمئة','خمسمئة','ستمئة','سبعمئة','ثمانمئة','تسعمئة'];
const scales=[
  {one:'',two:'',few:'',many:''},
  {one:'ألف',two:'ألفا',few:'آلاف',many:'ألفاً'},
  {one:'مليون',two:'مليونا',few:'ملايين',many:'مليوناً'}
];
function group3(n){
  const parts=[]; const h=Math.floor(n/100); const r=n%100;
  if(h) parts.push(hundreds[h]);
  if(r>=10&&r<20) parts.push(teens[r-10]);
  else{ const t=Math.floor(r/10), o=r%10; if(o) parts.push(ones[o]); if(t) parts.push(tens[t]); }
  return parts.join(' و');
}
function tafqeet(n,cur={single:'ريال',one:'ريال واحد',two:'ريالان',few:'ريالات',many:'ريالاً'}){
  n=Math.floor(Math.abs(n));
  if(n===0) return 'صفر '+cur.single;
  const groups=[]; let x=n;
  while(x>0){ groups.push(x%1000); x=Math.floor(x/1000); }
  const out=[];
  for(let i=groups.length-1;i>=0;i--){
    const g=groups[i]; if(!g) continue;
    if(i===0){ out.push(group3(g)); continue; }
    const last2=g%100;
    if(g===1) out.push(scales[i].one);
    else if(g===2) out.push(scales[i].two);
    else if(last2>=3&&last2<=10) out.push(group3(g)+' '+scales[i].few);
    else out.push(group3(g)+' '+scales[i].one);
  }
  let words=out.join(' و');
  if(n===1) return cur.one;
  if(n===2) return cur.two;
  const last2=n%100;
  let suffix;
  if(last2===0||last2===1) suffix=cur.single;
  else if(last2>=3&&last2<=10) suffix=cur.few;
  else suffix=cur.many;
  return words+' '+suffix;
}
module.exports=tafqeet;
if(require.main===module){
  for(const n of [0,1,2,3,10,11,15,20,21,25,99,100,101,200,300,999,1000,1001,2000,3000,11500,25000,100000,999999,1000000,2500000]){
    console.log(n,'=>',tafqeet(n));
  }
  console.log('ليرة:',tafqeet(3,{single:'ليرة',one:'ليرة واحدة',two:'ليرتان',few:'ليرات',many:'ليرة'}));
}
