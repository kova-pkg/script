/*---
description: Bitwise algebra identity matrix case 12
esid: sec-ecmascript-language-expressions
---*/
const x = 35, y = 71;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 4, 560);
assert.sameValue((x << 4) >> 4, x);
