/*---
description: Bitwise algebra identity matrix case 23
esid: sec-ecmascript-language-expressions
---*/
const x = 50, y = 126;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 7, 6400);
assert.sameValue((x << 7) >> 7, x);
