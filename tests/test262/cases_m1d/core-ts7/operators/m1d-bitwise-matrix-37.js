/*---
description: Bitwise algebra identity matrix case 37
esid: sec-ecmascript-language-expressions
---*/
const x = 104, y = 68;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 5, 3328);
assert.sameValue((x << 5) >> 5, x);
