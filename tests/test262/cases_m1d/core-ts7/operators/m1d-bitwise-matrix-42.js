/*---
description: Bitwise algebra identity matrix case 42
esid: sec-ecmascript-language-expressions
---*/
const x = 41, y = 93;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 2, 164);
assert.sameValue((x << 2) >> 2, x);
