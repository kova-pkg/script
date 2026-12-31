/*---
description: Bitwise algebra identity matrix case 17
esid: sec-ecmascript-language-expressions
---*/
const x = 100, y = 96;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 1, 200);
assert.sameValue((x << 1) >> 1, x);
