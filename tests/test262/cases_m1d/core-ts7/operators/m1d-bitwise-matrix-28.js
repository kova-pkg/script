/*---
description: Bitwise algebra identity matrix case 28
esid: sec-ecmascript-language-expressions
---*/
const x = 115, y = 23;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 4, 1840);
assert.sameValue((x << 4) >> 4, x);
