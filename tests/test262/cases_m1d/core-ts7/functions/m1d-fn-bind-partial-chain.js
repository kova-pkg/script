/*---
description: Chained bind preserves accumulated partial args
esid: sec-ecmascript-language-expressions
---*/
function sum3(a, b, c) { return a + b + c; } const g = sum3.bind(null, 10).bind(null, 20); assert.sameValue(g(12), 42);
