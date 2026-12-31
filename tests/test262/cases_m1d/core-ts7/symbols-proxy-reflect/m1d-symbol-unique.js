/*---
description: Two Symbol() calls with same description are distinct
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Symbol("x") === Symbol("x"), false); assert.sameValue(typeof Symbol("x"), "symbol");
