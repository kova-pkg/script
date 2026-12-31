/*---
description: Bitwise algebra identity matrix case 18
esid: sec-ecmascript-language-expressions
---*/
const x = 113, y = 101;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 2, 452);
assert.sameValue((x << 2) >> 2, x);
