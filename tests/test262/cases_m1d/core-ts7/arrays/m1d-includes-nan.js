/*---
description: Array.includes uses SameValueZero for NaN
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, NaN, 3].includes(NaN), true); assert.sameValue([1, 2, 3].includes(NaN), false);
