/*---
description: Bitwise algebra identity matrix case 24
esid: sec-ecmascript-language-expressions
---*/
const x = 63, y = 3;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 63);
assert.sameValue((x << 0) >> 0, x);
