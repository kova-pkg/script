/*---
description: Bitwise algebra identity matrix case 2
esid: sec-ecmascript-language-expressions
---*/
const x = 33, y = 21;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 2, 132);
assert.sameValue((x << 2) >> 2, x);
