/*---
description: Number.isInteger checks integral finite numbers
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Number.isInteger(5), true); assert.sameValue(Number.isInteger(5.0), true); assert.sameValue(Number.isInteger(5.1), false); assert.sameValue(Number.isInteger(Infinity), false);
