/*---
description: Bitwise algebra identity matrix case 6
esid: sec-ecmascript-language-expressions
---*/
const x = 85, y = 41;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 6, 5440);
assert.sameValue((x << 6) >> 6, x);
