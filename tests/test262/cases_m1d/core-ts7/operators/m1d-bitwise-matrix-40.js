/*---
description: Bitwise algebra identity matrix case 40
esid: sec-ecmascript-language-expressions
---*/
const x = 15, y = 83;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 15);
assert.sameValue((x << 0) >> 0, x);
