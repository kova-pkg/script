/*---
description: Bitwise algebra identity matrix case 7
esid: sec-ecmascript-language-expressions
---*/
const x = 98, y = 46;
assert.sameValue((x & y) | (x ^ y), x | y);
assert.sameValue((x ^ y) ^ y, x);
assert.sameValue(x << 7, 12544);
assert.sameValue((x << 7) >> 7, x);
