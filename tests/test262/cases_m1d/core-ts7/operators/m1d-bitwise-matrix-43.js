/*---
description: Bitwise algebra identity matrix case 43
esid: sec-ecmascript-language-expressions
---*/
const x = 54, y = 98;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 3, 432);
assert.sameValue((x << 3) >> 3, x);
