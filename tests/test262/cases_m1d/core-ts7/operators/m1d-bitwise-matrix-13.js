/*---
description: Bitwise algebra identity matrix case 13
esid: sec-ecmascript-language-expressions
---*/
const x = 48, y = 76;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 5, 1536);
assert.sameValue((x << 5) >> 5, x);
