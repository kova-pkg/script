/*---
description: Bitwise algebra identity matrix case 16
esid: sec-ecmascript-language-expressions
---*/
const x = 87, y = 91;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 0, 87);
assert.sameValue((x << 0) >> 0, x);
