/*---
description: Bitwise algebra identity matrix case 34
esid: sec-ecmascript-language-expressions
---*/
const x = 65, y = 53;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 2, 260);
assert.sameValue((x << 2) >> 2, x);
