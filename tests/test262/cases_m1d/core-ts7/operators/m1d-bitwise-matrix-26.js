/*---
description: Bitwise algebra identity matrix case 26
esid: sec-ecmascript-language-expressions
---*/
const x = 89, y = 13;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 2, 356);
assert.sameValue((x << 2) >> 2, x);
