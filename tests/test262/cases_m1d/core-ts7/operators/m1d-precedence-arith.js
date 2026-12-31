/*---
description: Arithmetic operator precedence
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(2 + 3 * 4, 14); assert.sameValue((2 + 3) * 4, 20); assert.sameValue(2 ** 3 ** 2, 512);
