/*---
description: Bitwise algebra identity matrix case 15
esid: sec-ecmascript-language-expressions
---*/
const x = 74, y = 86;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 7, 9472);
assert.sameValue((x << 7) >> 7, x);
