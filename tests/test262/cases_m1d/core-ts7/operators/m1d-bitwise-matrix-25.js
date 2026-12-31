/*---
description: Bitwise algebra identity matrix case 25
esid: sec-ecmascript-language-expressions
---*/
const x = 76, y = 8;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 152);
assert.sameValue((x << 1) >> 1, x);
