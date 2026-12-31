/*---
description: Bitwise algebra identity matrix case 48
esid: sec-ecmascript-language-expressions
---*/
const x = 119, y = 123;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 119);
assert.sameValue((x << 0) >> 0, x);
