/*---
description: Bitwise algebra identity matrix case 31
esid: sec-ecmascript-language-expressions
---*/
const x = 26, y = 38;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 7, 3328);
assert.sameValue((x << 7) >> 7, x);
