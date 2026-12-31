/*---
description: Object destructuring with rename and default
esid: sec-ecmascript-language-expressions
---*/
const { a: alpha, b = 5 } = { a: 1 }; assert.sameValue(alpha, 1); assert.sameValue(b, 5);
