/*---
description: Bitwise algebra identity matrix case 46
esid: sec-ecmascript-language-expressions
---*/
const x = 93, y = 113;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 6, 5952);
assert.sameValue((x << 6) >> 6, x);
