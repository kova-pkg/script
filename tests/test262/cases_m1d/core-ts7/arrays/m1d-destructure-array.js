/*---
description: Array destructuring with default and rest
esid: sec-ecmascript-language-expressions
---*/
const [a, b = 9, ...rest] = [1, undefined, 3, 4]; assert.sameValue(a, 1); assert.sameValue(b, 9); assert.sameValue(rest.join(","), "3,4");
