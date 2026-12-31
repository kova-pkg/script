/*---
description: Default parameter evaluates expression referencing prior param
esid: sec-ecmascript-language-expressions
---*/
function f(a, b = a * 2) { return a + b; } assert.sameValue(f(5), 15);
