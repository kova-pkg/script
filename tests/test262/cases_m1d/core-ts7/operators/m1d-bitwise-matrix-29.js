/*---
description: Bitwise algebra identity matrix case 29
esid: sec-ecmascript-language-expressions
---*/
const x = 0, y = 28;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 5, 0);
assert.sameValue((x << 5) >> 5, x);
