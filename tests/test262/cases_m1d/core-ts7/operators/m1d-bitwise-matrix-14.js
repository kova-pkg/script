/*---
description: Bitwise algebra identity matrix case 14
esid: sec-ecmascript-language-expressions
---*/
const x = 61, y = 81;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 6, 3904);
assert.sameValue((x << 6) >> 6, x);
