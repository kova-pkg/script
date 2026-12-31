/*---
description: Bitwise algebra identity matrix case 30
esid: sec-ecmascript-language-expressions
---*/
const x = 13, y = 33;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 6, 832);
assert.sameValue((x << 6) >> 6, x);
