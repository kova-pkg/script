/*---
description: Missing arguments default to undefined
esid: sec-ecmascript-language-expressions
---*/
function f(a, b) { return b; } assert.sameValue(f(1), undefined);
