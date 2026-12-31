/*---
description: Bitwise algebra identity matrix case 45
esid: sec-ecmascript-language-expressions
---*/
const x = 80, y = 108;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 5, 2560);
assert.sameValue((x << 5) >> 5, x);
