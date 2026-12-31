/*---
description: Bitwise algebra identity matrix case 47
esid: sec-ecmascript-language-expressions
---*/
const x = 106, y = 118;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 7, 13568);
assert.sameValue((x << 7) >> 7, x);
