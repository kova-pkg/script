/*---
description: Bitwise algebra identity matrix case 36
esid: sec-ecmascript-language-expressions
---*/
const x = 91, y = 63;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 4, 1456);
assert.sameValue((x << 4) >> 4, x);
