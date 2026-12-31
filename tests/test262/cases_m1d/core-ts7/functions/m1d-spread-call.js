/*---
description: Spread arguments in function call
esid: sec-ecmascript-language-expressions
---*/
function add3(a, b, c) { return a + b + c; } assert.sameValue(add3(...[10, 20, 12]), 42);
