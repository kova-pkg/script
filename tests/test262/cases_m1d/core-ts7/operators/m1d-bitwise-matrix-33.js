/*---
description: Bitwise algebra identity matrix case 33
esid: sec-ecmascript-language-expressions
---*/
const x = 52, y = 48;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 104);
assert.sameValue((x << 1) >> 1, x);
