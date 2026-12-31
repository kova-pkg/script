/*---
description: Bitwise algebra identity matrix case 49
esid: sec-ecmascript-language-expressions
---*/
const x = 4, y = 0;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 8);
assert.sameValue((x << 1) >> 1, x);
