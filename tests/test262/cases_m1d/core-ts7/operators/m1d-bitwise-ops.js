/*---
description: Bitwise AND, OR, XOR, NOT, shifts
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(6 & 3, 2); assert.sameValue(6 | 3, 7); assert.sameValue(6 ^ 3, 5); assert.sameValue(~0, -1); assert.sameValue(1 << 4, 16); assert.sameValue(16 >> 2, 4); assert.sameValue(-1 >>> 0, 4294967295);
