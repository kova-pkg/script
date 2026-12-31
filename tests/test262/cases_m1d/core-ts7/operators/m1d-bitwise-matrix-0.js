/*---
description: Bitwise algebra identity matrix case 0
esid: sec-ecmascript-language-expressions
---*/
const x = 7, y = 11;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 7);
assert.sameValue((x << 0) >> 0, x);
