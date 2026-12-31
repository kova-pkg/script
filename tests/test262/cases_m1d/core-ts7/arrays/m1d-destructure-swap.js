/*---
description: Array destructuring swaps two variables
esid: sec-ecmascript-language-expressions
---*/
let a = 1, b = 2; [a, b] = [b, a]; assert.sameValue(a, 2); assert.sameValue(b, 1);
