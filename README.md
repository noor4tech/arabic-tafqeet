# arabic-tafqeet — التفقيط العربي

Convert numbers into correctly inflected Arabic words for invoices, cheques and contracts. / تحويل الأرقام إلى كلمات عربية صحيحة للفواتير والشيكات والعقود.

Live tool: https://noor4tech.com/ar/tools/arabic-tafqeet

## Why

Arabic number-to-words is not a translation table. The counted noun changes form at 1, 2, 3-10 and 11-99, and 3-10 take the opposite gender. Most quick implementations get 11-19, 21-99, 100/200/300 and 25,000 wrong.

## Install

```bash
git clone https://github.com/noor4tech/arabic-tafqeet.git
cd arabic-tafqeet
node test.js
```

No dependencies. One file, `tafqeet.js`.

## Usage

```javascript
const tafqeet = require('./tafqeet');

tafqeet(0);        // صفر ريال
tafqeet(1);        // ريال واحد
tafqeet(3);        // ثلاثة ريالات
tafqeet(11);       // أحد عشر ريالاً
tafqeet(25000);    // خمسة وعشرون ألف ريال
tafqeet(1000000);  // مليون ريال

// another currency (feminine)
tafqeet(3, { single: 'ليرة', one: 'ليرة واحدة', two: 'ليرتان', few: 'ليرات', many: 'ليرة' });
// ثلاثة ليرات
```

## API

`tafqeet(number, currency?)`

- `number`: integer, 0 to 999,999,999
- `currency`: object with `single`, `one`, `two`, `few`, `many`. Defaults to Saudi riyal forms.

## Tests

```bash
node test.js
```

14 cases: 0, 1, 2, 3, 10, 11, 25, 100, 101, 1000, 3000, 11500, 25000, 1000000.

## Limits

- No decimals (halala / piastre). Split the integer and the fraction before calling.
- Up to 999,999,999.
- Currency gender must be passed in; there is no automatic gender detection.

## License

MIT
