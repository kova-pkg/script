/*---
description: Default parameter does not trigger on null
esid: sec-ecmascript-language-expressions
---*/
function f(x = 5) { return x; } assert.sameValue(f(null), null);
