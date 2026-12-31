/*---
description: Bitwise algebra identity matrix case 21
esid: sec-ecmascript-language-expressions
---*/
const x = 24, y = 116;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 5, 768);
assert.sameValue((x << 5) >> 5, x);
