/*---
description: Bitwise algebra identity matrix case 9
esid: sec-ecmascript-language-expressions
---*/
const x = 124, y = 56;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 248);
assert.sameValue((x << 1) >> 1, x);
