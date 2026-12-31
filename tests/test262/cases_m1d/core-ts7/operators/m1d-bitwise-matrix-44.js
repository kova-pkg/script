/*---
description: Bitwise algebra identity matrix case 44
esid: sec-ecmascript-language-expressions
---*/
const x = 67, y = 103;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 4, 1072);
assert.sameValue((x << 4) >> 4, x);
