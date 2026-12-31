/*---
description: Bitwise algebra identity matrix case 20
esid: sec-ecmascript-language-expressions
---*/
const x = 11, y = 111;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 4, 176);
assert.sameValue((x << 4) >> 4, x);
