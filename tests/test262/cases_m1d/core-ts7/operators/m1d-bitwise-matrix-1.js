/*---
description: Bitwise algebra identity matrix case 1
esid: sec-ecmascript-language-expressions
---*/
const x = 20, y = 16;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 40);
assert.sameValue((x << 1) >> 1, x);
