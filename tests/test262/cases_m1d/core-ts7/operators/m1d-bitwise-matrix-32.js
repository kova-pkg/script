/*---
description: Bitwise algebra identity matrix case 32
esid: sec-ecmascript-language-expressions
---*/
const x = 39, y = 43;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 39);
assert.sameValue((x << 0) >> 0, x);
