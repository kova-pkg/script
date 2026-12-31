/*---
description: Bitwise algebra identity matrix case 27
esid: sec-ecmascript-language-expressions
---*/
const x = 102, y = 18;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 3, 816);
assert.sameValue((x << 3) >> 3, x);
