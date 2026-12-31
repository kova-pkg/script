/*---
description: Bitwise algebra identity matrix case 10
esid: sec-ecmascript-language-expressions
---*/
const x = 9, y = 61;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 2, 36);
assert.sameValue((x << 2) >> 2, x);
