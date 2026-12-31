/*---
description: Math.sign returns -1, 0, 1, NaN
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Math.sign(-42), -1); assert.sameValue(Math.sign(42), 1); assert.sameValue(Math.sign(0), 0); assert.sameValue(Number.isNaN(Math.sign(NaN)), true);
