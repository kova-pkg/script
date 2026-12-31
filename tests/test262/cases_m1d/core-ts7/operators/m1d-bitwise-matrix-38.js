/*---
description: Bitwise algebra identity matrix case 38
esid: sec-ecmascript-language-expressions
---*/
const x = 117, y = 73;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 6, 7488);
assert.sameValue((x << 6) >> 6, x);
