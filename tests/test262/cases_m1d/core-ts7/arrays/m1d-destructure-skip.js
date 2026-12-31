/*---
description: Array destructuring skips elided elements
esid: sec-ecmascript-language-expressions
---*/
const [, x, , y] = [0, 1, 2, 3]; assert.sameValue(x, 1); assert.sameValue(y, 3);
