const tafqeet = require('./tafqeet');
const cases = [
  [0, 'صفر ريال'], [1, 'ريال واحد'], [2, 'ريالان'], [3, 'ثلاثة ريالات'],
  [10, 'عشرة ريالات'], [11, 'أحد عشر ريالاً'], [25, 'خمسة وعشرون ريالاً'],
  [100, 'مئة ريال'], [101, 'مئة وواحد ريال'], [1000, 'ألف ريال'],
  [3000, 'ثلاثة آلاف ريال'], [11500, 'أحد عشر ألف وخمسمئة ريال'],
  [25000, 'خمسة وعشرون ألف ريال'], [1000000, 'مليون ريال']
];
let fail = 0;
for (const [n, want] of cases) {
  const got = tafqeet(n);
  if (got !== want) { fail++; console.log('FAIL', n, 'got:', got, '| want:', want); }
}
console.log(fail === 0 ? `all ${cases.length} cases passed` : `${fail} failures`);
process.exit(fail === 0 ? 0 : 1);
