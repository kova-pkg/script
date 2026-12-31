/*---
description: Bitwise algebra identity matrix case 41
esid: sec-ecmascript-language-expressions
---*/
const x = 28, y = 88;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 56);
assert.sameValue((x << 1) >> 1, x);
