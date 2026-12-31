/*---
description: Bitwise algebra identity matrix case 39
esid: sec-ecmascript-language-expressions
---*/
const x = 2, y = 78;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 7, 256);
assert.sameValue((x << 7) >> 7, x);
