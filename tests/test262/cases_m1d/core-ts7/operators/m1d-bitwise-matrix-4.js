/*---
description: Bitwise algebra identity matrix case 4
esid: sec-ecmascript-language-expressions
---*/
const x = 59, y = 31;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 4, 944);
assert.sameValue((x << 4) >> 4, x);
