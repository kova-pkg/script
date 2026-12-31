/*---
description: Bitwise algebra identity matrix case 8
esid: sec-ecmascript-language-expressions
---*/
const x = 111, y = 51;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 111);
assert.sameValue((x << 0) >> 0, x);
