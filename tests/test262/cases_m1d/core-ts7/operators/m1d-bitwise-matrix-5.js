/*---
description: Bitwise algebra identity matrix case 5
esid: sec-ecmascript-language-expressions
---*/
const x = 72, y = 36;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 5, 2304);
assert.sameValue((x << 5) >> 5, x);
