/*---
description: Bitwise algebra identity matrix case 35
esid: sec-ecmascript-language-expressions
---*/
const x = 78, y = 58;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 3, 624);
assert.sameValue((x << 3) >> 3, x);
