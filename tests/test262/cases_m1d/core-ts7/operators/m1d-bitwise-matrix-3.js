/*---
description: Bitwise algebra identity matrix case 3
esid: sec-ecmascript-language-expressions
---*/
const x = 46, y = 26;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 3, 368);
assert.sameValue((x << 3) >> 3, x);
