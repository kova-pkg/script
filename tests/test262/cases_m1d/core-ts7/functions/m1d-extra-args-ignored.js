/*---
description: Extra arguments are ignored by named params
esid: sec-ecmascript-language-expressions
---*/
function f(a) { return a; } assert.sameValue(f(1, 2, 3), 1);
