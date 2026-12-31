/*---
description: Bitwise algebra identity matrix case 19
esid: sec-ecmascript-language-expressions
---*/
const x = 126, y = 106;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 3, 1008);
assert.sameValue((x << 3) >> 3, x);
