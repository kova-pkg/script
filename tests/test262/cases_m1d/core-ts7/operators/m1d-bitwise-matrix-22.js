/*---
description: Bitwise algebra identity matrix case 22
esid: sec-ecmascript-language-expressions
---*/
const x = 37, y = 121;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 6, 2368);
assert.sameValue((x << 6) >> 6, x);
